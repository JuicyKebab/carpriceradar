import Link from "next/link";
import { SITE } from "@/lib/site";
import { READY_AIRPORTS } from "@/lib/airports";
import { READY_COUNTRIES } from "@/lib/countries";

const CONTACT_EMAIL = "hello@carpriceradar.com";

export const metadata = {
  title: "About CarPriceRadar and our editorial policy",
  description:
    "Who runs CarPriceRadar, where every airport fee and pickup detail comes from, how we date our checks, correct mistakes and earn without paid rankings.",
  alternates: { canonical: "/about" },
};

export default function About() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE.domain}/about`,
    name: `About ${SITE.name}`,
    mainEntity: {
      "@type": "Organization",
      "@id": `${SITE.domain}/#org`,
      name: SITE.name,
      url: SITE.domain,
      description: SITE.description,
      email: CONTACT_EMAIL,
      publishingPrinciples: `${SITE.domain}/about#editorial`,
      ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h1>Airport car rental without the tricks</h1>
          <p className="lead">
            {SITE.name} shows what a rental car actually costs at the airport in
            fees, adds the pickup detail booking sites leave out, and links you to
            DiscoverCars to compare suppliers and car types. You book on facts, not a countdown timer.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2>Who we are</h2>
          <p className="muted">
            {SITE.name} is an independent site. No rental company, booking site or
            airport owns it or pays for its content. Pages are researched and
            written by {SITE.name} editorial, and every page carries that credit.
            We cover {READY_AIRPORTS.length} airports and {READY_COUNTRIES.length}{" "}
            country guides, plus a public{" "}
            <Link href="/car-rental-fee-index">airport fee index</Link>.
          </p>

          <h2>Why this exists</h2>
          <p className="muted">
            Airport car rental is one of the few things you book where the price
            swings wildly between suppliers and a countdown timer rushes you into
            the first number you see. The total at the counter is often higher than
            the total at checkout, and where to collect the car is something you
            find out after landing. We write down the fees that get added, where the
            desks and cars are, and what bites on the way out: the shuttle ride, the
            toll you can&apos;t dodge, the return that works differently from the pickup.
          </p>

          <h2 id="editorial">Editorial policy</h2>
          <h3>Where the facts come from</h3>
          <p className="muted">
            We use primary sources first: the airport operator&apos;s own pages and
            rates and charges, government and road authorities, and the rental
            companies&apos; published terms. Where an airport does not publish a fee,
            we may use a widely cited study such as the Tax Foundation&apos;s rental car
            research, and we say so next to the figure. Each figure on a fee page
            names its source, and pickup details link the airport&apos;s own car rental page.
          </p>
          <h3>A date on every check</h3>
          <p className="muted">
            Pickup details show the date we checked them on the airport&apos;s page.
            Country guides show the date they were last verified. Fee pages show the
            month the fee data was last reviewed, and the fee index keeps a public
            changelog of what moved and when. Fees often change on 1 January or at
            the start of an airport&apos;s fiscal year, so check the date before you rely on a figure.
          </p>
          <h3>What we leave out</h3>
          <p className="muted">
            When a figure cannot be confirmed at the source, we leave it out or label
            it as unconfirmed, rather than repeat a number from a blog. We do not
            invent prices, reviews or ratings. Worked examples, such as a sample
            daily rate with the fees added, are shown as examples, not as quotes.
          </p>
          <h3>Corrections</h3>
          <p className="muted">
            Found something wrong or out of date? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the page
            and, if you have it, the source. We check it against the source, fix the
            page and update its date. Fee changes are logged in the{" "}
            <Link href="/car-rental-fee-index">fee index</Link> changelog.
          </p>
          <h3>Independence and money</h3>
          <p className="muted">
            We earn a commission when you book through a partner link, at no extra
            cost to you. Partners cannot pay for a better position, a better review
            or changes to our pages, and the fees and pickup detail are the same
            whether you book or not. The full detail is on our{" "}
            <Link href="/disclosure">affiliate disclosure</Link> and{" "}
            <Link href="/how-it-works">how it works</Link> pages.
          </p>

          <h2>Contact</h2>
          <p className="muted">
            Questions, corrections or an airport we should add: email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We read
            every message.
          </p>
        </div>
      </section>
    </main>
  );
}
