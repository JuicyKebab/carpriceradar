import { READY_AIRPORTS } from "@/lib/airports";
import { READY_COUNTRIES } from "@/lib/countries";
import { READY_CITIES } from "@/lib/cities";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { SITE } from "@/lib/site";
import { RENTAL_PICKUP, PICKUP_CHECKED } from "@/lib/rentalPickup";
import { DE_SLUGS } from "@/lib/de/airportsDe";
import { ES_SLUGS } from "@/lib/es/airportsEs";
import { airportLanguages, hasTranslation, PRIVACY_LANGUAGES } from "@/lib/langs";

// lastmod must be true: a per-request `new Date()` makes every URL look modified
// on every crawl, and a frozen date hides real updates, so Google stops trusting
// it either way. Each section carries the date its template or copy last changed
// (bump it in the same commit as the change); data-driven pages take the later of
// that and their own data date (pickup check, guide verification).
const EDITED = {
  home: "2026-12-27",
  airportHub: "2026-12-26",
  countryHub: "2026-12-27",
  feeHub: "2026-12-27",
  feeIndex: "2026-12-27",
  vsTuro: "2026-12-27",
  under25: "2026-12-27",
  howItWorks: "2026-12-27",
  about: "2026-12-27",
  disclosure: "2026-12-26",
  privacy: "2026-12-27",
  terms: "2026-12-27",
  alternatives: "2026-12-27",
  embed: "2026-12-11",
  airport: "2026-12-27", // also brand desk tables (Aena airports)
  fee: "2026-12-27",
  country: "2026-12-27",
  city: "2026-12-27",
};
const latest = (...isos) => new Date(isos.filter(Boolean).sort().at(-1));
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
    { url: SITE.domain, priority: 1, lastModified: latest(EDITED.home) },
    { url: `${SITE.domain}/car-rental`, priority: 0.9, lastModified: latest(EDITED.airportHub) },
    { url: `${SITE.domain}/rent-a-car`, priority: 0.8, lastModified: latest(EDITED.countryHub) },
    { url: `${SITE.domain}/car-rental-fees`, priority: 0.6, lastModified: latest(EDITED.feeHub) },
    { url: `${SITE.domain}/car-rental-fee-index`, priority: 0.6, lastModified: latest(EDITED.feeIndex) },
    { url: `${SITE.domain}/car-rental-vs-turo`, priority: 0.6, lastModified: latest(EDITED.vsTuro) },
    { url: `${SITE.domain}/car-rental-under-25`, priority: 0.6, lastModified: latest(EDITED.under25) },
    { url: `${SITE.domain}/how-it-works`, priority: 0.4, lastModified: latest(EDITED.howItWorks) },
    { url: `${SITE.domain}/about`, priority: 0.3, lastModified: latest(EDITED.about) },
    { url: `${SITE.domain}/disclosure`, priority: 0.3, lastModified: latest(EDITED.disclosure) },
    { url: `${SITE.domain}/privacy`, priority: 0.2, alternates: privacyAlt, lastModified: latest(EDITED.privacy) },
    { url: `${SITE.domain}/terms`, priority: 0.2, lastModified: latest(EDITED.terms) },
    { url: `${SITE.domain}/alternatives`, priority: 0.5, lastModified: latest(EDITED.alternatives) },
    { url: `${SITE.domain}/embed`, priority: 0.5, lastModified: latest(EDITED.embed) },
  ];
  const airportPages = READY_AIRPORTS.map((a) => ({
    url: `${SITE.domain}/car-rental/${a.slug}`,
    priority: 0.8,
    lastModified: latest(EDITED.airport, RENTAL_PICKUP[a.slug] && (RENTAL_PICKUP[a.slug].checked || PICKUP_CHECKED).iso),
    ...(hasTranslation(a.slug) ? { alternates: airportAlt(a.slug) } : {}),
  }));
  // Per-airport fee pages — only the indexable (ready) airports that have real
  // fee data. Non-ready fee pages are built but noindex, so they stay out here.
  const feePages = READY_AIRPORTS.filter((a) => AIRPORT_FEES[a.slug]).map((a) => ({
    url: `${SITE.domain}/car-rental-fees/${a.slug}`,
    priority: 0.6,
    lastModified: latest(EDITED.fee),
  }));
  const countryPages = READY_COUNTRIES.map((c) => ({
    url: `${SITE.domain}/rent-a-car/${c.slug}`,
    priority: 0.8,
    lastModified: latest(EDITED.country, c.verified),
  }));
  const cityPages = READY_CITIES.map((c) => ({
    url: `${SITE.domain}/car-rental-in/${c.slug}`,
    priority: 0.8,
    lastModified: latest(EDITED.city),
  }));
  const english = [...staticPages, ...airportPages, ...feePages, ...countryPages, ...cityPages];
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
