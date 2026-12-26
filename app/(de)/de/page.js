import Link from "next/link";
import { getAirport } from "@/lib/airports";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { feeSource } from "@/lib/feeSources";
import { SITE } from "@/lib/site";
import { DE_SLUGS, AIRPORTS_DE } from "@/lib/de/airportsDe";
import { pct, usd, weekFeeDe, perDayFeeBite } from "@/lib/de/fees";
import { monthYearDe } from "@/lib/de/dates";

export const metadata = {
  title: "Mietwagen USA: Flughafengebühren im Vergleich",
  description:
    "Mietwagen in den USA: Konzessionsgebühr und Facility Charge an 12 Flughäfen, mit Quelle, Kosten pro Woche und dem Weg zum Mietwagenzentrum.",
  alternates: { canonical: "/de" },
  openGraph: { locale: "de_DE" },
};

// NTTO Market Profile Germany, survey data. 2019 is the last year before the
// pandemic distorted travel; the profile runs to 2021.
const NTTO_URL = "https://www.b-for.com/wp-content/uploads/NTTO-Inbound-Profile-GERMANY.pdf";

const ROWS = DE_SLUGS.map((slug) => {
  const f = AIRPORT_FEES[slug];
  const est = (part) => feeSource(slug, part).kind === "estimate";
  return {
    slug,
    a: getAirport(slug),
    de: AIRPORTS_DE[slug],
    concession: typeof f?.concessionPct === "number" ? { v: pct(f.concessionPct), est: est("concession") } : null,
    cfc: f?.cfcNone
      ? { v: "keine", est: false }
      : typeof f?.cfcPerDay === "number"
        ? { v: `${usd(f.cfcPerDay)}/Tag${f.cfcCapDays ? `, max. ${f.cfcCapDays} Tage` : ""}`, est: est("cfc") }
        : typeof f?.cfcPerContract === "number"
          ? { v: `${usd(f.cfcPerContract)} pauschal`, est: est("cfc") }
          : null,
    week: weekFeeDe(f),
    bite: perDayFeeBite(f) ?? 0,
  };
}).sort((x, y) => (y.week?.amount ?? 0) - (x.week?.amount ?? 0));

const cell = { padding: "8px 10px" };
const CONC = DE_SLUGS.map((s) => AIRPORT_FEES[s]?.concessionPct).filter((n) => typeof n === "number");
const CONC_MIN = pct(Math.min(...CONC));
const CONC_MAX = pct(Math.max(...CONC));

export default function GermanHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.domain}/de`,
    url: `${SITE.domain}/de`,
    name: "Mietwagen USA: Flughafengebühren im Vergleich",
    inLanguage: "de",
    isPartOf: { "@id": `${SITE.domain}/#site` },
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Mietwagen USA</p>
          <h1>Flughafengebühren beim Mietwagen in den USA</h1>
          <p className="lead">
            Wer in den USA am Flughafen ein Auto mietet, zahlt mehr als den Grundpreis, denn der Flughafen schlägt eigene Gebühren
            auf. Hier stehen sie für zwölf Flughäfen, die bei deutschen Urlaubern besonders gefragt sind, mit Quelle und dem Weg zum
            Mietwagen.
          </p>
          <p className="faint" style={{ marginTop: 10 }}>
            Gebühren geprüft: {monthYearDe(SITE.feesReviewed)}.{" "}
            <a href="/car-rental-fee-index" hrefLang="en" lang="en">Every US airport in our fee index (English)</a>
          </p>
        </div>
      </section>

      <section id="flughaefen" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><h2>Zwölf Flughäfen im Vergleich</h2></div>
          <div className="card" style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
              <caption className="faint" style={{ textAlign: "left", padding: "0 10px 10px" }}>
                Sortiert nach den Flughafengebühren für eine Woche bei 50&nbsp;$ pro Tag, vor Steuern.
              </caption>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border)" }}>
                  <th scope="col" style={cell}>Flughafen</th>
                  <th scope="col" style={cell}>Konzessionsgebühr</th>
                  <th scope="col" style={cell}>Facility Charge</th>
                  <th scope="col" style={cell}>Eine Woche</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.slug} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                    <th scope="row" style={{ ...cell, textAlign: "left", fontWeight: 600 }}>
                      <Link href={`/de/mietwagen/${r.slug}`}>{r.de.city} ({r.a.iata})</Link>
                    </th>
                    <td style={{ ...cell, whiteSpace: "nowrap" }}>{r.concession ? `${r.concession.est ? "etwa " : ""}${r.concession.v}` : "nicht bestätigt"}</td>
                    <td style={cell}>{r.cfc ? `${r.cfc.est ? "etwa " : ""}${r.cfc.v}` : "nicht bestätigt"}</td>
                    <td style={{ ...cell, whiteSpace: "nowrap" }}>{r.week ? `${r.week.floor ? "mind. " : ""}${usd(r.week.amount)}` : "nicht bestätigt"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="faint" style={{ marginTop: 12 }}>
            „Etwa“: häufig genannter Wert, den wir noch nicht mit dem Gebührenplan des Flughafens abgleichen konnten. „Mind.“: ohne
            bestätigte Konzessionsgebühr, die tatsächliche Summe liegt höher. Die Quelle jeder Zahl steht auf der Seite des Flughafens.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Warum diese 12 Flughäfen</h2>
          <p className="muted">
            Laut dem <a href={NTTO_URL} rel="noopener">Marktprofil Deutschland</a> der US-Tourismusbehörde NTTO mieteten 2019, im
            letzten Jahr vor der Pandemie, 41,8&nbsp;% der deutschen USA-Besucher ein Auto. Die meisten reisten über New York (18,8&nbsp;%),
            Newark (9,4&nbsp;%), Miami (8,7&nbsp;%), San Francisco (8,6&nbsp;%) und Los Angeles (8,3&nbsp;%) ein. Die übrigen sieben
            liegen dort, wo deutsche Urlauber laut derselben Erhebung oft hinfahren: Orlando, Fort Myers, Tampa und Fort Lauderdale
            in Florida, San Diego in Kalifornien, dazu Las Vegas und Phoenix als Startpunkte für den Grand Canyon. Atlanta (6,1&nbsp;%) und
            Chicago (5,7&nbsp;%) sind als Einreiseflughäfen größer als einige davon, stehen aber noch nicht in dieser Übersicht. Sie
            finden beide im <a href="/car-rental-fee-index" hrefLang="en" lang="en">englischen Gebührenindex</a>.
          </p>
        </div>
      </section>

      <section id="gebuehren">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Die Gebühren erklärt</h2>
          <h3 style={{ marginTop: 20 }}>Concession Recovery Fee (Konzessionsgebühr)</h3>
          <p className="muted">
            Vermieter am Flughafen geben einen Teil ihres Umsatzes als Konzession an den Flughafen ab und holen ihn sich als Prozentsatz
            auf Ihren Mietpreis zurück. An den Flughäfen oben sind es {CONC_MIN} bis {CONC_MAX} des Grundpreises.
          </p>
          <h3 style={{ marginTop: 20 }}>Customer Facility Charge</h3>
          <p className="muted">
            Ein fester Betrag, meist pro Miettag und oft mit einer Obergrenze an Tagen, in San Francisco pauschal pro Anmietung. Damit
            bezahlt der Flughafen das gemeinsame Mietwagenzentrum und die Bahn oder Shuttles dorthin. New York JFK weist keine aus.
          </p>
          <h3 style={{ marginTop: 20 }}>Steuern</h3>
          <p className="muted">
            Dazu kommen die Steuern des Bundesstaats und der Kommune, in manchen Staaten weitere Zuschläge, etwa in Florida rund
            2&nbsp;$ pro Tag. Diese Steuern zahlen Sie auch in der Stadt.
          </p>
          <h3 style={{ marginTop: 20 }}>Im Angebot prüfen</h3>
          <p className="muted">
            In US-Angeboten stehen diese Posten oft getrennt unter „Taxes and Fees“. Prüfen Sie vor der Buchung, ob sie im Preis
            enthalten sind oder erst am Schalter berechnet werden.
          </p>
          <h3 style={{ marginTop: 20 }}>Abholung außerhalb des Flughafens</h3>
          <p className="muted">
            Eine Station in der Stadt berechnet Konzessionsgebühr und Facility Charge nicht. Manche verlangen eine kleinere eigene
            Gebühr, und Sie müssen erst dorthin kommen: mit dem Shuttle des Anbieters oder mit dem Taxi.
          </p>
          <h3 style={{ marginTop: 20 }}>Maut</h3>
          <p className="muted">
            Viele Mautstraßen in den USA sind bargeldlos und rechnen per Transponder oder Kennzeichen ab. Die Mautprogramme der
            Vermieter kosten meist eine Gebühr pro Miettag zusätzlich zur Maut. Was rund um jeden Flughafen gilt, steht auf seiner Seite.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Abholung und Gebühren pro Flughafen</h2></div>
          <div className="grid cols-3">
            {ROWS.map((r) => (
              <Link key={r.slug} href={`/de/mietwagen/${r.slug}`} className="card airport-card">
                <span className="iata">{r.a.iata}</span>
                <span className="city">{r.de.city}</span>
                <span className="country">{r.a.region}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>So verdienen wir Geld</h2>
          <p className="muted">
            Die Buchungslinks führen zu DiscoverCars und weiteren Partnern. Buchen Sie dort, erhalten wir eine Provision; Ihr Preis
            ändert sich dadurch nicht, und wir schlagen nichts auf. Die Gebühren auf dieser Seite stammen aus Unterlagen der Flughäfen
            und veröffentlichten Übersichten, nicht von den Partnern.{" "}
            <a href="/disclosure" hrefLang="en" lang="en">Affiliate disclosure (English)</a>
          </p>
        </div>
      </section>
    </main>
  );
}
