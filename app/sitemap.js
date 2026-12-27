import { READY_AIRPORTS } from "@/lib/airports";
import { READY_COUNTRIES } from "@/lib/countries";
import { READY_CITIES } from "@/lib/cities";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { SITE } from "@/lib/site";
import { DE_SLUGS } from "@/lib/de/airportsDe";

// Bump when page content actually changes. A per-request `new Date()` makes
// every URL look modified on every crawl, so Google learns to ignore lastmod.
const CONTENT_UPDATED = new Date("2026-10-05");
const DE_ADDED = new Date("2026-12-27"); // last German content change

// hreflang pair for an English page and its German version. Google wants every
// URL in a pair to list all versions, itself included.
const pair = (en, de) => ({ languages: { en: `${SITE.domain}${en}`, de: `${SITE.domain}${de}`, "x-default": `${SITE.domain}${en}` } });

export default function sitemap() {
  const staticPages = [
    { url: SITE.domain, priority: 1 },
    { url: `${SITE.domain}/car-rental`, priority: 0.9 },
    { url: `${SITE.domain}/car-rental-fees`, priority: 0.6 },
    { url: `${SITE.domain}/car-rental-fee-index`, priority: 0.6 },
    { url: `${SITE.domain}/car-rental-vs-turo`, priority: 0.6 },
    { url: `${SITE.domain}/car-rental-under-25`, priority: 0.6 },
    { url: `${SITE.domain}/how-it-works`, priority: 0.4 },
    { url: `${SITE.domain}/about`, priority: 0.3 },
    { url: `${SITE.domain}/disclosure`, priority: 0.3 },
    { url: `${SITE.domain}/privacy`, priority: 0.2, alternates: pair("/privacy", "/de/datenschutz") },
    { url: `${SITE.domain}/terms`, priority: 0.2 },
    { url: `${SITE.domain}/alternatives`, priority: 0.5 },
    { url: `${SITE.domain}/embed`, priority: 0.5 },
  ];
  const airportPages = READY_AIRPORTS.map((a) => ({
    url: `${SITE.domain}/car-rental/${a.slug}`,
    priority: 0.8,
    ...(DE_SLUGS.includes(a.slug) ? { alternates: pair(`/car-rental/${a.slug}`, `/de/mietwagen/${a.slug}`) } : {}),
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
  // German section (/de): hub, privacy and one page per airport in DE_SLUGS.
  const german = [
    { url: `${SITE.domain}/de`, priority: 0.7 },
    { url: `${SITE.domain}/de/mietwagen-usa-tipps`, priority: 0.6 },
    { url: `${SITE.domain}/de/datenschutz`, priority: 0.2, alternates: pair("/privacy", "/de/datenschutz") },
    ...DE_SLUGS.map((slug) => ({
      url: `${SITE.domain}/de/mietwagen/${slug}`,
      priority: 0.7,
      alternates: pair(`/car-rental/${slug}`, `/de/mietwagen/${slug}`),
    })),
  ].map((p) => ({ ...p, lastModified: DE_ADDED }));
  return [...english, ...german];
}
