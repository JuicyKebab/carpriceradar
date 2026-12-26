import Link from "next/link";
import BookCard from "@/app/components/BookCard";
import { notFound } from "next/navigation";
import { BUILT_AIRPORTS, getAirport, currencySymbol } from "@/lib/airports";
import { AIRPORT_DETAILS, AIRPORT_FEES } from "@/lib/airportDetails";
import { buildFeeTable, feeHeadline } from "@/lib/feeTable";
import { SITE } from "@/lib/site";

// One page per airport that HAS a structured fee entry. Airports without one are
// never generated (no empty pages). Non-ready airports are still built, but held
// out of the index via robots below and out of the sitemap.
const FEE_AIRPORTS = BUILT_AIRPORTS.filter((a) => AIRPORT_FEES[a.slug]);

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
    : `What you'll really pay to rent a car at ${a.name} (${a.iata}).`;
  return {
    title: { absolute: title },
    description: `${lead} Every fee and tax, with a worked example. Reviewed ${SITE.feesReviewed}.`,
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
  const feeTable = buildFeeTable(fees, sym);
  const details = AIRPORT_DETAILS[a.slug];
  // On/off-airport framing only applies to the US-style model (a concession fee
  // and/or a per-day CFC an off-airport branch avoids). Omit for VAT-only EU.
  const showOnOffAirport =
    typeof fees.vatPct !== "number" &&
    (typeof fees.concessionPct === "number" || typeof fees.cfcPerDay === "number" || typeof fees.cfcPerContract === "number");

  const title = `${a.city} Airport (${a.iata}) car rental fees (2026): what you'll really pay`;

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
            on-airport fees that get added, straight from the published schedules, with a worked example so you can see
            what they add up to.
          </p>
          {SITE.author.name && (
            <p className="faint" style={{ marginTop: 10 }}>
              Compiled by {SITE.author.name}, {SITE.author.role}, from the airport authority&apos;s and the rental
              suppliers&apos; own published fee schedules. Fees &amp; data last reviewed {SITE.feesReviewed}.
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
                {feeTable.rows.map((r) => (
                  <div className="info-row" key={r.k}>
                    <dt className="k">{r.k}</dt>
                    <dd className="v">{r.v}</dd>
                  </div>
                ))}
              </dl>
              {feeTable.example && (
                <p className="muted" style={{ marginTop: 16, marginBottom: 0 }}>{feeTable.example}</p>
              )}
            </div>
            {showOnOffAirport && (
              <p className="muted" style={{ marginTop: 14, maxWidth: 640 }}>
                On-airport pickups add a concession recovery fee{typeof fees.cfcPerDay === "number" || typeof fees.cfcPerContract === "number" ? " and a customer facility charge" : ""} on
                top of the base rate. An off-airport branch avoids {typeof fees.cfcPerDay === "number" || typeof fees.cfcPerContract === "number" ? "both" : "it"}, which is why a city pickup can come in lower for the same car.
              </p>
            )}
            <p className="faint" style={{ marginTop: 14 }}>
              Fees &amp; data last reviewed {SITE.feesReviewed}. Figures are transcribed from the airport
              authority&apos;s and the rental suppliers&apos; own published schedules; confirm the exact amount at
              pickup, as rates change.
            </p>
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
