import { SITE } from "@/lib/site";
import { READY_AIRPORTS } from "@/lib/airports";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { perDayFeeBite, tripFee } from "@/lib/feeTable";
import { feeSource, basis } from "@/lib/feeSources";

// The fee index as a CSV, built from the same AIRPORT_FEES numbers as the page.
export const dynamic = "force-static";

const BASE = 50;
const COLUMNS = [
  "airport", "iata", "city", "country", "currency",
  "concession_pct", "cfc_per_day", "cfc_cap_days", "cfc_per_rental", "no_cfc", "vat_pct",
  "added_per_day_on_50", "added_7_days_on_50", "concession_confirmed",
  "concession_source_type", "concession_source", "cfc_source_type", "cfc_source", "basis",
  "notes", "fee_page", "reviewed",
];

const cell = (v) => {
  if (v == null) return "";
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const money = (n) => (n == null ? null : n.toFixed(2));

export function GET() {
  const rows = READY_AIRPORTS.filter((a) => AIRPORT_FEES[a.slug]).map((a) => {
    const f = AIRPORT_FEES[a.slug];
    const vat = typeof f.vatPct === "number";
    const hasPct = typeof f.concessionPct === "number";
    const hasCfc = typeof f.cfcPerDay === "number" || typeof f.cfcPerContract === "number" || !!f.cfcNone;
    const conc = feeSource(a.slug, "concession");
    const cfcS = feeSource(a.slug, "cfc");
    return [
      a.name, a.iata, a.city, a.country, a.currency,
      f.concessionPct, f.cfcPerDay, f.cfcCapDays, f.cfcPerContract, f.cfcNone ? "yes" : null, f.vatPct,
      vat ? null : money(perDayFeeBite(f, BASE)),
      vat ? null : money(tripFee(f, BASE, 7)),
      vat ? null : hasPct && conc.kind !== "estimate" ? "yes" : "no",
      hasPct ? conc.kind : null, hasPct ? conc.url || conc.label : null,
      hasCfc ? cfcS.kind : null, hasCfc ? cfcS.url || cfcS.label : null,
      vat ? null : basis(a.slug, f),
      f.taxNote, `${SITE.domain}/car-rental-fees/${a.slug}`, SITE.feesReviewed,
    ];
  });
  const body = [COLUMNS, ...rows].map((r) => r.map(cell).join(",")).join("\n") + "\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'inline; filename="car-rental-fee-index.csv"',
    },
  });
}
