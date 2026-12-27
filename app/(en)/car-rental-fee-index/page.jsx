import Link from "next/link";
import { SITE } from "@/lib/site";
import { READY_AIRPORTS, currencySymbol } from "@/lib/airports";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { perDayFeeBite, tripFee } from "@/lib/feeTable";
import { basis } from "@/lib/feeSources";
import { FEE_CHANGES } from "@/lib/feeChanges";

// Every ready airport that has a structured fee entry. We only ever read the
// transcribed AIRPORT_FEES numbers — no prose is parsed and nothing is averaged
// or guessed. An airport with no fee entry simply never appears.
const COVERED = READY_AIRPORTS.map((a) => ({ a, f: AIRPORT_FEES[a.slug] })).filter((r) => r.f);

// US-style model: a per-day customer facility charge and/or a concession fee
// charged as a % of the base rate. These are the airports where the add-on is a
// recurring daily bite, so they can be ranked honestly on one number: what a
// $50/day base rate gains per day once the documented fees are applied.
const BASE = 50;
const RANKED = COVERED
  .map((r) => ({ ...r, bite: perDayFeeBite(r.f, BASE), week: tripFee(r.f, BASE, 7) }))
  .filter((r) => r.bite != null)
  .sort((x, y) => y.bite - x.bite);

// The notable zero: airports that explicitly publish NO customer facility charge.
const NO_CFC = COVERED.filter((r) => r.f.cfcNone);

// EU/UK/other markets quote VAT-inclusive, with a real but unpublished location
// surcharge — there is no single add-on figure to rank them on, so they are
// listed, not ranked. (We never invent the surcharge number.)
const VAT_ONLY = COVERED.filter((r) => typeof r.f.vatPct === "number");

const MAX_BITE = RANKED.length ? RANKED[0].bite : 1;
const top = RANKED[0];
const topSym = top ? currencySymbol(top.a.currency) : "$";

export const metadata = {
  title: { absolute: "Airport car rental fee index: where fees cost you most" },
  description:
    "Concession fees and facility charges at US airports, ranked, with a 7-day total, the source of every figure and a free CSV download.",
  alternates: { canonical: "/car-rental-fee-index" },
  openGraph: { title: `Airport car rental fee index 2026 | ${SITE.name}`, type: "article" },
};

const datasetJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Airport car rental fee index",
  description:
    "Documented on-airport car-rental fees (airport concession recovery fee and customer facility charge) at airports covered by CarPriceRadar, ranked by the per-day fee bite on a $50/day base rate.",
  creator: { "@type": "Organization", name: SITE.name, url: SITE.domain },
  url: `${SITE.domain}/car-rental-fee-index`,
  keywords: [
    "airport car rental fee index",
    "customer facility charge",
    "airport concession recovery fee",
    "car rental surcharges",
    "car hire fees by airport",
  ],
  isAccessibleForFree: true,
  temporalCoverage: "2026",
  license: "https://creativecommons.org/licenses/by/4.0/",
  distribution: {
    "@type": "DataDownload",
    encodingFormat: "text/csv",
    contentUrl: `${SITE.domain}/car-rental-fee-index.csv`,
  },
  variableMeasured: [
    "airport concession recovery fee (%)",
    "customer facility charge ($/day)",
    "per-day fee bite on a $50/day base rate",
  ],
};

function pct(f) {
  return typeof f.concessionPct === "number" ? `${f.concessionPct}%` : "not confirmed";
}
function cfc(f, sym) {
  if (typeof f.cfcPerDay === "number") {
    return `${sym}${f.cfcPerDay.toFixed(2)}/day${f.cfcCapDays ? ` (cap ${f.cfcCapDays}d)` : ""}`;
  }
  if (typeof f.cfcPerContract === "number") return `${sym}${f.cfcPerContract.toFixed(2)}/rental`;
  if (f.cfcNone) return "none";
  return null;
}
// A bare dash is not announced reliably, so pair it with hidden text.
function Cell({ v }) {
  if (v) return v;
  return (
    <>
      <span aria-hidden="true">n/a</span>
      <span className="sr-only">not listed</span>
    </>
  );
}
function addedLabel(r, sym) {
  return `${typeof r.f.concessionPct === "number" ? "" : "at least "}+${sym}${r.bite.toFixed(2)}`;
}
function weekLabel(r, sym) {
  return `${typeof r.f.concessionPct === "number" ? "" : "at least "}+${sym}${r.week.toFixed(2)}`;
}

export default function FeeIndex() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> › <Link href="/car-rental-fees">Airport fees</Link> › <span aria-current="page">Fee index</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Data story</p>
          <h1>Airport car rental fee index 2026: where fees cost you most</h1>
          <p className="lead">
            The rate a booking site quotes you is rarely the rate you pay. On-airport rentals pile on an airport
            concession recovery fee and a customer facility charge before any tax. We collected the fees at{" "}
            {COVERED.length} airports, marked which figures come from the airport itself, and ranked the{" "}
            {RANKED.length} with a recurring daily charge. Here is where the fees sting most, and where they barely register.
          </p>
          {SITE.author.name && (
            <p className="faint" style={{ marginTop: 10 }}>
              Compiled by <a href="/about#editorial">{SITE.author.name}</a>, from airport documents, the Tax Foundation&apos;s rental car study and
              published fee summaries; each figure names its source. Fees &amp; data last reviewed {SITE.feesReviewed}. Free to
              cite with a link back.
            </p>
          )}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginBottom: 28 }}>
            <Stat n={`${COVERED.length}`} label="airports with documented fees" />
            <Stat n={`${RANKED.length}`} label="ranked on a daily fee bite" />
            {top && <Stat n={`+${topSym}${top.bite.toFixed(2)}`} label={`steepest daily bite: ${top.a.city} (${top.a.iata})`} />}
            <Stat n={`${NO_CFC.length}`} label="charge no facility fee at all" />
          </div>

          <p className="muted" style={{ maxWidth: 680 }}>
            The ranking column is honest arithmetic, not a headline grab: for each airport we take a {topSym}
            {BASE}/day base rate and add the documented concession fee (charged as a percentage of the base) plus the
            per-day facility charge. That is the extra you pay <em>per day</em>, before state and local tax stacks on
            top. Where we could not confirm a single concession percentage (it is published only as a range, or not at
            all), the row shows &quot;not confirmed&quot; and its total reads &quot;at least&quot;: it counts the facility
            charge only, so the real figure is higher. Those rows are not averaged or guessed.
          </p>
        </div>
      </section>

      {/* The ranked table — the link-bait centrepiece */}
      <section style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="section-head"><h2>Ranked: the per-day fee bite on a {topSym}{BASE}/day rental</h2></div>
          <p className="muted fi-legend" style={{ margin: "0 0 10px", maxWidth: 680, fontSize: 14 }}>
            How to read this: the bold figure is the extra you pay per day on a {topSym}{BASE}/day rental. The bar
            shows it against the steepest airport. &quot;At least&quot; means the concession fee is not confirmed, so
            the real figure is higher.
          </p>
          <div className="fi-table-wrap" role="region" aria-label="Fee ranking table, scrolls sideways on small screens" tabIndex={0} style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 640 }}>
              <caption className="sr-only">Airports ranked by added daily fee</caption>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "2px solid var(--border)" }}>
                  <th scope="col" style={th}>#</th>
                  <th scope="col" style={th}>Airport</th>
                  <th scope="col" style={th}>Concession fee</th>
                  <th scope="col" style={th}>Facility charge</th>
                  <th scope="col" style={{ ...th, whiteSpace: "nowrap", minWidth: 190 }}>Added per day*</th>
                  <th scope="col" style={{ ...th, whiteSpace: "nowrap" }}>7-day rental*</th>
                  <th scope="col" style={{ ...th, whiteSpace: "nowrap" }}>Basis†</th>
                </tr>
              </thead>
              <tbody>
                {RANKED.map((r, i) => {
                  const sym = currencySymbol(r.a.currency);
                  return (
                    <tr key={r.a.slug} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                      <td style={{ ...td, fontWeight: 700, color: "var(--ink-faint)" }}>{i + 1}</td>
                      <th scope="row" style={{ ...td, textAlign: "left", fontWeight: 400 }}>
                        <Link href={`/car-rental-fees/${r.a.slug}`}>{r.a.city} ({r.a.iata})</Link>
                      </th>
                      <td style={td}>{pct(r.f)}</td>
                      <td style={{ ...td, whiteSpace: "nowrap" }}><Cell v={cfc(r.f, sym)} /></td>
                      <td style={{ ...td, whiteSpace: "nowrap" }}>
                        <span style={{ fontWeight: 800, fontSize: 16 }}>{addedLabel(r, sym)}</span>
                        <span className="fi-bar" aria-hidden="true"><span style={{ width: `${Math.max(2, Math.round((r.bite / MAX_BITE) * 100))}%` }} /></span>
                      </td>
                      <td style={{ ...td, whiteSpace: "nowrap" }}>{weekLabel(r, sym)}</td>
                      <td style={{ ...td, whiteSpace: "nowrap" }}>{basis(r.a.slug, r.f)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <ol className="fi-cards" aria-label="Airports ranked by added daily fee">
            {RANKED.map((r, i) => {
              const sym = currencySymbol(r.a.currency);
              return (
                <li key={r.a.slug} className="fi-card">
                  <div className="fi-card-top">
                    <span className="fi-rank">#{i + 1}</span>
                    <Link href={`/car-rental-fees/${r.a.slug}`}>{r.a.city} ({r.a.iata})</Link>
                  </div>
                  <p className="fi-big"><span className="sr-only">Added per day: </span>{addedLabel(r, sym)}</p>
                  <span className="fi-bar" aria-hidden="true"><span style={{ width: `${Math.max(2, Math.round((r.bite / MAX_BITE) * 100))}%` }} /></span>
                  <p className="fi-line">Concession fee: {pct(r.f)}</p>
                  <p className="fi-line">Facility charge: <Cell v={cfc(r.f, sym)} /></p>
                  <p className="fi-line">7-day rental: {weekLabel(r, sym)}</p>
                  <p className="fi-line">Basis: {basis(r.a.slug, r.f)}</p>
                </li>
              );
            })}
          </ol>
          <p className="faint" style={{ marginTop: 14, maxWidth: 680 }}>
            *Added per day on a {topSym}{BASE}/day base rate: the documented concession fee ({topSym}
            {BASE} × the percentage) plus the per-day facility charge, before state and local tax. A flat
            per-rental facility charge (for example San Francisco&apos;s) is shown in the facility column but not in
            the per-day total, because it is billed once rather than daily. The 7-day column is the whole week: the
            concession fee on all seven days, the facility charge up to its day cap, and a flat per-rental charge once.
            Capped and flat charges are why a short trip and a week can rank airports differently. Rows marked
            &quot;at least&quot; have no confirmed concession fee, so treat them as a lower bound.
          </p>
          <p className="faint" style={{ marginTop: 8, maxWidth: 680 }}>
            †Basis: &quot;Sourced&quot; means every figure in the row comes from the airport&apos;s own document or
            the Tax Foundation study; &quot;Estimate&quot; means the figures are commonly quoted amounts we have not
            yet matched to the airport&apos;s schedule. Each airport&apos;s fee page names the source per fee.
          </p>
        </div>
      </section>

      {/* The notable zero */}
      {NO_CFC.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>The outliers: airports that charge no facility fee</h2></div>
            <div className="card">
              <p className="muted" style={{ marginTop: 0 }}>
                A customer facility charge is almost universal at large US airports, which makes the exceptions worth
                knowing. The Port Authority&apos;s published schedules for{" "}
                {NO_CFC.map((r, i) => (
                  <span key={r.a.slug}>
                    <Link href={`/car-rental-fees/${r.a.slug}`}>{r.a.city} ({r.a.iata})</Link>
                    {i < NO_CFC.length - 1 ? " and " : ""}
                  </span>
                ))}{" "}
                print no facility charge at all. You still pay the concession recovery fee the brands build in, plus
                New York State and City sales tax, but the per-day facility charge that funds most airports&apos;
                rental centres simply is not there.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* VAT-inclusive markets */}
      {VAT_ONLY.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>Europe, UK and beyond: a different fee structure</h2></div>
            <div className="card">
              <p className="muted" style={{ marginTop: 0 }}>
                The {VAT_ONLY.length} airports we cover outside the US work differently, so they are not in the ranking
                above. The quoted rate already includes VAT ({[...new Set(VAT_ONLY.map((r) => r.f.vatPct))].sort((a, b) => a - b).map((v) => `${v}%`).join(", ")} depending
                on the country). An airport pickup still carries a premium location surcharge versus a city branch, but
                none of these airport authorities publishes that surcharge as a figure, so we state that it exists and
                refuse to invent a number for it.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 8 }}>
                {VAT_ONLY.sort((x, y) => x.a.country.localeCompare(y.a.country) || x.a.city.localeCompare(y.a.city)).map((r) => (
                  <Link key={r.a.slug} href={`/car-rental-fees/${r.a.slug}`} style={{ fontSize: 13, display: "inline-block", minHeight: 44, padding: "11px 4px" }}>
                    {r.a.city} ({r.a.iata})
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Download the data</h2></div>
          <p className="muted" style={{ maxWidth: 680 }}>
            Every airport in this index, one row each, with the concession fee, facility charge, day cap, the per-day
            and 7-day totals on a {topSym}{BASE}/day base, and the review date:{" "}
            <a href="/car-rental-fee-index.csv" download>car-rental-fee-index.csv</a>. Free to reuse under{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a> with a link to this page.
          </p>
          {FEE_CHANGES.length > 0 && (
            <>
              <h3 style={{ marginTop: 24 }}>What changed</h3>
              <ul className="muted" style={{ maxWidth: 680, paddingLeft: 20 }}>
                {FEE_CHANGES.map((c) => (
                  <li key={c.date + c.text} style={{ marginBottom: 6 }}>
                    <time dateTime={c.date}>{c.label}</time>: {c.text}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="muted" style={{ maxWidth: 680 }}>
            Some figures come from the airport&apos;s own documents (Denver, Nashville, Salt Lake City, Los Angeles,
            San Diego and San Jose facility charges); the rest are commonly quoted amounts, marked
            &quot;Estimate&quot; in the Basis column until we match them to the airport&apos;s schedule. Fees change,
            so always confirm the amount at checkout. The
            concession rates for New York (JFK and LaGuardia), Newark, San Diego, Sacramento and San Jose come from the
            data behind the Tax Foundation&apos;s{" "}
            <a href="https://taxfoundation.org/blog/rental-car-taxes-fees/" rel="noopener">study of rental car taxes and fees</a>,
            because those airports do not publish the rate themselves. For
            the full breakdown, sources and a worked example at one airport, open its{" "}
            <Link href="/car-rental-fees">airport rental fees</Link> page. For how this on-airport stack compares with the
            peer-to-peer model, see <Link href="/car-rental-vs-turo">car rental vs Turo</Link>. Compiled by{" "}
            {SITE.name}; reuse with a link to this page.
          </p>
        </div>
      </section>
    </main>
  );
}

const th = { padding: "10px 12px", fontWeight: 600 };
const td = { padding: "10px 12px" };

function Stat({ n, label }) {
  return (
    <div style={{ minWidth: 150 }}>
      <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.1 }}>{n}</div>
      <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>{label}</div>
    </div>
  );
}
