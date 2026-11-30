// generate-drives.mjs — (re)generates the per-airport "climate + drives" data
// in lib/airportDrives.js for any airport that is still missing an entry.
//
// Every value is fetched live, this run, from a real API:
//   - climate : Open-Meteo archive (ERA5) daily temperature_2m_max over the WMO
//               1991-2020 baseline, aggregated to a monthly mean of the daily
//               high; hottest/coldest month + their whole-degree °C highs.
//   - geocode : Nominatim / OpenStreetMap (UA header, ~1 req/s, cached per query).
//               A result is kept only if its country_code matches the airport's
//               country AND it sits within a sane day-trip radius of the airport
//               (haversine <= MAX_DEST_KM). Anything else is DROPPED, not guessed.
//   - drives  : OSRM public router (driving profile). distance -> km (round),
//               duration -> mins (round). Any HTTP error / zero-route -> DROPPED.
//
// Destinations reuse the metro's intent: a sibling airport inherits the exact
// destination set its metro's primary airport already lists in AIRPORT_DRIVES
// (e.g. LGA -> JFK's list, Gatwick -> Heathrow's). Where the metro's primary
// itself has no drives (Washington / Dulles), a small hand-set of well-known,
// geocodable nearby places is used instead (see METRO_FALLBACK).
//
// Idempotent: only airports with no existing key are generated; existing
// entries in lib/airportDrives.js are never touched (new keys are appended as
// text before the closing brace, preserving the file's current formatting).
//
// Run: node scripts/generate-drives.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AIRPORTS } from "../lib/airports.js";
import { AIRPORT_DRIVES } from "../lib/airportDrives.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DRIVES_FILE = path.join(__dirname, "..", "lib", "airportDrives.js");

const UA = "carpriceradar-drives/1.0 (snck.anthony@gmail.com)";
const CLIMATE_START = "1991-01-01";
const CLIMATE_END = "2020-12-31";
const MAX_DEST_KM = 800; // day-trip sanity bound; beyond this a geocode is suspect
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// metro -> how to derive the destination list for its siblings.
// `primary`: reuse the exact `to` names that airport already lists in
//            AIRPORT_DRIVES. `hint`: appended to each geocode query for
//            disambiguation. `cc`: ISO country code the geocode MUST match.
const METRO = {
  "New York":      { primary: "new-york-jfk",               hint: "USA",             cc: "us" },
  "Los Angeles":   { primary: "los-angeles-lax",            hint: "USA",             cc: "us" },
  "San Francisco": { primary: "san-francisco",              hint: "California, USA", cc: "us" },
  "Chicago":       { primary: "chicago-ohare",              hint: "USA",             cc: "us" },
  "Miami":         { primary: "miami",                      hint: "Florida, USA",    cc: "us" },
  "Dallas":        { primary: "dallas-fort-worth",          hint: "Texas, USA",      cc: "us" },
  "Houston":       { primary: "houston-intercontinental",   hint: "Texas, USA",      cc: "us" },
  "London":        { primary: "london-heathrow",            hint: "UK",              cc: "gb" },
  "Paris":         { primary: "paris-cdg",                  hint: "France",          cc: "fr" },
  "Barcelona":     { primary: "barcelona",                  hint: "Spain",           cc: "es" },
  "Rome":          { primary: "rome-fiumicino",             hint: "Italy",           cc: "it" },
  // Washington: the DC hub (Dulles/Reagan) has no drives and the only metro
  // airport that does (Baltimore) lists just "Annapolis" — too thin to reuse.
  // Fall back to the DC city centre + well-known nearby day-trips.
  "Washington": {
    cc: "us",
    fallback: [
      { name: "Washington DC",       query: "Washington, DC, USA" },
      { name: "Mount Vernon",        query: "Mount Vernon, Virginia, USA" },
      { name: "Old Town Alexandria", query: "Alexandria, Virginia, USA" },
      { name: "Annapolis",           query: "Annapolis, Maryland, USA" },
    ],
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function haversineKm(aLat, aLon, bLat, bLon) {
  const R = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLon = ((bLon - aLon) * Math.PI) / 180;
  const la1 = (aLat * Math.PI) / 180;
  const la2 = (bLat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

async function fetchJson(url, opts = {}) {
  const res = await fetch(url, opts);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// --- climate -----------------------------------------------------------------
async function getClimate(lat, lon) {
  const url =
    `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}` +
    `&start_date=${CLIMATE_START}&end_date=${CLIMATE_END}` +
    `&daily=temperature_2m_max&timezone=auto`;
  // Open-Meteo free tier rate-limits; retry 429 with exponential backoff.
  let d;
  for (let attempt = 1; ; attempt++) {
    await sleep(800);
    try {
      d = await fetchJson(url);
      break;
    } catch (e) {
      if (/HTTP 429/.test(e.message) && attempt <= 6) {
        const wait = attempt * 20000;
        console.log(`    .. rate-limited (429), waiting ${wait / 1000}s (attempt ${attempt})`);
        await sleep(wait);
        continue;
      }
      throw e;
    }
  }
  const t = d.daily?.time, v = d.daily?.temperature_2m_max;
  if (!t || !v) throw new Error("no daily data");
  const sum = Array(12).fill(0), cnt = Array(12).fill(0);
  for (let i = 0; i < t.length; i++) {
    if (v[i] == null) continue;
    const m = +t[i].slice(5, 7) - 1;
    sum[m] += v[i];
    cnt[m]++;
  }
  const avg = sum.map((s, i) => (cnt[i] ? s / cnt[i] : null));
  let hi = 0, lo = 0;
  for (let i = 1; i < 12; i++) {
    if (avg[i] > avg[hi]) hi = i;
    if (avg[i] < avg[lo]) lo = i;
  }
  return {
    hotMonth: MONTHS[hi],
    hotHigh: Math.round(avg[hi]),
    coldMonth: MONTHS[lo],
    coldHigh: Math.round(avg[lo]),
  };
}

// --- geocode (cached) --------------------------------------------------------
const geoCache = new Map();
async function geocode(query, expectedCc) {
  if (geoCache.has(query)) return geoCache.get(query);
  const url =
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}` +
    `&format=json&limit=1&addressdetails=1`;
  await sleep(1100); // respect Nominatim usage policy
  let out = null;
  try {
    const arr = await fetchJson(url, { headers: { "User-Agent": UA } });
    if (arr && arr[0]) {
      const cc = (arr[0].address?.country_code || "").toLowerCase();
      out = { lat: +arr[0].lat, lon: +arr[0].lon, cc, display: arr[0].display_name };
      if (expectedCc && cc !== expectedCc) {
        out = { error: `wrong country (${cc || "?"} != ${expectedCc}) -> ${arr[0].display_name}` };
      }
    } else {
      out = { error: "no geocode result" };
    }
  } catch (e) {
    out = { error: `geocode failed: ${e.message}` };
  }
  geoCache.set(query, out);
  return out;
}

// --- driving route -----------------------------------------------------------
async function osrm(fromLat, fromLon, toLat, toLon) {
  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${fromLon},${fromLat};${toLon},${toLat}?overview=false`;
  await sleep(350);
  const d = await fetchJson(url);
  if (d.code !== "Ok" || !d.routes?.[0] || !d.routes[0].distance) {
    throw new Error(`osrm ${d.code || "no-route"}`);
  }
  return {
    km: Math.round(d.routes[0].distance / 1000),
    mins: Math.round(d.routes[0].duration / 60),
  };
}

// --- destination resolution --------------------------------------------------
function cleanName(name) {
  return name.replace(/\s+city centre$/i, "").replace(/\s+waterfront$/i, "");
}
function destinationsFor(airport) {
  const metroName = airport.metro || airport.city;
  const cfg = METRO[metroName];
  if (!cfg) return { cc: airport.countryCode?.toLowerCase(), list: [] };
  if (cfg.fallback) {
    return { cc: cfg.cc, list: cfg.fallback.map((f) => ({ label: f.name, query: f.query })) };
  }
  const primary = AIRPORT_DRIVES[cfg.primary];
  if (!primary) return { cc: cfg.cc, list: [] };
  const list = primary.drives.map((d) => ({
    label: d.to,
    query: `${cleanName(d.to)}, ${cfg.hint}`,
  }));
  return { cc: cfg.cc, list };
}

// --- serialization (compact style, matches recent entries) -------------------
function serializeEntry(slug, climate, drives) {
  const c = climate;
  const climLine = `    "climate": { "hotMonth": "${c.hotMonth}", "hotHigh": ${c.hotHigh}, "coldMonth": "${c.coldMonth}", "coldHigh": ${c.coldHigh} },`;
  const driveLines = drives
    .map((d) => `      { "to": ${JSON.stringify(d.to)}, "km": ${d.km}, "mins": ${d.mins} }`)
    .join(",\n");
  return (
    `  ${JSON.stringify(slug)}: {\n` +
    climLine + "\n" +
    `    "drives": [\n` +
    (driveLines ? driveLines + "\n" : "") +
    `    ]\n` +
    `  }`
  );
}

async function main() {
  const targets = AIRPORTS.filter((a) => !AIRPORT_DRIVES[a.slug]);
  if (targets.length === 0) {
    console.log("Nothing to do — every airport already has an AIRPORT_DRIVES entry.");
    return;
  }
  console.log(`Generating for ${targets.length} airport(s) missing from AIRPORT_DRIVES.\n`);

  const entries = [];
  const dropped = [];
  let climateCount = 0, keptRoutes = 0, withDrive = 0;

  for (const a of targets) {
    const lat = a.lat, lon = a.lng;
    console.log(`\n>>> ${a.slug} (${a.iata}) ${lat},${lon}`);

    let climate;
    try {
      climate = await getClimate(lat, lon);
      climateCount++;
      console.log(`    climate: hot ${climate.hotMonth} ${climate.hotHigh}°C / cold ${climate.coldMonth} ${climate.coldHigh}°C`);
    } catch (e) {
      console.log(`    !! climate FAILED (${e.message}) — skipping airport entirely`);
      dropped.push(`${a.slug}: CLIMATE FAILED ${e.message} (airport skipped)`);
      continue;
    }

    const { cc, list } = destinationsFor(a);
    const drives = [];
    for (const dest of list) {
      const g = await geocode(dest.query, cc);
      if (g.error) {
        console.log(`    - DROP ${dest.label}: ${g.error}`);
        dropped.push(`${a.slug} -> ${dest.label}: ${g.error}`);
        continue;
      }
      const crow = haversineKm(lat, lon, g.lat, g.lon);
      if (crow > MAX_DEST_KM) {
        const msg = `geocode ${Math.round(crow)}km away (>${MAX_DEST_KM}) -> ${g.display}`;
        console.log(`    - DROP ${dest.label}: ${msg}`);
        dropped.push(`${a.slug} -> ${dest.label}: ${msg}`);
        continue;
      }
      try {
        const r = await osrm(lat, lon, g.lat, g.lon);
        drives.push({ to: dest.label, km: r.km, mins: r.mins });
        keptRoutes++;
        console.log(`    + ${dest.label}: ${r.km} km / ${r.mins} min`);
      } catch (e) {
        console.log(`    - DROP ${dest.label}: ${e.message}`);
        dropped.push(`${a.slug} -> ${dest.label}: ${e.message}`);
      }
    }
    if (drives.length) withDrive++;
    entries.push(serializeEntry(a.slug, climate, drives));
  }

  if (entries.length === 0) {
    console.log("\nNo entries produced (all airports failed climate). File unchanged.");
    return;
  }

  // Append new keys as text before the final closing brace, leaving every
  // existing entry byte-identical.
  let text = fs.readFileSync(DRIVES_FILE, "utf8");
  const marker = "\n};";
  const idx = text.lastIndexOf(marker);
  if (idx === -1) throw new Error("could not find closing brace in airportDrives.js");
  const before = text.slice(0, idx); // ends with the last entry's "  }"
  const after = text.slice(idx);     // "\n};\n"
  text = before + ",\n" + entries.join(",\n") + after;
  // Normalize to LF so appends never mix endings with a CRLF working-tree copy.
  text = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  fs.writeFileSync(DRIVES_FILE, text);

  console.log("\n========== SUMMARY ==========");
  console.log(`airports targeted : ${targets.length}`);
  console.log(`climate written   : ${climateCount}`);
  console.log(`airports w/ >=1 drive : ${withDrive}`);
  console.log(`routes kept       : ${keptRoutes}`);
  console.log(`routes dropped    : ${dropped.length}`);
  if (dropped.length) {
    console.log("\n--- dropped ---");
    for (const d of dropped) console.log("  " + d);
  }
  console.log(`\nWrote ${entries.length} new entr${entries.length === 1 ? "y" : "ies"} to lib/airportDrives.js`);
}

main().catch((e) => {
  console.error("FATAL", e);
  process.exit(1);
});
