import { feeSource } from "@/lib/feeSources";

// Shared fee-table builder. Turns the structured, source-transcribed AIRPORT_FEES
// into display rows + an honest worked example, naming ONLY the components that
// actually exist in the data. Returns null when no clean numbers exist, so the
// whole section is omitted rather than fabricated. `sym` is the currency symbol.
//
// Used by both the per-airport page (/car-rental/[airport]) and the per-airport
// fee page (/car-rental-fees/[airport]) so the markup never drifts between them.
// Each fee row carries `src` (see lib/feeSources.js); estimates read "About".
export function buildFeeTable(fees, sym, slug) {
  if (!fees) return null;
  const rows = [];
  const about = (src, v) => (src.kind === "estimate" ? `About ${v}` : v);
  if (typeof fees.concessionPct === "number") {
    const src = feeSource(slug, "concession");
    rows.push({ k: "Airport concession recovery fee", v: about(src, `${fees.concessionPct}% of the base rate`), src });
  }
  const cfcSrc = feeSource(slug, "cfc");
  if (fees.cfcNone) {
    rows.push({ k: "Customer facility charge", v: "None listed for this airport", src: cfcSrc });
  } else if (typeof fees.cfcPerDay === "number") {
    rows.push({
      k: "Customer facility charge",
      v: about(cfcSrc, `${sym}${fees.cfcPerDay.toFixed(2)} per rental day${fees.cfcCapDays ? ` (capped at ${fees.cfcCapDays} days)` : ""}`),
      src: cfcSrc,
    });
  } else if (typeof fees.cfcPerContract === "number") {
    rows.push({ k: "Customer facility charge", v: about(cfcSrc, `${sym}${fees.cfcPerContract.toFixed(2)} per rental (a flat charge, not per day)`), src: cfcSrc });
  }
  if (typeof fees.vatPct === "number") {
    rows.push({ k: "VAT (already in the quoted rate)", v: `${fees.vatPct}%` });
  }
  if (fees.taxNote) {
    rows.push({ k: "Other taxes & charges", v: fees.taxNote });
  }

  // Worked example: honest arithmetic on the real rates, only naming the
  // components that actually exist. Only for the US-style concession/CFC model
  // (VAT is already inside the EU quote, so there is nothing to add on top).
  let example = null;
  const hasConcession = typeof fees.concessionPct === "number";
  const hasCfcDay = typeof fees.cfcPerDay === "number";
  if (typeof fees.vatPct !== "number" && (hasConcession || hasCfcDay)) {
    const base = 50;
    const concessionAmt = hasConcession ? (base * fees.concessionPct) / 100 : 0;
    const cfcAmt = hasCfcDay ? fees.cfcPerDay : 0;
    const total = base + concessionAmt + cfcAmt;
    const parts = [];
    if (hasConcession) parts.push(`the ${fees.concessionPct}% concession recovery fee (${sym}${concessionAmt.toFixed(2)})`);
    if (hasCfcDay) parts.push(`the ${sym}${cfcAmt.toFixed(2)}/day facility charge`);
    const joined = parts.length === 2 ? `${parts[0]} and ${parts[1]}` : parts[0];
    const verb = parts.length === 2 ? "are" : "is";
    example = hasConcession
      ? `A ${sym}${base}/day base rate becomes about ${sym}${Math.round(total)}/day once ${joined} ${verb} added, before state and local tax, which stacks on top.`
      : `A ${sym}${base}/day base rate becomes at least ${sym}${Math.round(total)}/day once ${joined} ${verb} added. The airport concession recovery fee comes on top (we have no confirmed rate for it here), and so does state and local tax.`;
  }

  return rows.length ? { rows, example } : null;
}

// The sourced airport add-on as a short title fragment ("11.11% + $6/day") and
// a sentence fragment for descriptions. VAT-only entries return null: VAT is
// already in the quoted rate, so it is not an airport add-on. `partial` = no
// confirmed concession %, so the facility charge is not the whole add-on.
export function feeHeadline(f) {
  if (!f) return null;
  const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
  const pct = f.concessionPct != null ? `${f.concessionPct}%` : null;
  // "an 11.11%", "an 8%", "a 10%"
  const art = (s) => (/^(8|11|18)/.test(s) ? "an" : "a");
  let short = null, long = null;
  if (f.cfcPerDay != null) {
    short = pct ? `${pct} + ${money(f.cfcPerDay)}/day` : `${money(f.cfcPerDay)}/day`;
    long = pct
      ? `${art(pct)} ${pct} concession recovery fee plus ${art(money(f.cfcPerDay).slice(1))} ${money(f.cfcPerDay)} per day facility charge`
      : `${art(money(f.cfcPerDay).slice(1))} ${money(f.cfcPerDay)} per day customer facility charge`;
  } else if (f.cfcPerContract != null) {
    short = pct ? `${pct} + ${money(f.cfcPerContract)}` : money(f.cfcPerContract);
    long = pct
      ? `${art(pct)} ${pct} concession recovery fee plus ${art(money(f.cfcPerContract).slice(1))} ${money(f.cfcPerContract)} facility charge per rental`
      : `${art(money(f.cfcPerContract).slice(1))} ${money(f.cfcPerContract)} facility charge per rental`;
  } else if (pct) {
    short = pct;
    long = `${art(pct)} ${pct} concession recovery fee`;
  }
  return short ? { short, long, partial: !pct } : null;
}

// Total documented airport add-on for a whole rental of `days` days on a
// `base`/day rate: concession % on every day, the per-day facility charge up
// to its cap, and a flat per-rental charge once. Before tax. VAT-only and
// fee-less entries return null.
export function tripFee(fees, base = 50, days = 7) {
  if (!fees) return null;
  const hasConcession = typeof fees.concessionPct === "number";
  const hasCfcDay = typeof fees.cfcPerDay === "number";
  const hasCfcContract = typeof fees.cfcPerContract === "number";
  if (!hasConcession && !hasCfcDay && !hasCfcContract) return null;
  const concession = hasConcession ? (base * days * fees.concessionPct) / 100 : 0;
  const cfcDays = fees.cfcCapDays ? Math.min(days, fees.cfcCapDays) : days;
  const cfc = (hasCfcDay ? fees.cfcPerDay * cfcDays : 0) + (hasCfcContract ? fees.cfcPerContract : 0);
  return concession + cfc;
}

// Per-day recurring fee bite on a $50/day base, for ranking the US-style model
// (concession % charged per day + the per-day customer facility charge). Flat
// per-contract charges and the VAT-only EU model are excluded on purpose, since
// they are not a per-day recurring add-on. Returns null when neither exists.
export function perDayFeeBite(fees, base = 50) {
  if (!fees) return null;
  const hasConcession = typeof fees.concessionPct === "number";
  const hasCfcDay = typeof fees.cfcPerDay === "number";
  if (!hasConcession && !hasCfcDay) return null;
  const concessionAmt = hasConcession ? (base * fees.concessionPct) / 100 : 0;
  const cfcAmt = hasCfcDay ? fees.cfcPerDay : 0;
  return concessionAmt + cfcAmt;
}
