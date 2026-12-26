import { MONTH_DE } from "@/lib/de/airportsDe";

// "2026-12-26" -> "26. Dezember 2026"
export function dateDe(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// "December 2026" (SITE.feesReviewed) -> "Dezember 2026"
export function monthYearDe(s) {
  return s.replace(/^[A-Z][a-z]+/, (m) => MONTH_DE[m] || m);
}
