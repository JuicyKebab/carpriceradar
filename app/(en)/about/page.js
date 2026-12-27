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
          <h1>About CarPriceRadar</h1>
          <p className="lead">
            We look up what airports and rental companies add to the price of a
            rental car, and where you actually collect it. When you want live
            rates for your dates, we send you to DiscoverCars.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2>Who we are</h2>
          <p className="muted">
            {SITE.name} is an independent site. It isn&apos;t owned by a rental
            company, a booking site or an airport, and none of them pay for what we
            write. Our pages are credited to {SITE.name} editorial. Right now that
            covers {READY_AIRPORTS.length} airports, {READY_COUNTRIES.length}{" "}
            country guides and the{" "}
            <Link href="/car-rental-fee-index">airport fee index</Link>.
          </p>

          <h2>Why we started</h2>
          <p className="muted">
            The price you see when you book a rental car at an airport is often not
            the price you pay at the desk. Airport fees and facility charges get
            added on top, and they are rarely explained. Finding out where the
            rental desks are, or whether you need a shuttle, usually happens after
            you land. We wanted one place that answers both before you book.
          </p>

          <h2 id="editorial">Editorial policy</h2>
          <h3>Sources</h3>
          <p className="muted">
            We start with the airport itself: its car rental page and its published
            rates and charges. After that come government and road authorities and
            the rental companies&apos; own terms. Some airports don&apos;t publish
            their fees. In that case we may use a widely cited study, such as the
            Tax Foundation&apos;s research on rental car taxes, and we say so next
            to the number. Every fee names its source, and every pickup block links
            to the airport page it came from.
          </p>
          <h3>Dates</h3>
          <p className="muted">
            Pickup blocks show the day we checked them. Country guides show when
            they were last verified, and fee pages show the month. When a fee
            changes, it goes into the &quot;What changed&quot; list on the fee index.
            Many airports change their fees on 1 January or at the start of their
            financial year, so it&apos;s worth looking at the date before you rely
            on a number.
          </p>
          <h3>What we leave out</h3>
          <p className="muted">
            If we can&apos;t confirm a figure at the source, we leave it out or mark
            it as unconfirmed. We don&apos;t copy numbers from blogs, and we
            don&apos;t make up prices, reviews or ratings. Where a page works
            through an example, like a sample daily rate with the fees added, it is
            labelled as an example.
          </p>
          <h3>Corrections</h3>
          <p className="muted">
            If something is wrong or out of date, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Tell us
            which page, and send the source if you have one. We check it, fix the
            page and change its date. Fee corrections also go into the{" "}
            <Link href="/car-rental-fee-index">fee index</Link>.
          </p>
          <h3>How we make money</h3>
          <p className="muted">
            If you book through one of our partner links, we get a commission. You
            don&apos;t pay more for it. Partners can&apos;t pay to be placed higher
            or to change what we write, and the fees and pickup details on a page
            are the same whether you book or not. More on this in our{" "}
            <Link href="/disclosure">affiliate disclosure</Link> and on{" "}
            <Link href="/how-it-works">how it works</Link>.
          </p>

          <h2>Contact</h2>
          <p className="muted">
            Questions, corrections, or an airport you&apos;d like us to cover?
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We
            read everything that comes in.
          </p>
        </div>
      </section>
    </main>
  );
}
