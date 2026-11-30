// City pages are derived, not hand-authored: we group the existing airport
// records (lib/airports.js) by their `city` field so every city page is built
// from data that already powers an airport page. No new figures are invented
// here — a city page only ever aggregates the real airports serving that city
// plus their real fee / logistics / climate data.
//
// Why a separate route (/car-rental-in/[city]) instead of /car-rental/[city]:
// most single-airport city slugs (miami, denver, dublin, barcelona…) are byte
// -for-byte identical to an existing airport slug, so a sibling [city] route
// under /car-rental would collide. /car-rental-in/ also reads as the exact
// search intent — "car rental in miami".
import { BUILT_AIRPORTS, READY_AIRPORTS } from "./airports";

// Match the slug scheme airports already use (lowercase, diacritics stripped,
// non-alphanumerics to single hyphens).
export function citySlug(name) {
  return String(name)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Metro grouping: an airport may carry an optional `metro` field (e.g. JFK, LGA
// and EWR all set metro "New York"). When present it wins over `city`, so one
// city page can group airports whose own `city` differs (JFK=New York,
// EWR=Newark). Airports without a `metro` field behave exactly as before — the
// key and display name fall back to `city`, so no existing single-airport city
// page changes.
export function metroName(a) {
  return a.metro || a.city;
}
export function metroKey(a) {
  return citySlug(metroName(a));
}

// Group a list of airports into city objects, preserving first-seen order so
// the page set is stable across builds. Keyed by metro (see metroKey above).
function groupByCity(airportList) {
  const map = new Map();
  for (const a of airportList) {
    const slug = metroKey(a);
    let c = map.get(slug);
    if (!c) {
      c = {
        slug,
        city: metroName(a),
        region: a.region,
        country: a.country,
        countryCode: a.countryCode,
        currency: a.currency,
        airports: [],
      };
      map.set(slug, c);
    }
    c.airports.push(a);
  }
  return [...map.values()];
}

// Every city that should get a statically-built page (includes queued airports,
// whose own pages are built but noindex).
export const BUILT_CITIES = groupByCity(BUILT_AIRPORTS);
// Cities with at least one indexable airport. These are the ones we index and
// put in the sitemap — mirrors the airport/country "ready" gate.
export const READY_CITIES = groupByCity(READY_AIRPORTS);

const READY_CITY_SLUGS = new Set(READY_CITIES.map((c) => c.slug));

export function getCity(slug) {
  return BUILT_CITIES.find((c) => c.slug === slug) || null;
}

// A city is indexable once one of its airports is indexable.
export function isCityReady(slug) {
  return READY_CITY_SLUGS.has(slug);
}

// The ready airports serving a city, for display/linking on public pages.
export function readyAirportsForCity(slug) {
  return READY_AIRPORTS.filter((a) => metroKey(a) === slug);
}
