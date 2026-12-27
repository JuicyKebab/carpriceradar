import { feeSource } from "@/lib/feeSources";
import { tripFee, perDayFeeBite } from "@/lib/feeTable";

// German formatting of the same AIRPORT_FEES figures the English pages use.
// Arithmetic is shared (tripFee, perDayFeeBite), only the wording differs.

const nf = (n, d = 2) => n.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });
// "9,00 $" with a no-break space, the usual German order for a dollar amount.
export const usd = (n, d = 2) => `${nf(n, d)} $`;
export const pct = (n) => `${n.toLocaleString("de-DE", { maximumFractionDigits: 2 })} %`;

// Source line in German. Airport documents keep their own (English) title.
export function sourceDe(src) {
  if (src.kind === "estimate") return { label: "häufig genannter Wert, noch nicht mit dem Gebührenplan des Flughafens abgeglichen" };
  if (src.kind === "study") return { label: "Studie der Tax Foundation zu Steuern und Gebühren auf Mietwagen (April 2026)", url: src.url };
  return { label: `Gebührenplan des Flughafenbetreibers: ${src.label}`, url: src.url };
}

const capFirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function buildFeeTableDe(fees, slug, taxNoteDe, feeNoteDe) {
  if (!fees) return null;
  const rows = [];
  const about = (src, v) => (src.kind === "estimate" ? `Etwa ${v}` : v);
  if (typeof fees.concessionPct === "number") {
    const src = feeSource(slug, "concession");
    rows.push({ k: "Concession Recovery Fee (Konzessionsgebühr)", v: about(src, `${pct(fees.concessionPct)} des Grundpreises`), src: sourceDe(src) });
  }
  const cfcSrc = feeSource(slug, "cfc");
  const cfcLabel = "Customer Facility Charge (Gebühr für das Mietwagenzentrum)";
  if (fees.cfcNone) {
    rows.push({ k: cfcLabel, v: "Für diesen Flughafen keine ausgewiesen", src: sourceDe(cfcSrc) });
  } else if (typeof fees.cfcPerDay === "number") {
    rows.push({
      k: cfcLabel,
      v: about(cfcSrc, `${usd(fees.cfcPerDay)} pro Miettag${fees.cfcCapDays ? ` (höchstens ${fees.cfcCapDays} Tage)` : ""}`),
      src: sourceDe(cfcSrc),
    });
  } else if (typeof fees.cfcPerContract === "number") {
    rows.push({ k: cfcLabel, v: about(cfcSrc, `${usd(fees.cfcPerContract)} pro Anmietung (pauschal, nicht pro Tag)`), src: sourceDe(cfcSrc) });
  }
  if (feeNoteDe) rows.push({ k: "Hinweis zur Facility Charge", v: feeNoteDe });
  if (taxNoteDe) rows.push({ k: "Weitere Steuern und Gebühren", v: capFirst(taxNoteDe) });

  const hasConcession = typeof fees.concessionPct === "number";
  const hasCfcDay = typeof fees.cfcPerDay === "number";
  let example = null;
  if (hasConcession || hasCfcDay) {
    const base = 50;
    const c = hasConcession ? (base * fees.concessionPct) / 100 : 0;
    const total = base + c + (hasCfcDay ? fees.cfcPerDay : 0);
    const parts = ["50\u00a0$ Grundpreis pro Tag"];
    if (hasConcession) parts.push(`Konzessionsgebühr (${pct(fees.concessionPct)}, also ${usd(c)})`);
    if (hasCfcDay) parts.push(`Facility Charge (${usd(fees.cfcPerDay)})`);
    const sum = parts.join(" plus ");
    example = hasConcession
      ? `Rechenbeispiel: ${sum} ergeben etwa ${usd(Math.round(total), 0)} pro Tag. Die Steuern kommen noch obendrauf.`
      : `Rechenbeispiel: ${sum} ergeben mindestens ${usd(Math.round(total), 0)} pro Tag. Dazu kommen die Konzessionsgebühr, für die wir keinen bestätigten Satz haben, und die Steuern.`;
  }
  return rows.length ? { rows, example } : null;
}

// Short fee summary for tables and titles, e.g. "11,11 % + 9 $/Tag".
export function feeShortDe(f) {
  if (!f) return null;
  const m = (n) => usd(n, Number.isInteger(n) ? 0 : 2);
  const p = f.concessionPct != null ? pct(f.concessionPct) : null;
  if (f.cfcPerDay != null) return { text: p ? `${p} + ${m(f.cfcPerDay)}/Tag` : `${m(f.cfcPerDay)}/Tag`, partial: !p };
  if (f.cfcPerContract != null) return { text: p ? `${p} + ${m(f.cfcPerContract)} pauschal` : `${m(f.cfcPerContract)} pauschal`, partial: !p };
  if (p) return { text: p, partial: false };
  return null;
}

// One-week airport add-on at 50 $/day, and whether the concession is missing
// (then the figure is a floor: "mindestens").
export function weekFeeDe(f) {
  const t = tripFee(f, 50, 7);
  return t == null ? null : { amount: t, floor: typeof f.concessionPct !== "number" };
}

export { perDayFeeBite };

// FAQ answer listing each airport fee with its own "etwa" when that figure is an
// estimate. Names a missing concession instead of leaving it out silently.
export function feeAnswerDe(f, slug, iata) {
  if (!f) return null;
  const est = (part) => (feeSource(slug, part).kind === "estimate" ? "etwa " : "");
  const parts = [];
  if (typeof f.concessionPct === "number") parts.push(`${est("concession")}${pct(f.concessionPct)} des Grundpreises als Konzessionsgebühr`);
  if (typeof f.cfcPerDay === "number") parts.push(`${est("cfc")}${usd(f.cfcPerDay)} pro Tag Customer Facility Charge${f.cfcCapDays ? ` (höchstens ${f.cfcCapDays} Tage)` : ""}`);
  if (typeof f.cfcPerContract === "number") parts.push(`${est("cfc")}${usd(f.cfcPerContract)} Customer Facility Charge pro Anmietung`);
  if (!parts.length) return null;
  const lead = `Am ${iata} zahlen Sie ${parts.join(" und ")}.`;
  if (f.cfcNone) return `${lead} Eine Customer Facility Charge weist der Flughafen nicht aus. Dazu kommen die Steuern von Bundesstaat und Stadt.`;
  if (typeof f.concessionPct !== "number") return `${lead} Dazu kommen eine Konzessionsgebühr, für die wir keinen bestätigten Satz haben, und die Steuern von Bundesstaat und Kommune.`;
  return `${lead} Dazu kommen die Steuern von Bundesstaat und Kommune.`;
}
