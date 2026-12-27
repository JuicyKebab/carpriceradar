import { DE_SLUGS } from "@/lib/de/airportsDe";
import { ES_SLUGS } from "@/lib/es/airportsEs";

// Language versions of an airport page. English is the default (x-default);
// German and Spanish exist only for the airports in their lists. Google wants
// every version to list all versions, itself included, so every language
// builds its hreflang set from here.
export const airportPath = {
  en: (slug) => `/car-rental/${slug}`,
  de: (slug) => `/de/mietwagen/${slug}`,
  es: (slug) => `/es/alquiler-coche/${slug}`,
};

export function airportLanguages(slug) {
  const l = { en: airportPath.en(slug) };
  if (DE_SLUGS.includes(slug)) l.de = airportPath.de(slug);
  if (ES_SLUGS.includes(slug)) l.es = airportPath.es(slug);
  l["x-default"] = airportPath.en(slug);
  return l;
}

// Only worth emitting when a page has another language besides English.
export const hasTranslation = (slug) => DE_SLUGS.includes(slug) || ES_SLUGS.includes(slug);

export const PRIVACY_LANGUAGES = { en: "/privacy", de: "/de/datenschutz", es: "/es/privacidad", "x-default": "/privacy" };
