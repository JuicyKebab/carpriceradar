import { SITE } from "@/lib/site";

export const metadata = {
  title: "How it works",
  description:
    "How CarPriceRadar documents airport fees and the pickup detail other sites skip, sends you to DiscoverCars to compare live prices, and makes money without it costing you anything.",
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
          <h2>How we make money</h2>
          <p className="muted">
            When you book through one of our partner links, the rental company
            pays {SITE.name} a commission. We add no fee to your booking. We do not take payment to rank one supplier over
            another, and the fees and pickup detail you see here are the same whether
            you book or not.
          </p>
        </div>
      </section>
    </main>
  );
}
