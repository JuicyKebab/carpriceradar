import Link from "next/link";
import { SITE } from "@/lib/site";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { DE_SLUGS } from "@/lib/de/airportsDe";
import { usd, weekFeeDe } from "@/lib/de/fees";

// Guide for German renters. Every rule below cites the page it comes from
// (checked Dec 2026). Figures where sources disagreed (Hertz LIS limits, a
// Hertz daily toll fee, ZIP codes at the pump) are left out on purpose.
const CHECKED = "Dezember 2026";
const TITLE = "Mietwagen USA: Tipps zu Kosten, Versicherung und Maut";

const SRC = {
  adacUsa: "https://www.adac.de/reise-freizeit/reiseplanung/reiseziele/usa/fahrzeug/",
  adacFaq: "https://autovermietung.adac.de/mietwagen/haeufige-fragen-mietwagen-ausland/",
  hertzYoung: "https://www.hertz.com/us/en/products-and-services/value-added-services/united-states/young-renters",
  hertzCards: "https://www.hertz.com/us/en/about-us/credit-debit-cards",
  hertzProtect: "https://www.hertz.com/us/en/products-and-services/value-added-services/united-states/optional-protection-plans",
  caDmv: "https://www.dmv.ca.gov/portal/vehicle-registration/insurance-requirements/",
  aaaTolls: "https://cluballiance.aaa.com/the-extra-mile/advice/travel/avoid-costly-mistakes-when-paying-tolls-in-a-rental-car",
  hertzFuel: "https://www.hertz.com/us/en/products-and-services/value-added-services/united-states/fuel-purchase-option",
  enterpriseFuel: "https://www.enterprise.com/en/help/faqs/fueling-rental-car.html",
};

const WEEKS = DE_SLUGS.map((s) => weekFeeDe(AIRPORT_FEES[s])).filter((w) => w && !w.floor).map((w) => w.amount);
const WEEK_MIN = usd(Math.min(...WEEKS));
const WEEK_MAX = usd(Math.max(...WEEKS));

export const metadata = {
  title: { absolute: TITLE },
  description:
    "Mietwagen in den USA: was Führerschein, Kreditkarte, Versicherung, Flughafengebühren, Maut und Tanken kosten oder verlangen, mit Quelle zu jeder Regel.",
  alternates: { canonical: "/de/mietwagen-usa-tipps" },
  openGraph: { title: `${TITLE} | ${SITE.name}`, type: "article", locale: "de_DE" },
};

const Src = ({ href, children }) => (
  <span className="faint">
    {" "}
    Quelle: <a href={href} rel="noopener">{children}</a>
  </span>
);

const FAQ = [
  {
    q: "Brauche ich in den USA einen internationalen Führerschein?",
    a: "Der ADAC empfiehlt ihn. Er gilt nur zusammen mit dem deutschen Führerschein, den Sie also immer mitnehmen müssen.",
  },
  {
    q: "Brauche ich für den Mietwagen in den USA eine Kreditkarte?",
    a: "Planen Sie eine Karte auf den Namen des Hauptfahrers ein. Hertz verlangt eine Karte auf den eigenen Namen des Mieters und kann bis zu 500 $ zusätzlich zu den erwarteten Kosten blockieren. Bei Buchungen über den ADAC wird die Kaution per Kreditkarte auf den Namen des Fahrers hinterlegt; EC-Karte, Bargeld sowie Prepaid- und Debitkarten sind dort ausgeschlossen.",
  },
  {
    q: "Welche Versicherung brauche ich für den Mietwagen in den USA?",
    a: "Wichtig sind zwei Dinge: ein Schutz für Schäden am Mietwagen (LDW oder CDW) und eine ausreichend hohe Haftpflicht. Die gesetzliche Mindesthaftpflicht kann in den USA niedrig sein, in Kalifornien zum Beispiel 30.000 $ für Personenschäden einer Person. Prüfen Sie deshalb, ob eine Zusatz-Haftpflicht mit höherer Deckung enthalten ist.",
  },
  {
    q: "Wie viel kosten die Flughafengebühren beim Mietwagen?",
    a: `An den Flughäfen unserer deutschen Übersicht machen Konzessionsgebühr und Facility Charge bei 50 $ pro Tag ${WEEK_MIN} bis ${WEEK_MAX} pro Woche aus, vor Steuern. Eine Station in der Stadt berechnet diese Gebühren nicht.`,
  },
];

export default function GermanTips() {
  const url = `${SITE.domain}/de/mietwagen-usa-tipps`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name: TITLE, inLanguage: "de" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Mietwagen USA", item: `${SITE.domain}/de` },
          { "@type": "ListItem", position: 2, name: "Tipps", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: "de",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        <nav aria-label="Brotkrumen" className="crumb">
          <Link href="/de">Mietwagen USA</Link> › <span aria-current="page">Tipps</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 20 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h1>Mietwagen in den USA: Kosten, Versicherung und Maut</h1>
          <p className="lead">
            Was Sie für die Anmietung brauchen, welche Posten zum Grundpreis dazukommen und wo sich Kosten vermeiden lassen. Zu jeder
            Regel steht die Quelle dabei.
          </p>
          <p className="faint" style={{ marginTop: 10 }}>
            Stand: {CHECKED}. Bedingungen ändern sich; maßgeblich sind die Bedingungen Ihrer Buchung.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Führerschein und Mindestalter</h2>
          <p className="muted">
            Den deutschen Führerschein brauchen Sie auf jeden Fall. Der ADAC empfiehlt zusätzlich den internationalen Führerschein; er
            gilt nur zusammen mit dem deutschen.
            <Src href={SRC.adacUsa}>ADAC, USA: Fahrzeug</Src>
          </p>
          <p className="muted">
            Bei Hertz liegt das Mindestalter an den meisten Stationen in den USA bei 20 Jahren, in Michigan und New York bei 18. Unter 25
            kommt eine Gebühr für junge Fahrer dazu, deren Höhe je nach Station verschieden ist.
            <Src href={SRC.hertzYoung}>Hertz, Young Renters</Src>{" "}
            <a href="/car-rental-under-25" hrefLang="en" lang="en">Under-25 fees by company (English)</a>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Kreditkarte und Kaution</h2>
          <p className="muted">
            Planen Sie eine Karte auf den Namen des Hauptfahrers ein, am sichersten eine Kreditkarte. Hertz verlangt eine Karte auf den eigenen Namen des Mieters
            und kann bis zu 500 $ zusätzlich zu den erwarteten Mietkosten auf der Karte blockieren.
            <Src href={SRC.hertzCards}>Hertz, Credit and Debit Cards</Src>
          </p>
          <p className="muted">
            Bei Buchungen über den ADAC wird die Kaution per Kreditkarte auf den Namen des Fahrers hinterlegt. EC-Karte, Bargeld sowie
            Prepaid- und Debitkarten sind dort ausgeschlossen.
            <Src href={SRC.adacFaq}>ADAC Autovermietung, häufige Fragen</Src>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Versicherung: Schäden am Auto und Haftpflicht</h2>
          <h3 style={{ marginTop: 16 }}>Schäden am Mietwagen (LDW oder CDW)</h3>
          <p className="muted">
            Die Loss Damage Waiver (LDW) ist streng genommen keine Versicherung: Der Vermieter verzichtet darauf, Sie für Schäden am Auto
            haftbar zu machen. So beschreibt es Hertz. Bei anderen Vermietern kann ein ähnlicher Schutz Collision Damage Waiver (CDW) heißen; was er abdeckt, steht in den Bedingungen.
            <Src href={SRC.hertzProtect}>Hertz, Optional Protection Plans</Src>
          </p>
          <h3 style={{ marginTop: 16 }}>Haftpflicht</h3>
          <p className="muted">
            Die gesetzliche Mindesthaftpflicht kann in den USA niedrig sein. In Kalifornien sind es 30.000 $ für Personenschäden einer Person,
            60.000 $ für mehrere Personen und 15.000 $ für Sachschäden.
            <Src href={SRC.caDmv}>California DMV, Insurance Requirements</Src>
          </p>
          <p className="muted">
            Achten Sie deshalb bei jedem Angebot darauf, ob eine Zusatz-Haftpflicht mit höherer Deckungssumme enthalten ist; bei Hertz
            heißt sie Liability Insurance Supplement (LIS). Steht dazu nichts im Angebot, fragen Sie vor der Buchung nach.
            <Src href={SRC.hertzProtect}>Hertz, Optional Protection Plans</Src>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Flughafengebühren und Steuern</h2>
          <p className="muted">
            Am Flughafen kommen eine Konzessionsgebühr (ein Prozentsatz des Grundpreises) und meist eine Customer Facility Charge pro
            Tag dazu. An den {DE_SLUGS.length} Flughäfen unserer Übersicht sind das bei 50&nbsp;$ pro Tag {WEEK_MIN} bis {WEEK_MAX} pro
            Woche, vor Steuern. Eine Station in der Stadt berechnet diese Gebühren nicht. In Angeboten stehen sie oft getrennt unter
            „Taxes and Fees“.{" "}
            <Link href="/de#flughaefen">Gebühren pro Flughafen mit Quelle</Link>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Maut mit dem Mietwagen</h2>
          <p className="muted">
            Viele Mautstraßen sind bargeldlos und rechnen per Transponder oder Kennzeichen ab. Die Mautprogramme der Vermieter kosten
            meist eine Gebühr zusätzlich zur Maut. Laut AAA (März 2026) berechnet Avis rund 6,95 $ für jeden Tag, an dem Maut anfällt,
            höchstens rund 34,95 $ pro Miete. Pauschalprogramme kosten dagegen meist eine feste Gebühr für jeden Miettag, auch ohne Maut.
            Die aktuellen Bedingungen stehen beim Vermieter.
            <Src href={SRC.aaaTolls}>AAA, How to Avoid Hidden Toll Fees When Renting a Car</Src>
          </p>
          <p className="muted">
            Welche Mautstraßen es rund um einen Flughafen gibt und wie dort abgerechnet wird, steht auf der jeweiligen Flughafenseite,
            etwa für <Link href="/de/mietwagen/miami">Miami</Link>, <Link href="/de/mietwagen/orlando">Orlando</Link> oder{" "}
            <Link href="/de/mietwagen/new-york-jfk">New York</Link>.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Tanken und Rückgabe</h2>
          <p className="muted">
            Benzin wird in Gallonen verkauft, eine Gallone sind 3,785 Liter. Bringen Sie das Auto voll zurück: Tankt der Vermieter nach,
            berechnet er seinen eigenen Preis, bei Enterprise nach eigener Angabe meist über dem Preis an der Tankstelle.
            <Src href={SRC.enterpriseFuel}>Enterprise, Fueling FAQ</Src>
          </p>
          <p className="muted">
            Eine vorab gekaufte Tankfüllung lohnt sich nur, wenn Sie den Tank fast leer zurückgeben. Bei Hertz gibt es für nicht
            verbrauchtes Benzin kein Geld zurück.
            <Src href={SRC.hertzFuel}>Hertz, Fuel Purchase Option</Src>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Einwegmiete und Tempolimits</h2>
          <p className="muted">
            Geben Sie das Auto an einem anderen Ort ab, können Gebühren für die Einwegmiete anfallen. Beim ADAC werden sie während der Buchung ausgewiesen.
            <Src href={SRC.adacFaq}>ADAC Autovermietung, häufige Fragen</Src>
          </p>
          <p className="muted">
            Tempolimits legen Bundesstaaten und Kommunen fest, angegeben in Meilen pro Stunde. Laut ADAC typisch: innerorts 25 bis 35 mph
            (40 bis 56 km/h), auf Landstraßen 55 mph (89 km/h), auf Interstates meist 65 bis 80 mph (105 bis 129 km/h).
            <Src href={SRC.adacUsa}>ADAC, USA: Fahrzeug</Src>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Häufige Fragen</h2>
          {FAQ.map((f) => (
            <details className="faq" key={f.q}>
              <summary>{f.q}</summary>
              <p className="muted" style={{ margin: 0 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
