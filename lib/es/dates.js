import { MONTH_ES } from "@/lib/es/airportsEs";

// "2026-12-26" -> "26 de diciembre de 2026"
export function dateEs(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// "December 2026" (SITE.feesReviewed) -> "diciembre de 2026"
export function monthYearEs(s) {
  const [m, y] = s.split(" ");
  return MONTH_ES[m] ? `${MONTH_ES[m]} de ${y}` : s;
}
