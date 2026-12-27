import Link from "next/link";
import { DE_SLUGS } from "@/lib/de/airportsDe";
import { ES_SLUGS } from "@/lib/es/airportsEs";
import { airportLanguages, hasTranslation } from "@/lib/langs";
import BookCard from "@/app/components/BookCard";
import ExcessCover from "@/app/components/ExcessCover";
import StickyCta from "@/app/components/StickyCta";
import FeeRows from "@/app/components/FeeRows";
import AltPartners from "@/app/components/AltPartners";
import { notFound } from "next/navigation";
import { BUILT_AIRPORTS, READY_AIRPORTS, getAirport, nearbyAirports, currencySymbol, formatDistance } from "@/lib/airports";
import { getPriceHistory, sparklinePath } from "@/lib/priceHistory";
import { AIRPORT_DETAILS, AIRPORT_FEES } from "@/lib/airportDetails";
import { buildFeeTable, feeHeadline, tripFee } from "@/lib/feeTable";
import { AIRPORT_DRIVES } from "@/lib/airportDrives";
import { RENTAL_PICKUP, PICKUP_CHECKED } from "@/lib/rentalPickup";
import { RENTAL_DEPTH, DEPTH_CHECKED } from "@/lib/rentalDepth";
import { RENTAL_DESKS, DESKS_CHECKED } from "@/lib/rentalDesks";
import { pillarForAirport } from "@/lib/countries";
import { delayStatsLink, esimLink } from "@/lib/sisterSites";
import { metroKey, isCityReady } from "@/lib/cities";
import { SITE } from "@/lib/site";

function driveTime(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

// Stable per-slug hash so each airport gets a fixed-but-varied intro instead of
// every page opening with the same sentence. Deterministic across builds.
function slugHash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Intro variants for the live-compare hero. Each is factually safe for every
// airport (no fee claims — those only appear in the fee section when the data
// exists). Different openers and rhythms keep the page set from reading templated.
function heroLead(a) {
  const variants = [
    `Compare car rental at ${a.name} (${a.iata}) across suppliers and car types for your dates on DiscoverCars, and see here how pickup actually works before you land.`,
    `Renting at ${a.city} Airport (${a.iata})? Check where the rental center sits and what the drive out costs you here, then line up the suppliers for your dates on DiscoverCars.`,
    `Rates for a car at ${a.name} (${a.iata}) swing between suppliers. Compare them for your exact dates on DiscoverCars, and know what to expect at the counter.`,
    `Here is the ${a.city} (${a.iata}) pickup a booking page won't walk you through, with a link to live supplier rates for your dates.`,
    `Pick up at ${a.city} (${a.iata}) without the surprises: read the rental-center and toll detail before you go, and compare supplier rates for your dates on DiscoverCars.`,
  ];
  return variants[slugHash(a.slug) % variants.length];
}

// Per-airport titles where GSC shows a different intent than the head term
// (27 Dec 2026). PHX: most queries are the Rental Car Center address. DEN has
// no single rental car center (company lots, courtesy shuttle), and the
// queries are "car rental denver airport" plus "return".
const TITLE_OVERRIDE = {
  "phoenix-sky-harbor": "Phoenix Airport Rental Car Center: 1805 E Sky Harbor Cir S",
  "denver": "Denver Airport (DEN) car rental: shuttle, lots & return",
};

// Non-US airports with the most GSC impressions (24 Sep to 24 Dec 2026) get the
// excess explainer. DiscoverCars does not state Full Coverage terms for the US.
const EXCESS_COVER_AIRPORTS = new Set(["edinburgh", "manchester", "palma-mallorca", "cancun", "porto", "dublin", "lisbon", "paris-cdg", "dubai"]);

export function generateStaticParams() {
  return BUILT_AIRPORTS.map((a) => ({ airport: a.slug }));
}

export async function generateMetadata({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  if (!a) return {};
  // Keep the keyword part within ~60 chars so Google only truncates the brand suffix.
  const long = `${a.city} Airport (${a.iata}) car rental, rental car center & return`;
  const short = `${a.city} Airport (${a.iata}) car rental & return`;
  const title = TITLE_OVERRIDE[slug] || (long.length <= 60 ? long : short.length <= 60 ? short : `${a.city} (${a.iata}) car rental & return`);
  return {
    // `absolute` skips the root layout's "%s | CarPriceRadar" template, so the
    // <title> Google sees is exactly this (already tuned to <=60 chars) rather
    // than that plus the brand suffix, left to Google's truncation to drop.
    title: { absolute: title },
    description: metaDescription(a),
    alternates: {
      canonical: `/car-rental/${a.slug}`,
      ...(hasTranslation(a.slug) ? { languages: airportLanguages(a.slug) } : {}),
    },
    openGraph: { title: `${title} | ${SITE.name}`, type: "article" },
    // Queued airports are built but held back from the index until promoted.
    ...(a.status === "ready" ? {} : { robots: { index: false, follow: true } }),
  };
}

// Lead with the official pickup address where we have one: it is the fact a
// searcher is after and booking sites bury it. Falls back past ~158 chars.
function metaDescription(a) {
  const p = RENTAL_PICKUP[a.slug];
  const h = feeHeadline(AIRPORT_FEES[a.slug]);
  const options = [];
  if (p?.address) {
    if (h && !h.partial) options.push(`Pick up your ${a.iata} rental car at ${p.address}. Airport fees: ${h.short}. How pickup and return work, with rates compared.`);
    options.push(`Pick up your ${a.iata} rental car at ${p.address}. How pickup, return and airport fees work, with rates compared.`);
  }
  options.push(
    `Car rental at ${a.name} (${a.iata}): where the rental car center is, how pickup, return and fees work, and live supplier rates.`,
    `${a.city} (${a.iata}) car rental: where the rental car center is, how pickup, return and airport fees work, and live supplier rates.`
  );
  return options.find((d) => d.length <= 158) || options[options.length - 1];
}

// Airport-specific FAQ — real questions, answered from this airport's own data.
// Extra questions answered only from data we hold for this airport; a
// question without data is left out rather than answered vaguely.
// "Alamo, Avis: rule." once per distinct rule, instead of one line per brand.
function groupBy(rows) {
  const by = new Map();
  for (const x of rows) {
    const rule = x.afterHoursReturn.replace(/\.$/, "");
    by.set(rule, [...(by.get(rule) || []), x.brand]);
  }
  return [...by].map(([rule, brands]) => `${brands.join(", ")}: ${rule}.`);
}

function dataFaq(a) {
  const out = [];
  const f = AIRPORT_FEES[a.slug];
  const h = feeHeadline(f);
  const sym = currencySymbol(a.currency);
  const week = f && typeof f.vatPct !== "number" ? tripFee(f, 50, 7) : null;
  const atLeast = f && typeof f.concessionPct !== "number" ? "at least " : "";
  const p = RENTAL_PICKUP[a.slug];
  if (p) {
    out.push({
      q: `What is the address of the ${a.iata} rental car center?`,
      a: `${p.address ? `The airport gives ${p.address}.` : `The airport describes it as: ${p.location}.`} We checked this on the airport's own rental car page on ${(p.checked || PICKUP_CHECKED).label}.`,
    });
  }
  if (h) {
    out.push({
      q: `How much are the airport fees for a rental car at ${a.iata}?`,
      a: `Renting at the airport adds ${h.long}${h.partial ? ", plus other airport fees we have no confirmed rate for" : ""}, before tax.${week != null ? ` On a ${sym}50 a day car, that comes to ${atLeast}${sym}${week.toFixed(2)} over a week.` : ""}`,
      link: { href: `/car-rental-fees/${a.slug}`, label: `Full ${a.iata} fee breakdown` },
    });
  }
  if (week != null) {
    out.push({
      q: `Is it cheaper to rent a car away from ${a.iata}?`,
      a: `Often, because a branch in town does not charge the airport fees: on a ${sym}50 a day week that is ${atLeast}${sym}${week.toFixed(2)} you would not pay. Some off-airport branches add a smaller fee of their own, and a taxi or rideshare to the branch can eat the saving on a short trip.`,
    });
  }
  const late = (RENTAL_DEPTH[a.slug]?.suppliers || []).filter((x) => x.afterHoursReturn);
  if (late.length) {
    out.push({
      q: `Can I return a rental car after hours at ${a.iata}?`,
      a: groupBy(late).join(" ") + " Other brands: check your rental agreement before you plan a late drop-off.",
    });
  }
  if (a.countryCode === "US") {
    out.push({
      q: `Can I rent a car at ${a.iata} if I am under 25?`,
      a: `Usually, yes. Most major US companies rent from 21, some from 20, and add a daily young-driver fee until you turn 25. In New York and Michigan, state law makes rental companies rent to younger drivers too.`,
      link: { href: "/car-rental-under-25", label: "Young-driver fees explained" },
    });
  }
  return out;
}

function buildFaq(a) {
  return [
    {
      q: `Where do you pick up a rental car at ${a.city} (${a.iata})?`,
      a: a.rentalCenter,
    },
    {
      q: `Where do you return a rental car at ${a.city} (${a.iata})?`,
      a: `Follow the rental car return signs on the approach roads. Most brands take the car back at the same rental center where you collected it, unless your booking names a different drop-off. Refuel before you return and leave time for the trip back to your terminal.`,
    },
    {
      q: `When is the cheapest time to book a rental car at ${a.iata}?`,
      a: `Prices at ${a.iata} move week to week, so there is no fixed answer. As a rule, booking two to three weeks ahead beats the walk-up rate, and midweek pickups are usually cheaper than weekend ones. Compare your exact dates on DiscoverCars (link above) before you commit.`,
    },
    {
      q: `Do I need to watch out for tolls driving from ${a.city}?`,
      a: a.localDriving,
    },
    {
      q: `Which car type should I rent at ${a.iata}?`,
      a: `For city trips a compact or economy car is usually enough and cheapest. If you are heading to ${a.popularRoutes[0]} or ${a.popularRoutes[1]}, size up for the luggage and distance. Compare the rate per car type on DiscoverCars before deciding.`,
    },
    ...dataFaq(a),
    {
      q: `Does it cost more to book through ${SITE.name} than going direct?`,
      a: `No. We charge you nothing and add no fee. If you book through one of our partner links they pay us a commission, not you, and that is what funds this site.`,
    },
  ];
}

export default async function AirportPage({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  if (!a) notFound();

  const history = SITE.priceHistoryEnabled ? await getPriceHistory(a.slug, 90) : [];
  const spark = sparklinePath(history);
  const latest = history.length ? history[history.length - 1] : null;
  const trend =
    spark && spark.last != null && spark.first != null
      ? spark.last > spark.first
        ? "up"
        : spark.last < spark.first
          ? "down"
          : "flat"
      : null;
  const faq = buildFaq(a);
  const nearby = nearbyAirports(a, 3);
  // Other indexable airports in the same country, excluding self + the nearby set
  // already shown. Gives a non-geographic internal-link path for users + crawlers.
  const sameCountry = READY_AIRPORTS.filter(
    (x) => x.country === a.country && x.slug !== a.slug && !nearby.some((n) => n.slug === x.slug)
  ).slice(0, 6);
  const pillar = pillarForAirport(a.slug);
  const cityPageSlug = metroKey(a);
  const cityIndexed = isCityReady(cityPageSlug);
  const bookUrl = `/go/dc?a=${a.slug}`;
  const drivesData = AIRPORT_DRIVES[a.slug];
  const climate = drivesData?.climate;
  const drives = drivesData?.drives || [];
  const details = AIRPORT_DETAILS[a.slug];
  const feeSym = currencySymbol(a.currency);
  const feeTable = buildFeeTable(AIRPORT_FEES[a.slug], feeSym, a.slug);
  const feesData = AIRPORT_FEES[a.slug];
  const pickup = RENTAL_PICKUP[a.slug];
  const depth = RENTAL_DEPTH[a.slug];
  const desks = RENTAL_DESKS[a.slug];
  // After-hours column: shown once below the table when every brand has the
  // same rule, dropped when no brand has one.
  const ahRules = [...new Set((depth?.suppliers || []).map((x) => x.afterHoursReturn))];
  const ahShared = ahRules.length === 1 && ahRules[0] ? ahRules[0] : null;
  const ahColumn = !ahShared && ahRules.some(Boolean);
  const headline = feeHeadline(feesData);
  // On/off-airport framing only applies to the US-style model (a concession fee
  // and/or a per-day CFC that an off-airport branch avoids). Omit for VAT-only
  // EU airports and where no fee numbers exist.
  const showOnOffAirport =
    feesData && typeof feesData.vatPct !== "number" &&
    (typeof feesData.concessionPct === "number" || typeof feesData.cfcPerDay === "number" || typeof feesData.cfcPerContract === "number");
  const goodToKnow = details
    ? [
        { k: "Suppliers on site", v: details.suppliers },
        { k: "Fees that inflate the rate", v: details.airportFee },
        { k: "Tolls & E-ZPass", v: details.tolls },
        { k: "When prices peak", v: details.peakSeason },
        { k: "Money-saving tip", v: details.moneyTip },
      ].filter((r) => r.v)
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
          { "@type": "ListItem", position: 2, name: "Airports", item: `${SITE.domain}/car-rental` },
          { "@type": "ListItem", position: 3, name: `${a.city} (${a.iata})`, item: `${SITE.domain}/car-rental/${a.slug}` },
        ],
      },
      ...(pickup?.address
        ? [
            {
              "@type": "Place",
              name: `${a.name} rental car center`,
              address: {
                "@type": "PostalAddress",
                streetAddress: pickup.address,
                addressRegion: a.region,
                addressCountry: a.countryCode,
              },
              containedInPlace: { "@type": "Airport", name: a.name, iataCode: a.iata },
              url: pickup.sourceUrl,
            },
          ]
        : []),
      // Only claim an offer when we have real price data — never fabricate.
      ...(latest
        ? [
            {
              "@type": "Product",
              name: `Car rental at ${a.name} (${a.iata})`,
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: a.currency,
                lowPrice: latest.min,
                offerCount: latest.count,
                availability: "https://schema.org/InStock",
              },
            },
          ]
        : []),
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> › <Link href="/car-rental">Airports</Link> › <span aria-current="page">{a.city} ({a.iata})</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <div className="wrap">
          <h1>{a.city} Airport ({a.iata}) car rental: pickup, fees and return</h1>
          <p className="lead">
            {latest
              ? `Prices at ${a.name} move week to week. See the trend, then compare suppliers before you book.`
              : heroLead(a)}
          </p>
          {SITE.author.name && (
            <p className="faint" style={{ marginTop: 10 }}>
              Researched by <a href="/about#editorial">{SITE.author.name}</a>, from airport documents, the Tax Foundation&apos;s rental car study and
              published fee summaries; each figure names its source. Fees &amp; data last reviewed {SITE.feesReviewed}.
              {DE_SLUGS.includes(a.slug) && (
                <>
                  {" "}
                  <a href={`/de/mietwagen/${a.slug}`} hrefLang="de" lang="de">Diese Seite auf Deutsch</a>
                </>
              )}
              {ES_SLUGS.includes(a.slug) && (
                <>
                  {" "}
                  <a href={`/es/alquiler-coche/${a.slug}`} hrefLang="es" lang="es">Esta página en español</a>
                </>
              )}
            </p>
          )}
          {cityIndexed && (
            <p className="faint" style={{ marginTop: 6 }}>
              Weighing up more than one airport? See{" "}
              <Link href={`/car-rental-in/${cityPageSlug}`}>car rental in {a.city}</Link>, across every airport that serves the city.
            </p>
          )}
          {(pickup || headline) && (
            <div className="card" style={{ marginTop: 18, maxWidth: 680 }}>
              <dl className="info-list">
                {pickup && (
                  <div className="info-row">
                    <dt className="k">Rental car pickup</dt>
                    <dd className="v">
                      {pickup.address || pickup.location}{" "}
                      <a href="#pickup" className="faint">How to get there</a>
                    </dd>
                  </div>
                )}
                {headline && (
                  <div className="info-row">
                    <dt className="k">Airport fees</dt>
                    <dd className="v">
                      {headline.short}
                      {headline.partial ? " facility charge, plus other airport fees" : ""}{" "}
                      <Link href={`/car-rental-fees/${a.slug}`} className="faint">Full fee breakdown</Link>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* Price module */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="card">
            {SITE.priceHistoryEnabled ? (
              /* Price-history view — active once a live feed populates the trend. */
              <div className="pricebox">
                <div>
                  {latest ? (
                    <>
                      <div className="faint">Recent average, all car types</div>
                      <div className="big">
                        {currencySymbol(a.currency)}
                        {latest.avg} <small>/ day</small>
                      </div>
                      {trend && (
                        <p className="muted" style={{ marginTop: 6 }}>
                          {trend === "down"
                            ? "Prices have eased over the tracked period. This is a reasonable time to book."
                            : trend === "up"
                              ? "Prices have climbed recently. If your dates are flexible, it may pay to wait."
                              : "Prices have held steady over the tracked period."}
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="faint">Live prices</div>
                      <div className="big" style={{ fontSize: "1.6rem" }}>Check today&apos;s rate</div>
                      <p className="muted" style={{ marginTop: 6 }}>
                        Check the live rate now through our partner and come back to watch the trend.
                      </p>
                    </>
                  )}
                  <a href={bookUrl} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 14 }}>
                    {trend === "down" ? `Lock in this rate at ${a.iata}` : `Compare live prices at ${a.iata}`} on DiscoverCars &rarr;
                  </a>
                  <p className="faint" style={{ marginTop: 8, maxWidth: 560 }}>
                    You&apos;ll compare and book on DiscoverCars.com. We add no fee of our own, we
                    never see your card details, and we only earn a commission if you book.
                  </p>
                </div>
                <div>
                  <p className="muted" style={{ fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}>Price trend</p>
                  {spark ? (
                    <>
                      <svg className="spark" viewBox="0 0 280 48" preserveAspectRatio="none" role="img" aria-label={`Price trend for ${a.iata}`}>
                        <path d={spark.d} />
                      </svg>
                      <p className="faint" style={{ marginTop: 6 }}>
                        Daily average, last {history.length} days tracked.
                      </p>
                    </>
                  ) : (
                    <p className="faint">Price trend chart appears once we have a few days of data for {a.iata}.</p>
                  )}
                </div>
              </div>
            ) : (
              /* Live-compare view — current default while price history is dormant. */
              <div>
                <div className="faint">Live prices on DiscoverCars, our booking partner</div>
                <div className="big" style={{ fontSize: "1.6rem", marginTop: 4 }}>
                  Compare car rental at {a.city} Airport ({a.iata})
                </div>
                <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>
                  On DiscoverCars you see current prices across suppliers and car types at {a.name}, for
                  your exact dates, then book the one that fits. We add nothing on top and run no countdown tricks.
                </p>
                <a href={bookUrl} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 16 }}>
                  Compare live prices at {a.iata} on DiscoverCars &rarr;
                </a>
                <p className="faint" style={{ marginTop: 8, maxWidth: 560 }}>
                  You&apos;ll compare and book on DiscoverCars.com. We add no fee of our own, we
                  never see your card details, and we only earn a
                  commission if you book.
                </p>
                <AltPartners qs={`a=${a.slug}`} marginTop={16} />
              </div>
            )}
          </div>
        </div>
      </section>


      {/* Quantified fee table — real concession/CFC/tax numbers, with a worked
          example. Rows and the example omit anything not in the data. */}
      {feeTable && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>What a rental really costs at {a.city} ({a.iata})</h2></div>
            <div className="card">
              <dl className="info-list">
                <FeeRows rows={feeTable.rows} />
              </dl>
              {feeTable.example && (
                <p className="muted" style={{ marginTop: 16, marginBottom: 0 }}>{feeTable.example}</p>
              )}
            </div>
            {showOnOffAirport && (
              <p className="muted" style={{ marginTop: 14, maxWidth: 640 }}>
                On-airport pickups add a concession recovery fee{typeof feesData.cfcPerDay === "number" || typeof feesData.cfcPerContract === "number" ? " and a customer facility charge" : ""} on
                top of the base rate. An off-airport branch avoids {typeof feesData.cfcPerDay === "number" || typeof feesData.cfcPerContract === "number" ? "both" : "it"}, which is why a city pickup can come in lower for the same car.
              </p>
            )}
            <p className="muted" style={{ marginTop: 14 }}>
              <Link href={`/car-rental-fees/${a.slug}`}>Full {a.iata} fee breakdown</Link>, with a 7-day total and how{" "}
              {a.iata} ranks in the <Link href="/car-rental-fee-index">airport fee index</Link>.
            </p>
            <p className="faint" style={{ marginTop: 14 }}>
              Fees &amp; data last reviewed {SITE.feesReviewed}. Every figure names its source.
              &quot;About&quot; means a widely quoted amount we haven&apos;t yet checked against the airport&apos;s
              own schedule. Rates change, so check the total at pickup.
            </p>
          </div>
        </section>
      )}

      {/* Pickup + driving detail — the proprietary, airport-specific depth */}
      <section>
        <div className="wrap">
          <div className="section-head" id="pickup"><h2>{a.city} ({a.iata}) rental car center: where it is and how to get there</h2></div>
          <div className="card">
            <dl className="info-list">
            {pickup && (
              <div className="info-row">
                <dt className="k">{pickup.address ? "Address" : "Location"}</dt>
                <dd className="v">
                  {pickup.address || pickup.location}
                  {pickup.hours247
                    ? pickup.via === "rental car center"
                      ? ". The airport says the rental car center is open around the clock."
                      : `. The airport says the ${pickup.via} runs around the clock.`
                    : ""}
                  {pickup.note ? `${pickup.hours247 ? " " : ". "}${pickup.note}.` : ""}
                  <br />
                  <span className="faint">
                    Checked <time dateTime={(pickup.checked || PICKUP_CHECKED).iso}>{(pickup.checked || PICKUP_CHECKED).label}</time> on the{" "}
                    <a href={pickup.sourceUrl} rel="noopener">airport&apos;s official rental car page</a>.
                  </span>
                </dd>
              </div>
            )}
            <div className="info-row">
              <dt className="k">Rental center</dt>
              <dd className="v">{a.rentalCenter}</dd>
            </div>
            <div className="info-row">
              <dt className="k">Driving & tolls</dt>
              <dd className="v">{a.localDriving}</dd>
            </div>
            <div className="info-row">
              <dt className="k">Terminals</dt>
              <dd className="v">{a.terminals.join(", ")}</dd>
            </div>
            {delayStatsLink(a.slug) && (
              <div className="info-row">
                <dt className="k">Flight delays</dt>
                <dd className="v">
                  A late flight can mean a late pickup. Our sister site AmIOwed shows{" "}
                  <a href={delayStatsLink(a.slug)}>how often flights into {a.city} ({a.iata}) were delayed or cancelled</a>, and when you are owed compensation.
                </dd>
              </div>
            )}
            {esimLink(a) && (
              <div className="info-row">
                <dt className="k">Mobile data</dt>
                <dd className="v">
                  Navigating by phone uses data, and roaming in {a.country.startsWith("United") ? "the " : ""}{a.country} can get expensive. Our sister site GBScout compares{" "}
                  <a href={esimLink(a)}>travel eSIM prices for {a.country.startsWith("United") ? "the " : ""}{a.country}</a>.
                </dd>
              </div>
            )}
            </dl>
          </div>
        </div>
      </section>

      {/* Returning the car — targets "rental car return [airport]" intent */}
      {desks?.desks?.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>Where each rental desk is at {a.city} Airport ({a.iata})</h2></div>
            <div className="card" style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                <thead>
                  <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border)" }}>
                    <th scope="col" style={{ padding: "8px 10px" }}>Brand</th>
                    <th scope="col" style={{ padding: "8px 10px" }}>Desk and car park</th>
                  </tr>
                </thead>
                <tbody>
                  {desks.desks.map((x) => (
                    <tr key={x.brand} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                      <th scope="row" style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600 }}>{x.brand}</th>
                      <td style={{ padding: "8px 10px" }}>{x.where.length ? x.where.join("; ") : "Not listed"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="faint" style={{ marginTop: 12 }}>
              As listed on the airport&apos;s{" "}
              <a href={desks.sourceUrl} rel="noopener">official car hire page</a> on{" "}
              <time dateTime={DESKS_CHECKED.iso}>{DESKS_CHECKED.label}</time>. Your booking confirmation names the desk for your rental.
            </p>
          </div>
        </section>
      )}

      {depth && (depth.terminals?.length > 0 || depth.suppliers?.length > 0) && (
        <section>
          <div className="wrap">
            {depth.terminals?.length > 0 && (
              <>
                <div className="section-head">
                  <h2>{depth.terminals.length > 1 ? `Where to go from each ${a.iata} terminal` : `Where to go at ${a.iata}`}</h2>
                </div>
                <div className="card">
                  <dl className="info-list">
                    {depth.terminals.map((t) => (
                      <div className="info-row" key={t.terminal}>
                        <dt className="k">{t.terminal}</dt>
                        <dd className="v">
                          {t.where}.{" "}
                          <a href={t.url} rel="noopener" className="faint">Source</a>
                          {t.frequency && (
                            <>
                              <br />
                              <span className="faint">How often: {t.frequency}</span>
                            </>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </>
            )}
            {depth.suppliers?.length > 0 && (
              <>
                <div className="section-head" style={{ marginTop: depth.terminals?.length ? 28 : 0 }}>
                  <h2>Rental counter hours at {a.iata}</h2>
                </div>
                <div className="card" style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                    <thead>
                      <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border)" }}>
                        <th scope="col" style={{ padding: "8px 10px" }}>Brand</th>
                        <th scope="col" style={{ padding: "8px 10px" }}>Counter hours</th>
                        {ahColumn && <th scope="col" style={{ padding: "8px 10px" }}>After-hours return</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {depth.suppliers.map((x) => (
                        <tr key={x.brand} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                          <th scope="row" style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600 }}>
                            <a href={x.url} rel="noopener">{x.brand}</a>
                          </th>
                          <td style={{ padding: "8px 10px", whiteSpace: (x.hours || "").length <= 24 ? "nowrap" : "normal" }}>
                            {x.hours || "Not listed"}
                          </td>
                          {ahColumn && <td style={{ padding: "8px 10px" }}>{x.afterHoursReturn || "Not listed"}</td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {ahShared && (
                    <p className="muted" style={{ margin: "12px 10px 0" }}>
                      After-hours return, all brands above: {ahShared.replace(/\.$/, "")}.
                    </p>
                  )}
                </div>
              </>
            )}
            <p className="faint" style={{ marginTop: 12 }}>
              Taken from the airport&apos;s and each brand&apos;s own pages on{" "}
              <time dateTime={DEPTH_CHECKED.iso}>{DEPTH_CHECKED.label}</time>. Hours change on holidays and at short
              notice, so check your booking for a late arrival.
            </p>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Returning your rental car at {a.city} Airport ({a.iata})</h2></div>
          <div className="card">
            <dl className="info-list">
            <div className="info-row">
              <dt className="k">Where to go</dt>
              <dd className="v">
                Follow the rental car return signs on the approach roads. Most brands take the car back at the
                same rental center where you collected it, unless your booking names a different drop-off.
              </dd>
            </div>
            <div className="info-row">
              <dt className="k">Getting to your terminal</dt>
              <dd className="v">
                The shuttle or train that links the rental center and the terminals runs both ways, so use
                the route described above in reverse.
              </dd>
            </div>
            <div className="info-row">
              <dt className="k">Fuel</dt>
              <dd className="v">
                Check your fuel policy. Full-to-full is usually cheapest: refuel a short drive from the airport
                rather than right next to it, and keep the receipt, since a partial tank triggers the rental
                company&apos;s refuelling fee.
              </dd>
            </div>
            <div className="info-row">
              <dt className="k">Time to allow</dt>
              <dd className="v">
                Leave time for refuelling, the return inspection and the trip from the rental center to your
                terminal, and hand the car back well before check-in closes.
              </dd>
            </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Good to know — researched, airport-specific depth */}
      {goodToKnow.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>Good to know before you book at {a.iata}</h2></div>
            <div className="card">
              <dl className="info-list">
              {goodToKnow.map((r) => (
                <div className="info-row" key={r.k}>
                  <dt className="k">{r.k}</dt>
                  <dd className="v">{r.v}</dd>
                </div>
              ))}
              {details.furtherReading && (
                <div className="info-row">
                  <dt className="k">Further reading</dt>
                  <dd className="v">
                    <a href={details.furtherReading.href}>{details.furtherReading.label}</a>
                    {details.furtherReading.note ? `: ${details.furtherReading.note}` : ""}
                  </dd>
                </div>
              )}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* Driving from here — distances, times and seasonal weather */}
      {(drives.length > 0 || climate) && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>Driving from {a.city} ({a.iata})</h2></div>
            <div className="card">
              {climate && (
                <p className="muted" style={{ marginTop: 0 }}>
                  Expect daytime highs around {climate.hotHigh}&deg;C in {climate.hotMonth} and
                  around {climate.coldHigh}&deg;C in {climate.coldMonth}.
                  {climate.hotHigh >= 35 ? " Check the A/C blows cold before you leave the lot in summer." : ""}
                </p>
              )}
              <dl className="info-list">
              {drives.map((d) => (
                <div className="info-row" key={d.to}>
                  <dt className="k">{d.to}</dt>
                  <dd className="v">{formatDistance(d.km, a)}, about {driveTime(d.mins)} by car</dd>
                </div>
              ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {EXCESS_COVER_AIRPORTS.has(a.slug) && <ExcessCover go={`a=${a.slug}`} place={a.city} />}

      {/* Mid-page booking CTA, then FAQ */}
      <section>
        <div className="wrap">
          <BookCard
            slug={a.slug}
            iata={a.iata}
            p="mid"
            heading={`Ready to book at ${a.iata}?`}
            text={`Compare current prices across suppliers at ${a.name} for your exact dates, then pick the one that fits.`}
          />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Car rental at {a.city} ({a.iata}): common questions</h2></div>
          {faq.map((f) => (
            <details className="faq" key={f.q}>
              <summary>{f.q}</summary>
              <p className="muted" style={{ margin: 0 }}>
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <Link href={f.link.href}>{f.link.label}</Link>.
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* City-level view — internal link to the new city axis */}
      {cityIndexed && (
        <section>
          <div className="wrap">
            <Link href={`/car-rental-in/${cityPageSlug}`} className="card">
              <div className="faint">City guide</div>
              <div className="big" style={{ fontSize: "1.3rem", marginTop: 4 }}>Car rental in {a.city}</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                Compare suppliers, airport fees and pickup logistics for {a.city} at a glance, across every airport that serves the city.
              </p>
            </Link>
          </div>
        </section>
      )}

      {/* Nearby — internal linking */}
      {pillar && (
        <section>
          <div className="wrap">
            <Link href={`/rent-a-car/${pillar.slug}`} className="card">
              <div className="faint">Country guide</div>
              <div className="big" style={{ fontSize: "1.3rem", marginTop: 4 }}>Renting a car in {pillar.name}</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                Licence and IDP rules, insurance, tolls, local driving rules and the common mistakes, for the whole trip.
              </p>
            </Link>
          </div>
        </section>
      )}

      {sameCountry.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>More car rental in {a.country}</h2></div>
            <div className="grid cols-3">
              {sameCountry.map((n) => (
                <Link key={n.slug} href={`/car-rental/${n.slug}`} className="card airport-card">
                  <span className="iata">{n.iata}</span>
                  <span className="city">{n.city}</span>
                  <span className="country">{n.region}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {nearby.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>Nearby airports</h2></div>
            <div className="grid cols-3">
              {nearby.map((n) => (
                <Link key={n.slug} href={`/car-rental/${n.slug}`} className="card airport-card">
                  <span className="iata">{n.iata}</span>
                  <span className="city">{n.city}</span>
                  <span className="country">{formatDistance(n.km, a)} away</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <StickyCta href={`/go/dc?a=${a.slug}&p=sticky`} text={`${a.iata} car rental: compare prices for your dates`} button="Compare prices" />
    </main>
  );
}
