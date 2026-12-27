import { SITE } from "@/lib/site";

export const metadata = {
  title: "How we check airport rental fees",
  description:
    "How CarPriceRadar sources airport rental fees and pickup details, where the booking links go, and how the site earns without adding a fee to your rental.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorks() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">How it works</p>
          <h1>What we check, and how we earn</h1>
          <p className="lead">
            Most rental sites show you one number and a countdown timer. We show
            the airport fees and the pickup detail they skip, then send you to
            DiscoverCars to compare live rates across suppliers, so you judge the
            deal instead of getting rushed into it.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid cols-3">
            <div className="card">
              <h3>1. Know the fees</h3>
              <p className="muted">
                For each airport we list the concession fee and facility charge
                that get added to the quoted rate, with the source of every
                figure, so the total does not surprise you at the counter.
              </p>
            </div>
            <div className="card">
              <h3>2. Know the pickup</h3>
              <p className="muted">
                Is the rental center at the terminal or a shuttle away? Does a toll
                sit on the road out? We write up the arrival detail that eats your
                time and money if you find it out the hard way.
              </p>
            </div>
            <div className="card">
              <h3>3. You decide</h3>
              <p className="muted">
                Compare live rates for your dates on DiscoverCars, our booking
                partner, and book the one that fits, without the fake urgency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2>How we check the figures</h2>
          <p className="muted">
            We source each fee from a primary source where one exists: the airport's
            own rates and charges, a government or road authority, or the rental
            company's published terms. Each airport and fee page links its sources,
            and each country guide shows the date we last checked it. When a figure
            cannot be confirmed at the source, we leave it out or say so, rather
            than repeat a number from a blog.
          </p>
          <p className="muted">
            Fees change, usually on 1 January or at the start of an airport's fiscal
            year. The <a href="/car-rental-fee-index">airport fee index</a> keeps a
            public changelog of what moved and when. Spot something out of date?
            Write to <a href="mailto:hello@carpriceradar.com">hello@carpriceradar.com</a> and
            we correct it.
          </p>

          <h2>How we make money</h2>
          <p className="muted">
            When you book through one of our partner links, the booking partner
            pays {SITE.name} a commission. We add no fee to your booking. We do not take payment to rank one supplier over
            another, and the fees and pickup detail you see here are the same whether
            you book or not.
          </p>
        </div>
      </section>
    </main>
  );
}
