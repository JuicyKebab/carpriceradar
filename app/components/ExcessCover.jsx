// Excess explainer with DiscoverCars Full Coverage as the booking-time option.
// Every fact below is from DiscoverCars' own help pages (checked 27 Dec 2026,
// see SOURCES). Used on non-US country guides and the top non-US airport
// pages; US availability is not stated by DiscoverCars, so it is not shown there.
// `go` is the /go/dc query (e.g. "c=iceland" or "a=edinburgh"), `p` the placement.

const SOURCES = [
  ["What Full Coverage is", "https://www.discovercars.com/help/articles/protection-coverage/discovercars-full-coverage/what-is-full-coverage"],
  ["What it covers", "https://www.discovercars.com/help/articles/protection-coverage/discovercars-full-coverage/what-is-covered-by-full-coverage"],
  ["The EUR 5,000 limit", "https://www.discovercars.com/uk/help/articles/protection-coverage/discovercars-full-coverage/full-coverage-covers-up-to-a-certain-limit-who-pays-for-the-remaining-damage-cost"],
  ["How to claim", "https://www.discovercars.com/uk/help/articles/protection-coverage/discovercars-full-coverage/how-do-i-request-compensation-under-full-coverage"],
  ["Deposit at the desk", "https://www.discovercars.com/uk/help/articles/protection-coverage/discovercars-full-coverage/do-i-need-to-leave-a-security-deposit-if-i-purchase-full-coverage-online"],
];

export default function ExcessCover({ go, place, p = "cover" }) {
  return (
    <section>
      <div className="wrap" style={{ maxWidth: 760 }}>
        <div className="section-head"><h2>Covering the excess{place ? ` in ${place}` : ""}: your two options</h2></div>
        <p className="muted">
          With the basic cover in your rental, you still pay the excess if the car is damaged or
          stolen. There are two ways to cover it.
        </p>
        <div className="grid cols-2" style={{ marginTop: 12 }}>
          <div className="card">
            <h3>At the desk: the rental company&apos;s own waiver</h3>
            <p className="muted">
              The excess goes down at the counter itself, so there is nothing to claim back later.
              It is added to your rental contract, so ask for the price per day before you sign.
            </p>
          </div>
          <div className="card">
            <h3>When you book: DiscoverCars Full Coverage</h3>
            <p className="muted">
              A separate cover from DiscoverCars, not from the rental company. If something happens,
              you pay the rental company first and claim the money back, up to EUR 5,000, within
              90 days of returning the car.
            </p>
          </div>
        </div>
        <div className="grid cols-2" style={{ marginTop: 12 }}>
          <div>
            <h3>Full Coverage pays back</h3>
            <ul className="muted">
              <li>The excess after damage, vandalism or theft of the car</li>
              <li>Tyres, wheels, glass, mirrors, lights, roof and undercarriage</li>
              <li>Towing and roadside help after an incident, and lost keys</li>
              <li>Wrong fuel, and the rental company&apos;s admin and loss-of-use charges for the damage</li>
            </ul>
          </div>
          <div>
            <h3>It does not pay</h3>
            <ul className="muted">
              <li>Interior damage and special cleaning, unless caused by a collision</li>
              <li>Damage to other cars or people</li>
              <li>Theft of separate parts, and towing after wrong parking</li>
              <li>Admin fees for traffic fines</li>
            </ul>
          </div>
        </div>
        <p className="muted" style={{ marginTop: 12 }}>
          The rental company still blocks a deposit on a credit card in the main driver&apos;s name.
          Its desk may offer its own cover too; DiscoverCars says you generally do not need it as
          well, as long as you meet the rental conditions. The Full Coverage price depends on the
          car, the destination and the length of the rental, and shows when you search.
        </p>
        <a href={`/go/dc?${go}&p=${p}`} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 12 }}>
          See prices with Full Coverage on DiscoverCars &rarr;
        </a>
        <p className="faint" style={{ marginTop: 8 }}>
          We earn a commission if you book, including on Full Coverage. It does not change your price.
          Sources (DiscoverCars, checked 27 December 2026):{" "}
          {SOURCES.map(([label, url], i) => (
            <span key={url}>
              <a href={url} rel="noopener" target="_blank">{label}</a>
              {i < SOURCES.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
