import Link from "next/link";
import AltPartners from "@/app/components/AltPartners";
import { notFound } from "next/navigation";
import { READY_AIRPORTS, formatDistance } from "@/lib/airports";
import { AIRPORT_DETAILS, AIRPORT_FEES } from "@/lib/airportDetails";
import { feeHeadline } from "@/lib/feeTable";
import { AIRPORT_DRIVES } from "@/lib/airportDrives";
import { pillarForAirport } from "@/lib/countries";
import { BUILT_CITIES, READY_CITIES, getCity, isCityReady, readyAirportsForCity } from "@/lib/cities";
import { getCityDetails } from "@/lib/cityDetails";
import { SITE } from "@/lib/site";

// The first ready airport for a city with a sourced fee we can state as a
// number (concession % and/or facility charge). VAT-only entries are skipped:
// VAT is already in the quoted rate, so it is not an airport add-on.
function cityFee(c, slug) {
  const ready = readyAirportsForCity(slug);
  for (const a of ready.length ? ready : c.airports) {
    const f = AIRPORT_FEES[a.slug];
    const h = feeHeadline(f);
    if (!h) continue;
    // Without a confirmed concession %, the facility charge is not the whole
    // airport add-on, so name it as what it is instead of "adds … in fees".
    const frag = h.partial ? `${a.iata} facility charge ${h.short}` : `${a.iata} adds ${h.short} in fees`;
    return { iata: a.iata, name: a.name, frag, long: h.long, partial: h.partial };
  }
  return null;
}

function driveTime(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

// Stable per-slug hash so each city gets a fixed-but-varied intro rather than
// every page opening with the same sentence. Deterministic across builds.
function slugHash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const TITLE_TEST = new Set(["denver", "edinburgh", "philadelphia", "sacramento", "fort-myers", "honolulu", "san-diego", "san-francisco"]);

export function generateStaticParams() {
  return BUILT_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }) {
  const { city: slug } = await params;
  const c = getCity(slug);
  if (!c) return {};
  // Lead with the head term "car rental in [city]" and, where we have a
  // sourced US airport fee, put that figure in the title: it is the one fact
  // in the SERP no OTA shows. No year in the title, because static pages would
  // keep a stale year until the next build. Keep it within ~60 chars.
  const fee = cityFee(c, slug);
  const options = fee
    ? [
        `Car rental in ${c.city}: ${fee.frag}`,
        `${c.city} car rental: ${fee.frag}`,
      ]
    : [];
  // Title test from 27 Dec 2026 (measure in GSC from ~20 Jan 2027): these
  // cities rank in the top 10 for "car rental [city]" with 0 clicks. Test the
  // exact head term plus booking intent against the fee-led titles elsewhere.
  if (TITLE_TEST.has(slug)) options.unshift(`Car rental ${c.city}: ${fee ? `${fee.iata} fees` : "airport fees"}, pickup & live rates`);
  options.push(`Car rental in ${c.city}: airport fees & pickup guide`, `Car rental in ${c.city}`);
  const title = options.find((t) => t.length <= 60) || options[options.length - 1];
  // Longest option that fits ~155 chars, so Google shows it whole.
  const adds = fee ? `${fee.iata} adds ${fee.long}${fee.partial ? " plus other airport fees" : ""}.` : null;
  const descs = fee
    ? [
        `Car rental in ${c.city}: ${adds} Where to pick up, how the drives look and rates for your dates.`,
        `Car rental in ${c.city}: ${adds} Where to pick up and rates for your dates.`,
        `${c.city} car rental: ${adds} Pickup and rates.`,
      ]
    : [
        `Car rental in ${c.city}, served by ${servedByText(c, slug)}: airport fees, where to pick up and drive times, with rates for your dates.`,
        `Car rental in ${c.city}: airport fees, where to pick up and drive times, with live rates for your dates.`,
      ];
  const description = descs.find((d) => d.length <= 155) || descs[descs.length - 1];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/car-rental-in/${c.slug}` },
    openGraph: { title: `${title} | ${SITE.name}`, type: "article" },
    // Held out of the index until the city has at least one indexable airport.
    ...(isCityReady(slug) ? {} : { robots: { index: false, follow: true } }),
  };
}

// Human-readable "served by …" phrase, from the real airports only.
function servedByText(c, slug) {
  const ready = readyAirportsForCity(slug);
  const list = (ready.length ? ready : c.airports).map((a) => `${a.name} (${a.iata})`);
  if (list.length === 1) return list[0];
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

export default async function CityPage({ params }) {
  const { city: slug } = await params;
  const c = getCity(slug);
  if (!c) notFound();

  // Prefer indexable airports for all public display; fall back to the full
  // built set so a queued-only city still renders (it stays noindex).
  const ready = readyAirportsForCity(slug);
  const airports = ready.length ? ready : c.airports;
  const cityDetails = getCityDetails(slug);
  const downtownPickups = cityDetails?.downtownPickups || [];
  const multi = airports.length > 1;
  const primary = airports[0];
  const bookUrl = `/go/dc?a=${primary.slug}`;
  const bookUrlBottom = `/go/dc?a=${primary.slug}&p=bottom`;
  const pillar = pillarForAirport(primary.slug);

  // Other indexable cities in the same country — internal linking across the
  // new city axis.
  const sameCountryCities = READY_CITIES.filter(
    (x) => x.country === c.country && x.slug !== c.slug
  ).slice(0, 8);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
          { "@type": "ListItem", position: 2, name: "Car rental", item: `${SITE.domain}/car-rental` },
          { "@type": "ListItem", position: 3, name: `Car rental in ${c.city}`, item: `${SITE.domain}/car-rental-in/${c.slug}` },
        ],
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> › <Link href="/car-rental">Car rental</Link> › <span aria-current="page">Car rental in {c.city}</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <div className="wrap">
          <h1>Car rental in {c.city}</h1>
          <p className="lead">
            {multi
              ? [
                  `${c.city} is served by ${airports.length} airports: ${servedByText(c, slug)}. Compare suppliers for your dates on DiscoverCars, then pick the airport that fits your trip.`,
                  `${airports.length} airports serve ${c.city}: ${servedByText(c, slug)}. Rates and pickup logistics differ between them, so read the pickup detail here and compare rates for your dates before you choose.`,
                ][slugHash(c.slug) % 2]
              : [
                  `Compare car rental in ${c.city} across suppliers and car types for your exact dates on DiscoverCars. Most visitors collect at ${primary.name} (${primary.iata}). Here is how that pickup works and what it really costs.`,
                  `In ${c.city}, nearly everyone picks the car up at ${primary.name} (${primary.iata}). Read the pickup and fee detail here, then compare supplier rates for your dates on DiscoverCars before you commit.`,
                  `Car rental in ${c.city} runs through ${primary.name} (${primary.iata}) for most visitors. Here are the logistics a booking page skips, plus a link to live supplier rates for your dates.`,
                ][slugHash(c.slug) % 3]}
          </p>
          {SITE.author.name && (
            <p className="faint" style={{ marginTop: 10 }}>
              Researched by <a href="/about#editorial">{SITE.author.name}</a>, from airport documents, the Tax Foundation&apos;s rental car study and
              published fee summaries; each figure names its source. Fees &amp; data last reviewed {SITE.feesReviewed}.
            </p>
          )}
        </div>
      </section>

      {/* Compare CTA — resolves through the primary airport's DiscoverCars location */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="card">
            <div className="faint">Live prices on DiscoverCars, our booking partner</div>
            <div className="big" style={{ fontSize: "1.6rem", marginTop: 4 }}>
              Compare car rental in {c.city}
            </div>
            <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>
              On DiscoverCars you see current prices across suppliers and car types for your exact dates, then book the one
              that fits. We add nothing on top and run no countdown tricks.
            </p>
            <a href={bookUrl} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 16 }}>
              Compare live prices in {c.city} on DiscoverCars &rarr;
            </a>
            <p className="faint" style={{ marginTop: 8, maxWidth: 560 }}>
              You&apos;ll compare and book on DiscoverCars.com. We add no fee of our own, we
                  never see
              your card details, and we only earn a commission if you book.
            </p>
          </div>
        </div>
      </section>

      {/* Where you pick up — real rental-center logistics per serving airport */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Where you&apos;ll pick up a rental car in {c.city}</h2>
          </div>
          {airports.map((a) => (
            <div className="card" key={a.slug} style={{ marginBottom: 14 }}>
              {multi && (
                <div className="big" style={{ fontSize: "1.2rem", marginBottom: 8 }}>
                  {a.name} ({a.iata})
                </div>
              )}
              <dl className="info-list">
              <div className="info-row">
                <dt className="k">Rental center</dt>
                <dd className="v">{a.rentalCenter}</dd>
              </div>
              <div className="info-row">
                <dt className="k">Driving &amp; tolls</dt>
                <dd className="v">{a.localDriving}</dd>
              </div>
              <div className="info-row">
                <dt className="k">Terminals</dt>
                <dd className="v">{a.terminals.join(", ")}</dd>
              </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Downtown pickups — real in-city supplier branches (sourced), an
          alternative to the airport rental centers for travellers already in town */}
      {downtownPickups.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head">
              <h2>Pick up in {c.city} city centre instead of the airport</h2>
            </div>
            <p className="muted" style={{ marginTop: 0, maxWidth: 640 }}>
              If you are already in the city, these are real downtown rental branches you can collect from
              instead of heading to an airport rental center. Addresses are the suppliers&apos; own.
            </p>
            <div className="card">
              <dl className="info-list">
              {downtownPickups.map((p) => (
                <div className="info-row" key={`${p.supplier}-${p.address}`}>
                  <dt className="k">{p.supplier} &middot; {p.area}</dt>
                  <dd className="v">{p.address}</dd>
                </div>
              ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* Fees & seasonality — researched, airport-specific depth (verbatim data) */}
      {airports.some((a) => AIRPORT_DETAILS[a.slug]) && (
        <section>
          <div className="wrap">
            <div className="section-head">
              <h2>What car rental really costs in {c.city}</h2>
            </div>
            {airports.map((a) => {
              const d = AIRPORT_DETAILS[a.slug];
              if (!d) return null;
              const rows = [
                { k: "Suppliers on site", v: d.suppliers },
                { k: "Fees that inflate the rate", v: d.airportFee },
                { k: "Tolls & E-ZPass", v: d.tolls },
                { k: "When prices peak", v: d.peakSeason },
                { k: "Money-saving tip", v: d.moneyTip },
              ].filter((r) => r.v);
              if (!rows.length) return null;
              return (
                <div className="card" key={a.slug} style={{ marginBottom: 14 }}>
                  {multi && (
                    <div className="big" style={{ fontSize: "1.2rem", marginBottom: 8 }}>
                      {a.name} ({a.iata})
                    </div>
                  )}
                  <dl className="info-list">
                  {rows.map((r) => (
                    <div className="info-row" key={r.k}>
                      <dt className="k">{r.k}</dt>
                      <dd className="v">{r.v}</dd>
                    </div>
                  ))}
                  </dl>
                  {AIRPORT_FEES[a.slug] && READY_AIRPORTS.some((b) => b.slug === a.slug) && (
                    <p className="muted" style={{ marginTop: 12, marginBottom: 0 }}>
                      <Link href={`/car-rental-fees/${a.slug}`}>{a.iata} fee breakdown</Link>: every airport fee with its source.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Driving from the city — distances, times and seasonal climate */}
      {airports.some((a) => AIRPORT_DRIVES[a.slug]?.drives?.length || AIRPORT_DRIVES[a.slug]?.climate) && (
        <section>
          <div className="wrap">
            <div className="section-head">
              <h2>Driving from {c.city}</h2>
            </div>
            {airports.map((a) => {
              const dr = AIRPORT_DRIVES[a.slug];
              const climate = dr?.climate;
              const drives = dr?.drives || [];
              if (!climate && !drives.length) return null;
              return (
                <div className="card" key={a.slug} style={{ marginBottom: 14 }}>
                  {multi && (
                    <div className="big" style={{ fontSize: "1.2rem", marginBottom: 8 }}>
                      From {a.name} ({a.iata})
                    </div>
                  )}
                  {climate && (
                    <p className="muted" style={{ marginTop: 0 }}>
                      Expect daytime highs around {climate.hotHigh}&deg;C in {climate.hotMonth} and
                      around {climate.coldHigh}&deg;C in {climate.coldMonth}.
                      {climate.hotHigh >= 35 ? " Check the A/C blows cold before you leave the lot in summer." : ""}
                    </p>
                  )}
                  <dl className="info-list">
                  {drives.map((dv) => (
                    <div className="info-row" key={dv.to}>
                      <dt className="k">{dv.to}</dt>
                      <dd className="v">{formatDistance(dv.km, a)}, about {driveTime(dv.mins)} by car</dd>
                    </div>
                  ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Compare the city's airports in detail — links to the airport pages */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Compare {c.city}&apos;s airport{multi ? "s" : ""} in detail</h2>
          </div>
          <div className="grid cols-3">
            {airports.map((a) => (
              <Link key={a.slug} href={`/car-rental/${a.slug}`} className="card airport-card">
                <span className="iata">{a.iata}</span>
                <span className="city">{a.city}</span>
                <span className="country">{a.region}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Country guide — internal linking to the pillar */}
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

      {/* Bottom CTA */}
      <section>
        <div className="wrap">
          <div className="card">
            <div className="big" style={{ fontSize: "1.3rem" }}>Ready to book in {c.city}?</div>
            <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>
              Compare current prices across suppliers for your exact dates on DiscoverCars.
            </p>
            <a href={bookUrlBottom} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 12 }}>
              Compare live prices in {c.city} on DiscoverCars &rarr;
            </a>
            <p className="faint" style={{ marginTop: 8 }}>
              Free for you. We add no fee of our own. We only earn a commission if you book.
            </p>
            <AltPartners qs={`a=${primary.slug}&p=bottom`} marginTop={12} />
          </div>
        </div>
      </section>

      {/* More cities in the same country — cross-link the new city axis */}
      {sameCountryCities.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>More car rental in {c.country}</h2></div>
            <div className="grid cols-3">
              {sameCountryCities.map((x) => (
                <Link key={x.slug} href={`/car-rental-in/${x.slug}`} className="card airport-card">
                  <span className="city">{x.city}</span>
                  <span className="country">{x.region}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
