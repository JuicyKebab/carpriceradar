import { feeSource } from "@/lib/feeSources";
import { tripFee, perDayFeeBite } from "@/lib/feeTable";

// Spanish (Spain) formatting of the same AIRPORT_FEES figures the English pages
// use. Arithmetic is shared (tripFee, perDayFeeBite), only the wording differs.

const nf = (n, d = 2) => n.toLocaleString("es-ES", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true });
// "9,00 $", the usual order in Spain for an amount with a symbol.
export const usd = (n, d = 2) => `${nf(n, d)} $`;
export const pct = (n) => `${n.toLocaleString("es-ES", { maximumFractionDigits: 2 })} %`;

// Source line in Spanish. Airport documents keep their own (English) title.
export function sourceEs(src) {
  if (src.kind === "estimate") return { label: "cifra citada a menudo, aún sin cotejar con el tarifario del aeropuerto" };
  if (src.kind === "study") return { label: "estudio de la Tax Foundation sobre impuestos y tasas del alquiler de coches (abril de 2026)", url: src.url };
  return { label: `Tarifario del operador del aeropuerto: ${src.label}`, url: src.url };
}

const capFirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function buildFeeTableEs(fees, slug, taxNoteEs, feeNoteEs) {
  if (!fees) return null;
  const rows = [];
  const about = (src, v) => (src.kind === "estimate" ? `Unos ${v}` : v);
  if (typeof fees.concessionPct === "number") {
    const src = feeSource(slug, "concession");
    rows.push({ k: "Concession Recovery Fee (tarifa de concesión)", v: about(src, `${pct(fees.concessionPct)} del precio base`), src: sourceEs(src) });
  }
  const cfcSrc = feeSource(slug, "cfc");
  const cfcLabel = "Customer Facility Charge (tasa del centro de alquiler)";
  if (fees.cfcNone) {
    rows.push({ k: cfcLabel, v: "Este aeropuerto no aplica ninguna", src: sourceEs(cfcSrc) });
  } else if (typeof fees.cfcPerDay === "number") {
    rows.push({
      k: cfcLabel,
      v: about(cfcSrc, `${usd(fees.cfcPerDay)} por día de alquiler${fees.cfcCapDays ? ` (máximo ${fees.cfcCapDays} días)` : ""}`),
      src: sourceEs(cfcSrc),
    });
  } else if (typeof fees.cfcPerContract === "number") {
    rows.push({ k: cfcLabel, v: about(cfcSrc, `${usd(fees.cfcPerContract)} por alquiler (importe fijo, no por día)`), src: sourceEs(cfcSrc) });
  }
  if (feeNoteEs) rows.push({ k: "Nota sobre la Facility Charge", v: feeNoteEs });
  if (taxNoteEs) rows.push({ k: "Otros impuestos y tasas", v: capFirst(taxNoteEs) });

  const hasConcession = typeof fees.concessionPct === "number";
  const hasCfcDay = typeof fees.cfcPerDay === "number";
  let example = null;
  if (hasConcession || hasCfcDay) {
    const base = 50;
    const c = hasConcession ? (base * fees.concessionPct) / 100 : 0;
    const total = base + c + (hasCfcDay ? fees.cfcPerDay : 0);
    const parts = ["50 $ de precio base al día"];
    if (hasConcession) parts.push(`la tarifa de concesión (${pct(fees.concessionPct)}, es decir ${usd(c)})`);
    if (hasCfcDay) parts.push(`la Facility Charge (${usd(fees.cfcPerDay)})`);
    const sum = parts.join(" más ");
    example = hasConcession
      ? `Ejemplo: ${sum} suman unos ${usd(Math.round(total), 0)} al día. Los impuestos van aparte.`
      : `Ejemplo: ${sum} suman al menos ${usd(Math.round(total), 0)} al día. Faltan la tarifa de concesión, de la que no tenemos un porcentaje confirmado, y los impuestos.`;
  }
  return rows.length ? { rows, example } : null;
}

// Short fee summary for titles and tables, e.g. "11,11 % + 9 $/día".
export function feeShortEs(f) {
  if (!f) return null;
  const m = (n) => usd(n, Number.isInteger(n) ? 0 : 2);
  const p = f.concessionPct != null ? pct(f.concessionPct) : null;
  if (f.cfcPerDay != null) return { text: p ? `${p} + ${m(f.cfcPerDay)}/día` : `${m(f.cfcPerDay)}/día`, partial: !p };
  if (f.cfcPerContract != null) return { text: p ? `${p} + ${m(f.cfcPerContract)} fijos` : `${m(f.cfcPerContract)} fijos`, partial: !p };
  if (p) return { text: p, partial: false };
  return null;
}

// One-week airport add-on at 50 $/day; floor when the concession is missing.
export function weekFeeEs(f) {
  const t = tripFee(f, 50, 7);
  return t == null ? null : { amount: t, floor: typeof f.concessionPct !== "number" };
}

export { perDayFeeBite };

// FAQ answer listing each airport fee with "unos" where the figure is an estimate.
export function feeAnswerEs(f, slug, iata) {
  if (!f) return null;
  const est = (part) => (feeSource(slug, part).kind === "estimate" ? "unos " : "");
  const parts = [];
  if (typeof f.concessionPct === "number") parts.push(`${est("concession")}${pct(f.concessionPct)} del precio base como tarifa de concesión`);
  if (typeof f.cfcPerDay === "number") parts.push(`${est("cfc")}${usd(f.cfcPerDay)} al día de Customer Facility Charge${f.cfcCapDays ? ` (máximo ${f.cfcCapDays} días)` : ""}`);
  if (typeof f.cfcPerContract === "number") parts.push(`${est("cfc")}${usd(f.cfcPerContract)} de Customer Facility Charge por alquiler`);
  if (!parts.length) return null;
  const lead = `En el ${iata} se pagan ${parts.join(" y ")}.`;
  if (f.cfcNone) return `${lead} El aeropuerto no aplica Customer Facility Charge. A eso se suman los impuestos del estado y de la ciudad.`;
  if (typeof f.concessionPct !== "number") return `${lead} A eso se suman una tarifa de concesión, de la que no tenemos un porcentaje confirmado, y los impuestos del estado y del municipio.`;
  return `${lead} A eso se suman los impuestos del estado y del municipio.`;
}

// "¿Es más caro alquilar en el aeropuerto?" Answered from the fee data only.
export function pricierAnswerEs(f, slug, iata) {
  const est = (part) => (feeSource(slug, part).kind === "estimate" ? "unos " : "");
  const parts = [];
  if (typeof f.concessionPct === "number") parts.push(`la tarifa de concesión (${est("concession")}${pct(f.concessionPct)})`);
  if (typeof f.cfcPerDay === "number") parts.push(`la Facility Charge (${est("cfc")}${usd(f.cfcPerDay)} al día${f.cfcCapDays ? `, máximo ${f.cfcCapDays} días` : ""})`);
  if (typeof f.cfcPerContract === "number") parts.push(`la Facility Charge (${est("cfc")}${usd(f.cfcPerContract)} por alquiler)`);
  const which = parts.length ? parts.join(" y ") : "tasas propias del aeropuerto";
  const verb = parts.length > 1 ? "se suman" : "se suma";
  const week = weekFeeEs(f);
  const weekPart = week ? ` Con 50 $ al día, son ${week.floor ? "al menos " : ""}${usd(week.amount)} en una semana.` : "";
  const noConc = typeof f.concessionPct !== "number" ? " A eso se añade una tarifa de concesión de la que no tenemos un porcentaje confirmado." : "";
  return `Con el mismo precio base, sí: en el ${iata} ${verb} ${which}, que una oficina en la ciudad no cobra.${weekPart}${noConc} Que la ciudad salga más barata depende de su precio base y de lo que cueste llegar a la oficina.`;
}
