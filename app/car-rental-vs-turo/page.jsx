import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Car rental vs Turo: how the fees really differ",
  description:
    "Traditional on-airport car rental and Turo (peer-to-peer) charge for the airport in completely different ways. A neutral breakdown of the two fee structures, with sourced examples. Reviewed " +
    SITE.feesReviewed +
    ".",
  alternates: { canonical: "/car-rental-vs-turo" },
  openGraph: { title: `Car rental vs Turo: how the fees really differ | ${SITE.name}`, type: "article" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: "Airport fees", item: `${SITE.domain}/car-rental-fees` },
        { "@type": "ListItem", position: 3, name: "Car rental vs Turo", item: `${SITE.domain}/car-rental-vs-turo` },
      ],
    },
    {
      "@type": "Article",
      headline: "Car rental vs Turo: how the fees really differ",
      description:
        "A neutral comparison of the fee structure behind traditional on-airport car rental and Turo peer-to-peer car sharing.",
      author: { "@type": "Person", name: SITE.author.name },
      publisher: { "@id": `${SITE.domain}/#org` },
      mainEntityOfPage: `${SITE.domain}/car-rental-vs-turo`,
    },
  ],
};

export default function CarRentalVsTuro() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> › <Link href="/car-rental-fees">Airport fees</Link> ›{" "}
          <span aria-current="page">Car rental vs Turo</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Explainer</p>
          <h1>Car rental vs Turo: how the fees really differ</h1>
          <p className="lead">
            Turo (peer-to-peer car sharing) and a traditional on-airport rental counter both get you a car at the
            airport, but they charge for it in two completely different ways. Neither is automatically cheaper or
            &ldquo;better&rdquo; &mdash; the fee <em>shape</em> is just different, and that is what catches people out.
            Here is what each model adds on top of the base rate, with the figures each company publishes.
          </p>
          {SITE.author.name && (
            <p className="faint" style={{ marginTop: 10 }}>
              Written by {SITE.author.name}, {SITE.author.role}, from the airport authorities&apos;, rental
              suppliers&apos; and Turo&apos;s own published fee pages. Last reviewed {SITE.feesReviewed}. Figures are
              examples the companies publish and change over time &mdash; confirm the amount at checkout.
            </p>
          )}
        </div>
      </section>

      {/* The two models at a glance */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><h2>Two models, two fee structures</h2></div>
          <div className="grid cols-2">
            <div className="card">
              <div className="faint">Traditional on-airport rental</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Hertz, Avis, Enterprise, Sixt&hellip;</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                You rent from a brand operating a concession at the airport. The airport is paid through the price you
                pay, as a <strong>percentage-based concession recovery fee</strong> plus a <strong>customer facility
                charge per day</strong>, before state and local tax. These stack on every on-airport contract.
              </p>
            </div>
            <div className="card">
              <div className="faint">Turo (peer-to-peer)</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Private hosts, car-sharing marketplace</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                You book a specific car from a private host. The airport is paid through a <strong>delivery fee</strong>
                {" "}(capped per airport), an <strong>airport fee the host remits to the airport</strong>, and
                sometimes <strong>parking the guest pays</strong> &mdash; a per-trip, per-airport stack rather than a
                daily percentage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Traditional stack */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>The traditional on-airport fee stack</h2></div>
          <div className="card">
            <p className="muted" style={{ marginTop: 0 }}>
              At a staffed airport counter, two surcharges sit on top of the quoted base rate before any tax:
            </p>
            <ul className="muted" style={{ marginTop: 0 }}>
              <li>
                <strong>Airport concession recovery fee</strong> &mdash; a percentage of the base rate that the brand
                passes through to recover what it pays the airport for the concession. At the US airports we document
                this is commonly around <strong>10&ndash;11.11%</strong> (a figure we transcribe per airport, never an
                average).
              </li>
              <li>
                <strong>Customer facility charge (CFC)</strong> &mdash; a flat charge, usually <strong>per rental
                day</strong> (and occasionally once per contract), that funds the airport&apos;s rental-car building.
              </li>
            </ul>
            <p className="muted" style={{ marginBottom: 0 }}>
              Because both are tied to renting on-airport, an off-airport city branch avoids them &mdash; which is
              exactly why a city pickup can come in lower for the same car. We rank the real per-day bite across every
              airport we cover in the{" "}
              <Link href="/car-rental-fee-index">airport car rental fee index</Link>, and show each airport&apos;s
              published numbers on the <Link href="/car-rental-fees">airport rental fees</Link> page.
            </p>
          </div>
        </div>
      </section>

      {/* Turo stack */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>The Turo (peer-to-peer) fee stack</h2></div>
          <div className="card">
            <p className="muted" style={{ marginTop: 0 }}>
              Turo does not run a counter at the airport. Instead a host either meets you or leaves the car in a
              permitted lot, and the airport is paid through a different set of line items that Turo publishes on its
              own help and blog pages:
            </p>
            <ul className="muted" style={{ marginTop: 0 }}>
              <li>
                <strong>Delivery fee, capped per airport.</strong> The host sets the delivery fee up to a maximum that
                is unique to each airport. Turo has published that it was lowering this maximum &mdash; for example,
                across the top 20 US airports &mdash; <strong>from $120</strong>, and that at Las Vegas (LAS) the
                maximum delivery fee was being set to <strong>$60</strong> &ldquo;where demand is the highest.&rdquo;
                The host keeps <strong>90%</strong> of the delivery fee they charge.{" "}
                <span className="faint">(Source: Turo blog, below. Example figures, not caps for every airport.)</span>
              </li>
              <li>
                <strong>Airport fee the host remits to the airport.</strong> In Turo&apos;s own words for LAX, the
                airport &ldquo;requires Turo to remit to the airport a fee that allows your host to deliver a vehicle
                there,&rdquo; Turo &ldquo;doesn&apos;t set this fee, mark it up, or retain any portion of it,&rdquo; and
                &ldquo;guests usually pay the airport fee, which the airport sets and doesn&apos;t include parking.&rdquo;
                This is the peer-to-peer echo of the traditional concession fee &mdash; a pass-through to the airport,
                but structured per trip rather than as a percentage of the rate.
              </li>
              <li>
                <strong>Parking the guest may pay.</strong> Where an airport charges for parking, the guest can be
                responsible for it. Turo requires the cost to be disclosed at booking and prohibits hosts from billing
                guests for parking after the trip or through a third-party link. At LAX, Turo lists permitted lots such
                as LAX Budget Parking, Airport Gate Parking and Sunrise Parking Lot &mdash; the exact amount is the
                lot&apos;s own published tariff, not a figure Turo sets.
              </li>
            </ul>
            <p className="faint" style={{ marginBottom: 0 }}>
              We deliberately do not attach a single per-airport delivery cap to each of our airports: Turo&apos;s
              caps are set in each host&apos;s listing settings and change, so we describe the structure and cite
              Turo&apos;s published examples rather than invent a number.
            </p>
          </div>
        </div>
      </section>

      {/* Side-by-side comparison */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>Side by side</h2></div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 640 }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "2px solid var(--border)" }}>
                  <th style={th}>What the airport costs you</th>
                  <th style={th}>Traditional on-airport rental</th>
                  <th style={th}>Turo (peer-to-peer)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={rowStyle}>
                  <td style={td}>How the airport is paid</td>
                  <td style={td}>Concession recovery fee as a % of the base rate (commonly ~10&ndash;11.11% at the US airports we cover)</td>
                  <td style={td}>An airport fee the host remits to the airport; Turo doesn&apos;t set it, mark it up, or keep any of it</td>
                </tr>
                <tr style={rowStyle}>
                  <td style={td}>Facility / access charge</td>
                  <td style={td}>Customer facility charge, usually per rental day</td>
                  <td style={td}>Delivery fee, capped per airport (host keeps 90%)</td>
                </tr>
                <tr style={rowStyle}>
                  <td style={td}>Parking</td>
                  <td style={td}>Built into the rental-center operation; not a separate guest line</td>
                  <td style={td}>Guest may pay the lot&apos;s own tariff, disclosed at booking</td>
                </tr>
                <tr style={rowStyle}>
                  <td style={td}>Shape of the charge</td>
                  <td style={td}>Mostly daily &amp; percentage-based &mdash; scales with trip length and rate</td>
                  <td style={td}>Mostly per-trip &amp; per-airport &mdash; a flatter add-on regardless of length</td>
                </tr>
                <tr style={rowStyle}>
                  <td style={td}>Avoid it by&hellip;</td>
                  <td style={td}>Picking up at an off-airport city branch</td>
                  <td style={td}>Choosing a host handoff off-airport instead of airport delivery</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="faint" style={{ marginTop: 14, maxWidth: 680 }}>
            The practical takeaway: because the traditional stack is largely daily and percentage-based, it grows with
            a longer trip and a pricier car; because the Turo stack is largely per-trip and capped per airport, it is
            a flatter add-on. On a short, cheap rental the daily stack can win; on a long or premium one the per-trip
            stack often does. Always compare the all-in total at checkout, not the headline rate.
          </p>
        </div>
      </section>

      {/* Sources */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>Sources</h2></div>
          <div className="card">
            <ul className="muted" style={{ marginTop: 0, marginBottom: 0 }}>
              <li>
                Turo, &ldquo;Upcoming changes to airport delivery fees&rdquo; (Field Notes blog) &mdash; per-airport
                maximum delivery fee, the move from a $120 maximum, the $60 LAS example, and the 90% host share.{" "}
                <a href="https://turo.com/blog/news/upcoming-changes-to-airport-delivery-fees/" target="_blank" rel="noopener">
                  turo.com/blog/news/upcoming-changes-to-airport-delivery-fees
                </a>
              </li>
              <li>
                Turo Help Center, &ldquo;Los Angeles International Airport (LAX) | Guests&rdquo; &mdash; the airport fee
                Turo remits (and does not mark up), guest responsibility for parking, and the permitted LAX lots.{" "}
                <a href="https://help.turo.com/en_us/los-angeles-international-lax-guests-Bk4OmMgj3" target="_blank" rel="noopener">
                  help.turo.com &ndash; LAX (guests)
                </a>
              </li>
              <li>
                CarPriceRadar&apos;s own per-airport fee research for the traditional stack:{" "}
                <Link href="/car-rental-fees">airport fees compared</Link> and the{" "}
                <Link href="/car-rental-fee-index">fee index</Link>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section>
        <div className="wrap">
          <div className="grid cols-3">
            <Link href="/car-rental-fees" className="card">
              <div className="faint">Data</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Airport fees compared</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                The traditional concession fee and facility charge at every airport we cover.
              </p>
            </Link>
            <Link href="/car-rental-fee-index" className="card">
              <div className="faint">Data story</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Airport fee index</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                The airports ranked by the real per-day fee bite on the traditional model.
              </p>
            </Link>
            <Link href="/car-rental-under-25" className="card">
              <div className="faint">Explainer</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Under-25 car rental fees</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                Young-driver surcharges, who waives them, and the age thresholds.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

const th = { padding: "10px 12px", fontWeight: 600 };
const td = { padding: "10px 12px", verticalAlign: "top" };
const rowStyle = { borderBottom: "1px solid var(--border)", verticalAlign: "top" };
