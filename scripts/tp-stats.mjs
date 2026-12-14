// Travelpayouts clicks and bookings for all three sites (one account, one token).
// Usage: node scripts/tp-stats.mjs [YYYY-MM-DD] [--bots]   (default: last 30 days, bots excluded)
// Token: TRAVELPAYOUTS_TOKEN in .env.local. Rows with type "redirect" are clicks; other types are bookings.
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)])
);
const args = process.argv.slice(2);
const withBots = args.includes("--bots");
const since = args.find((a) => /^\d{4}-\d{2}-\d{2}$/.test(a)) || new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
const SITES = { 616691: "GBScout", 582852: "AmIOwed", 616703: "carpriceradar" };
const fields = ["date", "campaign_name_en", "sub_id", "traffic_source", "type", "state", "is_bot", "user_country", "user_device_type", "paid_profit_usd", "processing_profit_usd"];

const rows = [];
for (let offset = 0; ; offset += 1000) {
  const r = await fetch("https://api.travelpayouts.com/statistics/v1/execute_query", {
    method: "POST",
    headers: { "X-Access-Token": env.TRAVELPAYOUTS_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({ fields, filters: [{ field: "date", op: "ge", value: since }], limit: 1000, offset }),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}: ${await r.text()}`);
  const j = await r.json();
  rows.push(...j.results);
  if (offset + 1000 >= j.total_rows) break;
}

const used = rows.filter((x) => withBots || !Number(x.is_bot));
const bump = (obj, key, x) => {
  const a = (obj[key] ||= { clicks: 0, bookings: 0, usd: 0 });
  if (x.type === "redirect") a.clicks++;
  else a.bookings++;
  a.usd += Number(x.paid_profit_usd || 0) + Number(x.processing_profit_usd || 0);
};
const line = (k, a) => `${String(a.clicks).padStart(5)} clicks ${String(a.bookings).padStart(3)} bookings  $${a.usd.toFixed(2)}  ${k}`;
const print = (title, agg) => {
  console.log(`\n${title}`);
  for (const [k, a] of Object.entries(agg).sort((p, q) => q[1].clicks - p[1].clicks)) console.log(line(k, a));
};

const botRows = rows.filter((x) => Number(x.is_bot)).length;
console.log(`Since ${since}: ${rows.length} rows, ${botRows} flagged as bot (${withBots ? "included" : "excluded"})`);
const bySite = {}, byProg = {}, byCountry = {}, byDevice = {};
for (const x of used) {
  const site = SITES[x.traffic_source] || `project ${x.traffic_source}`;
  bump(bySite, site, x);
  bump(byProg, `${site} | ${x.campaign_name_en} | ${x.sub_id || "(none)"}`, x);
  bump(byCountry, x.user_country || "(unknown)", x);
  bump(byDevice, x.user_device_type || "(unknown)", x);
}
print("Per site", bySite);
print("Per site, programme and sub_id", byProg);
print("Per country", byCountry);
print("Per device", byDevice);
