// Price-history data moat — the thing competitors' per-airport pages don't have.
//
// Backed by the D1 table car_price_history (migrations/0002_car_price_history.sql),
// same DB binding as the affiliate click log. Degrades to empty data when the
// binding is unavailable (plain `next dev`), so local work never breaks.
import { getCloudflareContext } from "@opennextjs/cloudflare";

function db() {
  try {
    return getCloudflareContext().env.DB || null;
  } catch {
    return null;
  }
}

// Daily average/min price for one airport over the last `days`, oldest first:
// [{ day: "2026-10-01", avg: 41.2, min: 29, count: 6 }, ...]
export async function getPriceHistory(airportSlug, days = 90) {
  const DB = db();
  if (!DB) return [];
  const since = new Date(Date.now() - days * 864e5).toISOString();
  try {
    const { results } = await DB.prepare(
      "select substr(captured_at,1,10) day, round(avg(price),2) avg, min(price) min, count(*) count " +
        "from car_price_history where airport_slug = ? and captured_at >= ? group by day order by day"
    ).bind(airportSlug, since).all();
    return results;
  } catch {
    return [];
  }
}

// Append snapshot rows. Called by the daily cron (app/api/snapshot) and /api/seed.
export async function writeSnapshot(rows) {
  const DB = db();
  if (!DB) throw new Error("D1 binding DB not available");
  const stmt = DB.prepare(
    "insert into car_price_history (airport_slug,category,price,currency,captured_at) values (?,?,?,?,?)"
  );
  await DB.batch(rows.map((r) => stmt.bind(r.airport_slug, r.category, r.price, r.currency, r.captured_at)));
  return rows.length;
}

// Turn a day-series into a tiny inline SVG sparkline (no chart lib).
export function sparklinePath(series, width = 280, height = 48, pad = 4) {
  if (series.length < 2) return null;
  const vals = series.map((d) => d.avg);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const stepX = (width - pad * 2) / (series.length - 1);
  const pts = vals.map((v, i) => {
    const x = pad + i * stepX;
    const y = pad + (height - pad * 2) * (1 - (v - min) / span);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return { d: `M ${pts.join(" L ")}`, min, max, first: vals[0], last: vals[vals.length - 1] };
}
