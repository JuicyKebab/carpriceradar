import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Car rental under 25: young-driver fees explained",
  description:
    "What drivers under 25 actually pay to rent a car: the young-driver surcharge, who waives it, and the age thresholds (25, sometimes 21), with cited typical ranges. Reviewed " +
    SITE.feesReviewed +
    ".",
  alternates: { canonical: "/car-rental-under-25" },
  openGraph: { title: `Car rental under 25: young-driver fees explained | ${SITE.name}`, type: "article" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: "Airport fees", item: `${SITE.domain}/car-rental-fees` },
        { "@type": "ListItem", position: 3, name: "Under-25 car rental fees", item: `${SITE.domain}/car-rental-under-25` },
      ],
    },
    {
      "@type": "Article",
      headline: "Car rental under 25: young-driver fees explained",
      description:
        "An explainer on young-driver surcharges for car rental, with cited typical ranges, age thresholds and which suppliers waive the fee.",
      author: { "@type": "Person", name: SITE.author.name },
      publisher: { "@id": `${SITE.domain}/#org` },
      mainEntityOfPage: `${SITE.domain}/car-rental-under-25`,
    },
  ],
};

export default function CarRentalUnder25() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> › <Link href="/car-rental-fees">Airport fees</Link> ›{" "}
          <span aria-current="page">Under-25 car rental fees</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Explainer</p>
          <h1>Car rental under 25: the young-driver fee, explained</h1>
          <p className="lead">
            If you&apos;re under 25, most rental companies add a daily &ldquo;young-driver&rdquo; (or &ldquo;underage
            driver&rdquo;) surcharge on top of everything else. It is separate from the airport fees we document
            elsewhere, it is set by the supplier rather than the airport, and it can quietly be one of the biggest line
            items on a young driver&apos;s bill. Here is how it works, the typical published ranges, and the ways it
            gets waived.
          </p>
          {SITE.author.name && (
            <p className="faint" style={{ marginTop: 10 }}>
              Written by {SITE.author.name}, {SITE.author.role}. The ranges below are typical published figures from
              the sources named beside each one, not fees we measured per supplier or per airport. Last reviewed{" "}
              {SITE.feesReviewed}. Amounts vary by company, location and date &mdash; confirm at checkout.
            </p>
          )}
        </div>
      </section>

      {/* A note on what we do and don't have */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="card" style={{ borderLeft: "3px solid var(--border)" }}>
            <p className="muted" style={{ margin: 0 }}>
              <strong>How to read this page.</strong> Our per-airport fee data (the concession recovery fees and
              facility charges on the <Link href="/car-rental-fees">airport fees compared</Link> page) does <em>not</em>{" "}
              include young-driver surcharges &mdash; those are supplier policies, not airport tariffs. So this is a
              general, sourced explainer. Every figure is labelled &ldquo;typical&rdquo; with its source; we have not
              attached a young-driver number to any specific airport, because that number isn&apos;t published per
              airport.
            </p>
          </div>
        </div>
      </section>

      {/* What it costs */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>What the young-driver surcharge typically costs</h2></div>
          <div className="card">
            <ul className="muted" style={{ marginTop: 0 }}>
              <li>
                <strong>Typical range (US): about $20&ndash;$35 per day.</strong>{" "}
                <span className="faint">Typical published figure. Source: Skyscanner, &ldquo;Car Rental for Drivers Under 25.&rdquo;</span>
              </li>
              <li>
                <strong>Where it can spike: New York.</strong> Skyscanner notes 18&ndash;20-year-old drivers can expect
                roughly <strong>$52&ndash;$73</strong> in surcharges there, while 21&ndash;24-year-olds may pay about
                <strong>$20&ndash;$42</strong>.{" "}
                <span className="faint">Typical published figures. Source: Skyscanner.</span>
              </li>
              <li>
                <strong>Europe is usually far softer.</strong> In an EconomyBookings dataset, most under-25 bookings
                carried a daily surcharge of <strong>&euro;3 or less</strong> &mdash; about <strong>42%</strong> paid
                &euro;0, with the rest clustered at &euro;1&ndash;&euro;3.{" "}
                <span className="faint">Source: EconomyBookings, &ldquo;Young driver fees in 2026.&rdquo;</span>
              </li>
            </ul>
            <p className="muted" style={{ marginBottom: 0 }}>
              The surcharge is charged <em>per day</em>, so it compounds fast on a longer trip: at the middle of the US
              range, a week adds well over $150 before tax &mdash; often more than the airport concession and facility
              fees combined. It is almost always the single most expensive consequence of being under 25 at the
              counter.
            </p>
          </div>
        </div>
      </section>

      {/* Age thresholds */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>The age thresholds that matter</h2></div>
          <div className="card">
            <ul className="muted" style={{ marginTop: 0, marginBottom: 0 }}>
              <li>
                <strong>Under 21:</strong> most major US companies set their minimum rental age at <strong>21</strong>,
                though a few states allow renting from 18. New York and Michigan require companies to rent to younger
                drivers by state law.{" "}
                <span className="faint">Source: Skyscanner.</span>
              </li>
              <li>
                <strong>21 to 24:</strong> you can usually rent, but the young-driver surcharge applies, and you may be
                blocked from premium, specialty or performance vehicles.{" "}
                <span className="faint">Source: Skyscanner.</span>
              </li>
              <li>
                <strong>25 and over:</strong> the surcharge normally drops away. At Hertz, for example, the day you turn
                25 you are no longer subject to the young-renter fee.{" "}
                <span className="faint">Source: NerdWallet / AutoSlash.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Who waives it */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>How the fee gets waived or reduced</h2></div>
          <div className="card">
            <p className="muted" style={{ marginTop: 0 }}>
              The surcharge is a supplier policy, which means some memberships and affiliations remove it &mdash; worth
              checking before you pay it:
            </p>
            <ul className="muted" style={{ marginTop: 0, marginBottom: 0 }}>
              <li>
                <strong>AAA membership:</strong> a AAA member aged <strong>20&ndash;24</strong> can have the young-renter
                fee waived at Hertz.{" "}
                <span className="faint">Source: Skyscanner; NerdWallet / AutoSlash.</span>
              </li>
              <li>
                <strong>Military / USAA:</strong> service members and their families often get the fee reduced or waived
                at companies such as Avis, Budget, Enterprise and Hertz.{" "}
                <span className="faint">Source: Skyscanner.</span>
              </li>
              <li>
                <strong>Corporate, government and some loyalty rates</strong> can also suppress or remove it &mdash;
                always ask, as the fee is not a fixed tax but a policy line the supplier controls.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section>
        <div className="wrap">
          <div className="section-head"><h2>Sources</h2></div>
          <div className="card">
            <ul className="muted" style={{ marginTop: 0, marginBottom: 0 }}>
              <li>
                Skyscanner, &ldquo;Car Rental for Drivers Under 25&rdquo; &mdash; the ~$20&ndash;$35/day typical range,
                the New York figures, minimum-age and state rules, premium-vehicle limits, and the AAA / military
                waivers.{" "}
                <a href="https://www.skyscanner.com/car-rental/advice/car-rental-younger-driver-fees" target="_blank" rel="noopener">
                  skyscanner.com &ndash; younger-driver fees
                </a>
              </li>
              <li>
                NerdWallet, &ldquo;How to Avoid Paying the Under-25 Car Rental Fee&rdquo; &mdash; the AAA/Hertz waiver
                for ages 20&ndash;24 and the fee dropping at 25.{" "}
                <a href="https://www.nerdwallet.com/article/travel/avoided-paying-rental-car-underage-driver-fee" target="_blank" rel="noopener">
                  nerdwallet.com &ndash; under-25 fee
                </a>
              </li>
              <li>
                EconomyBookings, &ldquo;Young driver fees in 2026: what under-25s actually pay&rdquo; &mdash; the
                European dataset showing most under-25 bookings at &euro;3/day or less.{" "}
                <a href="https://www.economybookings.com/en/blog/young-driver-fees-in-2026-what-under-25s-actually-pay-" target="_blank" rel="noopener">
                  economybookings.com &ndash; young driver fees 2026
                </a>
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
                The airport concession and facility fees that stack on top of any young-driver surcharge.
              </p>
            </Link>
            <Link href="/car-rental-fee-index" className="card">
              <div className="faint">Data story</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Airport fee index</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                The airports ranked by the real per-day airport fee bite.
              </p>
            </Link>
            <Link href="/car-rental-vs-turo" className="card">
              <div className="faint">Explainer</div>
              <div className="big" style={{ fontSize: "1.2rem", marginTop: 4 }}>Car rental vs Turo</div>
              <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
                How the traditional and peer-to-peer fee structures differ.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
