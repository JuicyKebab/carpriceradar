import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Affiliate disclosure",
  description:
    "How CarPriceRadar earns money, which links are affiliate links, and what it does not change.",
  alternates: { canonical: "/disclosure" },
};

export default function Disclosure() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Transparency</p>
          <h1>Affiliate disclosure</h1>
          <p className="lead">
            {SITE.name} is reader-supported. Here is exactly how that works, in
            plain terms.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2>The short version</h2>
          <p className="muted">
            Some of the booking links on this site are affiliate links. If you
            click one and rent a car, the rental partner pays us a commission.
            Clicking through does not add a fee or change the price the
            partner quotes you.
          </p>

          <h2>Who we partner with</h2>
          <p className="muted">
            The main booking button on airport, city and country pages goes to
            Discover Cars. Some pages also show smaller links to EconomyBookings,
            QEEQ, Auto Europe and Welcome Pickups (airport transfers), which run
            through the Travelpayouts affiliate network. Every one of these links
            passes through a /go/ redirect on our own domain, so we can count
            clicks per page. A tracking marker tells the partner the visit came
            from {SITE.name}, and they pay us a commission if you book.
          </p>

          <h2>What it does not change</h2>
          <p className="muted">
            No partner pays for placement, and none of them sees or edits our
            fee data. The airport fees, taxes and pickup details on this site
            come from airport and state sources that we cite on each page. We
            earn the same commission whatever an airport charges, so we have no
            reason to make a fee look bigger or smaller than it is. We do not
            track or publish live rental prices; the price you see is the one
            the partner shows you at booking.
          </p>

          <h2>Why we tell you this</h2>
          <p className="muted">
            Because you should know when a link makes us money. US Federal Trade
            Commission guidelines require it, and it is simply the honest thing
            to do. Assume any booking link on this site is an affiliate link.
          </p>

          <p className="muted">
            Questions? See our{" "}
            <Link href="/about">about page</Link> for how to reach us.
          </p>
        </div>
      </section>
    </main>
  );
}
