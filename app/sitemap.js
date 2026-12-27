import { READY_AIRPORTS } from "@/lib/airports";
import { READY_COUNTRIES } from "@/lib/countries";
import { READY_CITIES } from "@/lib/cities";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { SITE } from "@/lib/site";
import { DE_SLUGS } from "@/lib/de/airportsDe";
import { ES_SLUGS } from "@/lib/es/airportsEs";
import { airportLanguages, hasTranslation, PRIVACY_LANGUAGES } from "@/lib/langs";

// Bump when page content actually changes. A per-request `new Date()` makes
// every URL look modified on every crawl, so Google learns to ignore lastmod.
const CONTENT_UPDATED = new Date("2026-10-05");
const DE_ADDED = new Date("2026-12-27"); // last German content change
const ES_ADDED = new Date("2026-12-27"); // last Spanish content change

// hreflang set with absolute URLs. Every URL in a set lists all versions,
// itself included, so each language version carries the same set.
const abs = (languages) => ({
  languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, `${SITE.domain}${v}`])),
});
const airportAlt = (slug) => abs(airportLanguages(slug));
const privacyAlt = abs(PRIVACY_LANGUAGES);

export default function sitemap() {
  const staticPages = [
    { url: SITE.domain, priority: 1 },
    { url: `${SITE.domain}/car-rental`, priority: 0.9 },
    { url: `${SITE.domain}/rent-a-car`, priority: 0.8 },
    { url: `${SITE.domain}/car-rental-fees`, priority: 0.6 },
    { url: `${SITE.domain}/car-rental-fee-index`, priority: 0.6 },
    { url: `${SITE.domain}/car-rental-vs-turo`, priority: 0.6 },
    { url: `${SITE.domain}/car-rental-under-25`, priority: 0.6 },
    { url: `${SITE.domain}/how-it-works`, priority: 0.4 },
    { url: `${SITE.domain}/about`, priority: 0.3 },
    { url: `${SITE.domain}/disclosure`, priority: 0.3 },
    { url: `${SITE.domain}/privacy`, priority: 0.2, alternates: privacyAlt },
    { url: `${SITE.domain}/terms`, priority: 0.2 },
    { url: `${SITE.domain}/alternatives`, priority: 0.5 },
    { url: `${SITE.domain}/embed`, priority: 0.5 },
  ];
  const airportPages = READY_AIRPORTS.map((a) => ({
    url: `${SITE.domain}/car-rental/${a.slug}`,
    priority: 0.8,
    ...(hasTranslation(a.slug) ? { alternates: airportAlt(a.slug) } : {}),
  }));
  // Per-airport fee pages — only the indexable (ready) airports that have real
  // fee data. Non-ready fee pages are built but noindex, so they stay out here.
  const feePages = READY_AIRPORTS.filter((a) => AIRPORT_FEES[a.slug]).map((a) => ({
    url: `${SITE.domain}/car-rental-fees/${a.slug}`,
    priority: 0.6,
  }));
  const countryPages = READY_COUNTRIES.map((c) => ({
    url: `${SITE.domain}/rent-a-car/${c.slug}`,
    priority: 0.8,
  }));
  const cityPages = READY_CITIES.map((c) => ({
    url: `${SITE.domain}/car-rental-in/${c.slug}`,
    priority: 0.8,
  }));
  const english = [...staticPages, ...airportPages, ...feePages, ...countryPages, ...cityPages].map((p) => ({
    ...p,
    lastModified: CONTENT_UPDATED,
  }));
  // German section (/de): hub, tips, privacy and one page per airport in DE_SLUGS.
  const german = [
    { url: `${SITE.domain}/de`, priority: 0.7 },
    { url: `${SITE.domain}/de/mietwagen-usa-tipps`, priority: 0.6 },
    { url: `${SITE.domain}/de/datenschutz`, priority: 0.2, alternates: privacyAlt },
    ...DE_SLUGS.map((slug) => ({ url: `${SITE.domain}/de/mietwagen/${slug}`, priority: 0.7, alternates: airportAlt(slug) })),
  ].map((p) => ({ ...p, lastModified: DE_ADDED }));
  // Spanish section (/es): hub, privacy and one page per airport in ES_SLUGS.
  const spanish = [
    { url: `${SITE.domain}/es`, priority: 0.7 },
    { url: `${SITE.domain}/es/privacidad`, priority: 0.2, alternates: privacyAlt },
    ...ES_SLUGS.map((slug) => ({ url: `${SITE.domain}/es/alquiler-coche/${slug}`, priority: 0.7, alternates: airportAlt(slug) })),
  ].map((p) => ({ ...p, lastModified: ES_ADDED }));
  return [...english, ...german, ...spanish];
}
