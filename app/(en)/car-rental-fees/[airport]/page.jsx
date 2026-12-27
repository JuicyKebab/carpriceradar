import Link from "next/link";
import BookCard from "@/app/components/BookCard";
import FeeRows from "@/app/components/FeeRows";
import { notFound } from "next/navigation";
import { BUILT_AIRPORTS, READY_AIRPORTS, getAirport, currencySymbol } from "@/lib/airports";
import { AIRPORT_DETAILS, AIRPORT_FEES } from "@/lib/airportDetails";
import { buildFeeTable, feeHeadline, perDayFeeBite, tripFee } from "@/lib/feeTable";
import { RENTAL_PICKUP } from "@/lib/rentalPickup";
import { SITE } from "@/lib/site";

// One page per airport that HAS a structured fee entry. Airports without one are
// never generated (no empty pages). Non-ready airports are still built, but held
// out of the index via robots below and out of the sitemap.
const FEE_AIRPORTS = BUILT_AIRPORTS.filter((a) => AIRPORT_FEES[a.slug]);

const ordinal = (n) => {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n === 1 ? "The" : n + (s[(v - 20) % 10] || s[v] || s[0]);
};

// Same ranking as the fee index: ready airports by daily fee on a $50/day base.
const BASE = 50;
const RANKED = READY_AIRPORTS.map((a) => ({ slug: a.slug, bite: perDayFeeBite(AIRPORT_FEES[a.slug], BASE) }))
  .filter((r) => r.bite != null)
  .sort((x, y) => y.bite - x.bite);

export function generateStaticParams() {
  return FEE_AIRPORTS.map((a) => ({ airport: a.slug }));
}

export async function generateMetadata({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  if (!a || !AIRPORT_FEES[a.slug]) return {};
  // Put the sourced fee figure in the title (the fact searchers want and OTAs
  // do not show), within ~60 chars so Google only trims the brand suffix. No
  // year: static pages would keep a stale year until the next build.
  const h = feeHeadline(AIRPORT_FEES[a.slug]);
  const fig = h ? (h.partial ? `${h.short} facility charge` : h.short) : null;
  const options = fig
    ? [
        `${a.city} Airport (${a.iata}) car rental fees: ${fig}`,
        `${a.city} (${a.iata}) car rental fees: ${fig}`,
        `${a.iata} car rental fees: ${fig}`,
      ]
    : [];
  options.push(`${a.city} Airport (${a.iata}) car rental fees`, `${a.city} (${a.iata}) car rental fees`);
  const title = options.find((t) => t.length <= 60) || options[options.length - 1];
  const lead = h
    ? `Renting at ${a.name} (${a.iata}) adds ${h.long}${h.partial ? ", plus any other airport fees," : ""} on top of the base rate.`
    : `What you'll really pay to rent a car at ${a.name} (${a.iata}): VAT and airport surcharges explained.`;
  const shortLead = h ? `Renting at ${a.iata} adds ${h.long}${h.partial ? " plus other fees" : ""}.` : lead;
  const descs = !h ? [lead] : [
    `${lead} Every fee with its source and a worked example.`,
    `${shortLead} Every fee with its source and a worked example.`,
    `${shortLead} Every fee with its source.`,
  ];
  return {
    title: { absolute: title },
    description: descs.find((d) => d.length <= 150) || descs[descs.length - 1],
    alternates: { canonical: `/car-rental-fees/${a.slug}` },
    openGraph: { title: `${title} | ${SITE.name}`, type: "article" },
    ...(a.status === "ready" ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function AirportFeePage({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  if (!a) notFound();
  const fees = AIRPORT_FEES[a.slug];
  if (!fees) notFound();

  const sym = currencySymbol(a.currency);
  const feeTable = buildFeeTable(fees, sym, a.slug);
  const details = AIRPORT_DETAILS[a.slug];
  // On/off-airport framing only applies to the US-style model (a concession fee
  // and/or a per-day CFC an off-airport branch avoids). Omit for VAT-only EU.
  const showOnOffAirport =
    typeof fees.vatPct !== "number" &&
    (typeof fees.concessionPct === "number" || typeof fees.cfcPerDay === "number" || typeof fees.cfcPerContract === "number");

  const title = `${a.city} Airport (${a.iata}) car rental fees: what you'll really pay`;
  const week = typeof fees.vatPct === "number" ? null : tripFee(fees, BASE, 7);
  const atLeast = typeof fees.concessionPct !== "number";
  const rank = RANKED.findIndex((r) => r.slug === a.slug) + 1;
  const pickup = RENTAL_PICKUP[a.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
          { "@type": "ListItem", position: 2, name: "Airport fees", item: `${SITE.domain}/car-rental-fees` },
          { "@type": "ListItem", position: 3, name: `${a.city} (${a.iata})`, item: `${SITE.domain}/car-rental-fees/${a.slug}` },
        ],
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> › <Link href="/car-rental-fees">Airport fees</Link> ›{" "}
          <span aria-current="page">{a.city} ({a.iata})</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 20 }}>
        <div className="wrap">
          <h1>{title}</h1>
          <p className="lead">
            The rate you&apos;re quoted for a car at {a.name} ({a.iata}) is not the rate you pay. Here are the
            on-airport fees that get added, each with its source, and a worked example so you can see
            what they add up to.
          </p>
          {SITE.author.name && (
            <p className="faint" style={{ marginTop: 10 }}>
              Compiled by <a href="/about#editorial">{SITE.author.name}</a>, from airport documents, the Tax Foundation&apos;s rental car study and
              published fee summaries; each figure names its source. Fees &amp; data last reviewed {SITE.feesReviewed}.
            </p>
          )}
        </div>
      </section>

      {/* The fee breakdown — same component/markup as the airport page */}
      {feeTable && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head"><h2>The fee breakdown at {a.city} ({a.iata})</h2></div>
            <div className="card">
              <dl className="info-list">
                <FeeRows rows={feeTable.rows} />
              </dl>
              {feeTable.example && (
                <p className="muted" style={{ marginTop: 16, marginBottom: 0 }}>{feeTable.example}</p>
              )}
            </div>
            {week != null && (
              <div className="card" style={{ marginTop: 14 }}>
                <dl className="info-list">
                  <div className="info-row">
                    <dt className="k">7-day rental</dt>
                    <dd className="v">
                      Rent for a week at {sym}{BASE} a day and the airport fees add {atLeast ? "at least " : ""}
                      {sym}{week.toFixed(2)}, before tax.
                    </dd>
                  </div>
                  {rank > 0 && (
                    <div className="info-row">
                      <dt className="k">How {a.iata} ranks</dt>
                      <dd className="v">
                        {ordinal(rank)} highest daily airport fee of the {RANKED.length} airports in our{" "}
                        <Link href="/car-rental-fee-index">car rental fee index</Link>.
                      </dd>
                    </div>
                  )}
                  {showOnOffAirport && (
                    <div className="info-row">
                      <dt className="k">Off-airport pickup</dt>
                      <dd className="v">
                        Rent from a branch in town and you skip these fees, up to {sym}{week.toFixed(2)} on
                        the same week. Some off-airport branches add a smaller fee of their own, and you still have
                        to get there.
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
            {showOnOffAirport && week == null && (
              <p className="muted" style={{ marginTop: 14, maxWidth: 640 }}>
                On-airport pickups add a concession recovery fee{typeof fees.cfcPerDay === "number" || typeof fees.cfcPerContract === "number" ? " and a customer facility charge" : ""} on
                top of the base rate. An off-airport branch avoids {typeof fees.cfcPerDay === "number" || typeof fees.cfcPerContract === "number" ? "both" : "it"}, which is why a city pickup can come in lower for the same car.
              </p>
            )}
            <p className="faint" style={{ marginTop: 14 }}>
              Fees &amp; data last reviewed {SITE.feesReviewed}. Every figure names its source.
              &quot;About&quot; means a widely quoted amount we haven&apos;t yet checked against the airport&apos;s
              own schedule. Rates change, so check the total at pickup.
            </p>
          </div>
        </section>
      )}

      {pickup && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="card">
              <div className="faint">Where you pick up at {a.iata}</div>
              <p style={{ margin: "6px 0 0" }}>
                {pickup.address || pickup.location}.{" "}
                <Link href={`/car-rental/${a.slug}#pickup`}>How to get to the rental car center</Link>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Booking CTA right after the fee breakdown, where the intent peaks */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <BookCard
            slug={a.slug}
            iata={a.iata}
            p="fees"
            heading={`See the all-in price at ${a.iata}`}
            text={`These fees are added to the rate you are quoted. Compare current prices across suppliers at ${a.name} for your exact dates and check what the total comes to.`}
          />
        </div>
      </section>

      {/* The source-backed fee prose, where we have it */}
      {details?.airportFee && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>Where the {a.iata} fees come from</h2></div>
            <div className="card">
              <p className="muted" style={{ margin: 0 }}>{details.airportFee}</p>
            </div>
          </div>
        </section>
      )}

      {/* Internal links: main airport page + fee index */}
      <section>
        <div className="wrap">
          <div className="grid cols-3">
            <Link href={`/car-rental/${a.slug}`} className="card">
              <div className="faint">Full airport guide</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>{a.city} ({a.iata}) car rental</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                Read the rental-center, return and toll detail, then compare live supplier rates on DiscoverCars.
              </p>
            </Link>
            <Link href="/car-rental-fee-index" className="card">
              <div className="faint">Data story</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Airport fee index</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                See how {a.city}&apos;s fees rank against every other airport we cover.
              </p>
            </Link>
            <Link href="/car-rental-fees" className="card">
              <div className="faint">All airports</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Airport rental fees</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                The side-by-side fee table across every airport, with peak season and climate.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
