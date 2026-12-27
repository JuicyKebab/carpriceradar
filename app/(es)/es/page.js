import Link from "next/link";
import { getAirport } from "@/lib/airports";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { feeSource } from "@/lib/feeSources";
import { SITE } from "@/lib/site";
import { ES_SLUGS, AIRPORTS_ES } from "@/lib/es/airportsEs";
import { pct, usd, weekFeeEs } from "@/lib/es/fees";
import { monthYearEs } from "@/lib/es/dates";

const TITLE = "Alquilar coche en Estados Unidos: tasas de aeropuerto";

export const metadata = {
  title: { absolute: `${TITLE} | ${SITE.name}` },
  description: `Alquiler de coche en Estados Unidos: tarifa de concesión y Facility Charge en ${ES_SLUGS.length} aeropuertos, con fuente, coste por semana y cómo llegar al coche.`,
  alternates: { canonical: "/es" },
  openGraph: { locale: "es_ES" },
};

const ROWS = ES_SLUGS.map((slug) => {
  const f = AIRPORT_FEES[slug];
  const est = (part) => feeSource(slug, part).kind === "estimate";
  return {
    slug,
    a: getAirport(slug),
    es: AIRPORTS_ES[slug],
    concession: typeof f?.concessionPct === "number" ? { v: pct(f.concessionPct), est: est("concession") } : null,
    cfc: f?.cfcNone
      ? { v: "ninguna", est: false }
      : typeof f?.cfcPerDay === "number"
        ? { v: `${usd(f.cfcPerDay)}/día${f.cfcCapDays ? `, máx. ${f.cfcCapDays} días` : ""}`, est: est("cfc") }
        : typeof f?.cfcPerContract === "number"
          ? { v: `${usd(f.cfcPerContract)} fijos`, est: est("cfc") }
          : null,
    week: weekFeeEs(f),
  };
}).sort((x, y) => (y.week?.amount ?? 0) - (x.week?.amount ?? 0));

const cell = { padding: "8px 10px" };
const WEEKS = ROWS.filter((r) => r.week && !r.week.floor).map((r) => r.week.amount);

const FAQ = [
  {
    q: "¿Es más caro alquilar un coche en el aeropuerto?",
    a: `Con el mismo precio base, sí. El aeropuerto añade una tarifa de concesión y casi siempre una Facility Charge que una oficina en la ciudad no cobra. Con 50 $ al día, en los aeropuertos de este resumen suponen de ${usd(Math.min(...WEEKS))} a ${usd(Math.max(...WEEKS))} por semana, antes de impuestos. Que la ciudad salga más barata depende de su precio base y de lo que cueste llegar a la oficina.`,
  },
  {
    q: "¿Están las tasas del aeropuerto incluidas en el precio?",
    a: "Depende de la oferta. En las ofertas de EE. UU. suelen aparecer aparte como «Taxes and Fees». Antes de reservar, compruebe si ya están en el precio o se cobran en el mostrador.",
  },
  {
    q: "¿Cómo se pagan los peajes con un coche de alquiler?",
    a: "Muchas autopistas de peaje en EE. UU. no aceptan efectivo. Los programas de peaje de las empresas de alquiler suelen cobrar una tarifa por día además del peaje; sin programa se cobra por matrícula, a menudo con un cargo de gestión. Lo que rige en cada aeropuerto está en su página.",
  },
];

export default function SpanishHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${SITE.domain}/es`, url: `${SITE.domain}/es`, name: TITLE, inLanguage: "es", isPartOf: { "@id": `${SITE.domain}/#site` } },
      {
        "@type": "FAQPage",
        inLanguage: "es",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Alquiler de coche en EE. UU.</p>
          <h1>Tasas de aeropuerto al alquilar un coche en Estados Unidos</h1>
          <p className="lead">
            Quien alquila un coche en un aeropuerto de Estados Unidos paga más que el precio base, porque el aeropuerto añade sus propias
            tasas. Aquí están para {ES_SLUGS.length} aeropuertos muy buscados desde España, con su fuente y el camino hasta el coche.
          </p>
          <p className="faint" style={{ marginTop: 10 }}>
            Tasas revisadas en {monthYearEs(SITE.feesReviewed)}.{" "}
            <a href="/car-rental-fee-index" hrefLang="en" lang="en">Every US airport in our fee index (English)</a>
          </p>
        </div>
      </section>

      <section id="aeropuertos" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><h2>{ES_SLUGS.length} aeropuertos comparados</h2></div>
          <div className="card" style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
              <caption className="faint" style={{ textAlign: "left", padding: "0 10px 10px" }}>
                Ordenados por las tasas del aeropuerto en una semana a 50&nbsp;$ al día, antes de impuestos.
              </caption>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border)" }}>
                  <th scope="col" style={cell}>Aeropuerto</th>
                  <th scope="col" style={cell}>Tarifa de concesión</th>
                  <th scope="col" style={cell}>Facility Charge</th>
                  <th scope="col" style={cell}>Una semana</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.slug} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                    <th scope="row" style={{ ...cell, textAlign: "left", fontWeight: 600 }}>
                      <Link href={`/es/alquiler-coche/${r.slug}`}>{r.es.city} ({r.a.iata})</Link>
                    </th>
                    <td style={{ ...cell, whiteSpace: "nowrap" }}>{r.concession ? `${r.concession.est ? "unos " : ""}${r.concession.v}` : "sin confirmar"}</td>
                    <td style={cell}>{r.cfc ? `${r.cfc.est ? "unos " : ""}${r.cfc.v}` : "sin confirmar"}</td>
                    <td style={{ ...cell, whiteSpace: "nowrap" }}>{r.week ? `${r.week.floor ? "mín. " : ""}${usd(r.week.amount)}` : "sin confirmar"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="faint" style={{ marginTop: 12 }}>
            «Unos»: cifra citada a menudo que aún no hemos cotejado con el tarifario del aeropuerto. «Mín.»: sin tarifa de concesión
            confirmada, la suma real es mayor. La fuente de cada cifra está en la página del aeropuerto.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Por qué estos {ES_SLUGS.length} aeropuertos</h2>
          <p className="muted">
            De las ciudades de Estados Unidos que medimos, son las seis con más búsquedas de alquiler de coche desde España: Miami, Los Ángeles, Nueva York,
            Orlando, San Francisco y Las Vegas. Para el resto de aeropuertos, el{" "}
            <a href="/car-rental-fee-index" hrefLang="en" lang="en">índice de tasas en inglés</a> recoge todos los que cubrimos.
          </p>
        </div>
      </section>

      <section id="tasas">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Las tasas, explicadas</h2>
          <h3 style={{ marginTop: 20 }}>Concession Recovery Fee (tarifa de concesión)</h3>
          <p className="muted">
            Las empresas de alquiler del aeropuerto le pagan una parte de sus ingresos como concesión y la recuperan con un porcentaje
            sobre su precio de alquiler.
          </p>
          <h3 style={{ marginTop: 20 }}>Customer Facility Charge</h3>
          <p className="muted">
            Un importe fijo, casi siempre por día de alquiler y a menudo con un máximo de días; en San Francisco, por alquiler. Con él el
            aeropuerto paga el centro de alquiler común y el tren o los autobuses hasta él. Nueva York JFK no aplica ninguna.
          </p>
          <h3 style={{ marginTop: 20 }}>Impuestos</h3>
          <p className="muted">
            Se suman los impuestos del estado y del municipio, y en algunos estados otros recargos. Esos impuestos se pagan también en la
            ciudad.
          </p>
          <h3 style={{ marginTop: 20 }}>Recoger fuera del aeropuerto</h3>
          <p className="muted">
            Una oficina en la ciudad no cobra la tarifa de concesión ni la Facility Charge. Algunas cobran una tasa propia más pequeña, y
            antes hay que llegar: con el autobús de la empresa o en taxi.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Preguntas frecuentes</h2>
          {FAQ.map((f) => (
            <details className="faq" key={f.q}>
              <summary>{f.q}</summary>
              <p className="muted" style={{ margin: 0 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Cómo ganamos dinero</h2>
          <p className="muted">
            Los enlaces de reserva llevan a DiscoverCars y a otros socios. Si reserva allí, recibimos una comisión; su precio no cambia y
            no añadimos nada. Las tasas de esta página salen de documentos de los aeropuertos y de resúmenes publicados, no de los socios.{" "}
            <a href="/disclosure" hrefLang="en" lang="en">Affiliate disclosure (English)</a>
          </p>
        </div>
      </section>
    </main>
  );
}
