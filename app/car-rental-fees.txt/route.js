// Plaintext feed of the car-rental fee dataset: one airport per line. The
// machine-readable, free-to-cite twin of /car-rental-fees. Pure reuse of the
// airport lib loaders; verbatim fee/peak-season text (no prose parsing, no
// invented numbers). force-static — the data is a static import.
import { READY_AIRPORTS, formatDistance } from "@/lib/airports";
import { AIRPORT_DETAILS } from "@/lib/airportDetails";
import { AIRPORT_DRIVES } from "@/lib/airportDrives";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";
const SITEURL = SITE.domain || "https://carpriceradar.com";

const txt = { "Content-Type": "text/plain; charset=utf-8" };
const clean = (v) => (v == null ? "" : String(v).replace(/[|\r\n]+/g, " ").trim());

function driveTime(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

export function GET() {
  const rows = READY_AIRPORTS.map((a) => ({ a, d: AIRPORT_DETAILS[a.slug], dr: AIRPORT_DRIVES[a.slug] }))
    .filter((r) => r.d && r.d.airportFee)
    .sort((x, y) => x.a.country.localeCompare(y.a.country) || x.a.city.localeCompare(y.a.city));

  const lines = rows.map(({ a, d, dr }) => {
    const climate = dr?.climate ? `${dr.climate.hotHigh}C high in ${dr.climate.hotMonth}` : "";
    const drive = dr?.drives?.[0] ? `${clean(dr.drives[0].to)} ${formatDistance(dr.drives[0].km, a)}/${driveTime(dr.drives[0].mins)}` : "";
    return [
      a.iata,
      clean(a.city),
      clean(a.country),
      clean(d.airportFee),
      clean(d.peakSeason),
      climate,
      drive,
      `${SITEURL}/car-rental/${a.slug}`,
    ].join(" | ");
  });

  const countries = [...new Set(rows.map((r) => r.a.country))];
  const header = [
    `# CarPriceRadar: airport car-rental fees & logistics`,
    ``,
    `updated: ${new Date().toISOString().slice(0, 10)}`,
    `airports: ${rows.length}`,
    `countries: ${countries.length}`,
    `source: carpriceradar.com (airports' published fees at time of research; confirm at checkout)`,
    `human page: ${SITEURL}/car-rental-fees`,
    `columns (separated by |): iata | city | country | on-airport surcharges | peak season | climate | representative drive | link`,
    `reuse: free to cite with a link back to ${SITEURL}/car-rental-fees`,
    ``,
  ].join("\n");

  return new Response(header + lines.join("\n") + "\n", {
    headers: { ...txt, "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" },
  });
}
