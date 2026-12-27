import Link from "next/link";
import { READY_AIRPORTS } from "@/lib/airports";
import { READY_COUNTRIES } from "@/lib/countries";
import { READY_CITIES } from "@/lib/cities";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { perDayFeeBite } from "@/lib/feeTable";
import { SITE } from "@/lib/site";
import "../_dose/home.css";

// Homepage in the Dose theme (Hallmark). The nav, footer and site-wide styles
// come from the root layout and app/_dose/site.css; home.css holds the sections.

export const metadata = {
  description: SITE.description,
  alternates: { canonical: "/" },
};

// The label in the hero: the airport at the top of the fee index, read from the
// same transcribed AIRPORT_FEES and the same per-day ranking the index uses
// (perDayFeeBite on a $50/day base). Nothing is typed in by hand.
const BASE = 50;
const TOP = READY_AIRPORTS.map((a) => ({ a, f: AIRPORT_FEES[a.slug] }))
  .filter((r) => r.f)
  .map((r) => ({ ...r, bite: perDayFeeBite(r.f, BASE) }))
  .filter((r) => r.bite != null)
  .sort((x, y) => y.bite - x.bite)[0];

const money = (n) => `$${n.toFixed(2)}`;
const firstSentence = (s) => (s || "").split(/(?<=\.)\s/)[0];

// The airport grid, grouped the way the hero line puts it: the US, Europe and beyond.
const EUROPE = new Set(["United Kingdom", "Spain", "Portugal", "France", "Ireland", "Iceland", "Italy", "Germany", "Greece", "Netherlands", "Croatia", "Switzerland", "Austria", "Norway"]);
const TRAYS = [
  { key: "us", name: "United States", list: READY_AIRPORTS.filter((a) => a.country === "United States") },
  { key: "eu", name: "Europe", list: READY_AIRPORTS.filter((a) => EUROPE.has(a.country)) },
  { key: "beyond", name: "Beyond", list: READY_AIRPORTS.filter((a) => a.country !== "United States" && !EUROPE.has(a.country)) },
].filter((t) => t.list.length);

function FeeLabel() {
  if (!TOP) return null;
  const { a, f, bite } = TOP;
  return (
    <figure className="ds-label-wrap">
      <div className="ds-tray" aria-hidden="true" />
      <div className="ds-label">
        <div className="ds-label-head">
          <p className="ds-label-name">{a.name}</p>
          <p className="ds-label-code">{a.iata}</p>
        </div>
        <p className="ds-label-sub">Airport fees on top of the base rate</p>
        <dl className="ds-label-rows">
          {typeof f.concessionPct === "number" && (
            <div>
              <dt>Concession recovery fee</dt>
              <dd><strong>{f.concessionPct}%</strong> of the base rate</dd>
            </div>
          )}
          {typeof f.cfcPerDay === "number" && (
            <div>
              <dt>Customer facility charge</dt>
              <dd><strong>{money(f.cfcPerDay)}</strong> per rental day{f.cfcCapDays ? `, capped at ${f.cfcCapDays} days` : ""}</dd>
            </div>
          )}
          <div className="ds-label-total">
            <dt>A ${BASE} a day base rate</dt>
            <dd><strong>about ${Math.round(BASE + bite)}</strong> a day</dd>
          </div>
        </dl>
        {f.taxNote && <p className="ds-label-note">{f.taxNote.charAt(0).toUpperCase() + f.taxNote.slice(1)}.</p>}
        <div className="ds-label-stub">
          <p><span>Pickup</span> {firstSentence(a.rentalCenter)}</p>
        </div>
        <p className="ds-stamp">Fees reviewed<br />{SITE.feesReviewed}</p>
      </div>
      <figcaption>
        The highest per-day fee bite in our{" "}
        <Link href="/car-rental-fee-index">airport fee index</Link>. Read the full{" "}
        <Link href={`/car-rental/${a.slug}`}>{a.city} pickup briefing</Link>.
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <main className="ds">
      <section className="ds-hero">
        <div className="ds-light" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="container ds-hero-in">
          <div className="ds-hero-text">
            <h1>Know the airport rental car fees and where to pick up, before you land</h1>
            <p className="ds-hero-lead">
              We don&apos;t sell the rental. We pull up the part the booking page
              leaves off: how far the rental center sits from your gate, what the
              shuttle adds to your arrival, and which toll catches you on the drive
              out. Then we hand you to DiscoverCars to compare suppliers for your
              dates and lock the rate.
            </p>
            <div className="ds-actions">
              <Link href="/car-rental" className="ds-btn ds-btn--primary">Find your airport</Link>
              <Link href="/how-it-works" className="ds-btn">How it works</Link>
            </div>
            <p className="ds-hero-note">
              Covering <span className="num">{READY_AIRPORTS.length}</span> airports across the US, Europe and beyond.
            </p>
          </div>
          <FeeLabel />
        </div>
      </section>

      <section className="ds-airports" aria-labelledby="ds-pick">
        <div className="container">
          <div className="ds-head">
            <h2 id="ds-pick">Pick your airport</h2>
            <p className="ds-head-line">
              The fees and the pickup logistics that catch travellers out, for each airport below.
            </p>
          </div>
          <div className="ds-trays">
            {TRAYS.map((t) => (
              <div key={t.key} className={`ds-plastic ds-plastic--${t.key}`}>
                <h3>{t.name}</h3>
                <ul className="ds-airport-list">
                  {t.list.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/car-rental/${a.slug}`} className="ds-airport">
                        <span className="ds-iata">{a.iata}</span>
                        <span className="ds-city">{a.city}</span>
                        <span className="visually-hidden">, {a.country}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ds-airports" aria-labelledby="ds-cities">
        <div className="container">
          <div className="ds-head">
            <h2 id="ds-cities">Car rental by city</h2>
            <p className="ds-head-line">
              Every airport that serves the city, with fees and pickup side by side. <Link href="/car-rental">All airports and cities</Link>
            </p>
          </div>
          <ul className="ds-airport-list">
            {READY_CITIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/car-rental-in/${c.slug}`} className="ds-airport">
                  <span className="ds-city">Car rental in {c.city}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-airports" aria-labelledby="ds-guides">
        <div className="container">
          <div className="ds-head">
            <h2 id="ds-guides">Renting abroad? Read the country guide</h2>
            <p className="ds-head-line">
              Licence rules, tolls, insurance and deposits, country by country. <Link href="/rent-a-car">All country guides</Link>
            </p>
          </div>
          <ul className="ds-airport-list">
            {READY_COUNTRIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/rent-a-car/${c.slug}`} className="ds-airport">
                  <span className="ds-city">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-band">
        <div className="container ds-band-in">
          <h3 className="ds-statement">No countdown tricks</h3>
          <p className="ds-statement-line">
            No fake &ldquo;1 seat left&rdquo; timers or inflated strike-through prices. Just
            a straight link to the live rate on DiscoverCars.
          </p>
        </div>
      </section>

      <section className="ds-answers">
        <div className="container ds-answers-in">
          <div className="ds-answer ds-plastic ds-plastic--like">
            <h3>Compare like for like</h3>
            <p>
              On DiscoverCars: current rates per airport across suppliers and car types, for your
              exact dates, so you weigh the same thing instead of one headline
              number.
            </p>
          </div>
          <div className="ds-answer ds-plastic ds-plastic--detail">
            <h3>The airport detail</h3>
            <p>
              Is the rental center a walk or a shuttle ride? Does a toll sit
              between you and the highway? We write up the arrival logistics that
              quietly cost you time and money.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
