import Link from "next/link";
import { notFound } from "next/navigation";
import { getAirport } from "@/lib/airports";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { RENTAL_PICKUP } from "@/lib/rentalPickup";
import { RENTAL_DEPTH, DEPTH_CHECKED } from "@/lib/rentalDepth";
import { AIRPORT_DRIVES } from "@/lib/airportDrives";
import { SITE } from "@/lib/site";
import { feeSource } from "@/lib/feeSources";
import { airportLanguages } from "@/lib/langs";
import { ES_SLUGS, AIRPORTS_ES, PLACE_ES, MONTH_ES } from "@/lib/es/airportsEs";
import { buildFeeTableEs, feeShortEs, weekFeeEs, usd, feeAnswerEs, pricierAnswerEs } from "@/lib/es/fees";
import { dateEs, monthYearEs } from "@/lib/es/dates";
import BookCardEs from "@/app/components/BookCardEs";

// No dynamicParams = false: without an incremental cache, OpenNext on Workers
// throws NoFallbackError for it. Unknown slugs hit notFound() below instead.

export function generateStaticParams() {
  return ES_SLUGS.map((airport) => ({ airport }));
}

function pickupText(slug) {
  return AIRPORTS_ES[slug].pickup || RENTAL_PICKUP[slug]?.address || null;
}

function title(a, es) {
  const opts = [
    `Alquiler coche ${es.city} aeropuerto (${a.iata}): tasas y recogida`,
    `Alquiler de coche ${es.city} (${a.iata}): tasas y recogida`,
    `Alquiler de coche ${a.iata}: tasas del aeropuerto`,
  ];
  return opts.find((t) => t.length <= 60) || opts[opts.length - 1];
}

function description(a, es) {
  const f = feeShortEs(AIRPORT_FEES[a.slug]);
  const opts = [];
  if (f && !f.partial) opts.push(`Alquilar coche en el aeropuerto de ${es.city} (${a.iata}): tasas ${f.text}, cómo llegar al coche, peajes y devolución.`);
  opts.push(`Alquilar coche en el aeropuerto de ${es.city} (${a.iata}): dónde se recoge, qué tasas cobra el aeropuerto y qué hay que saber de los peajes.`);
  return opts.find((d) => d.length <= 155) || opts[opts.length - 1];
}

export async function generateMetadata({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  const es = AIRPORTS_ES[slug];
  if (!a || !es) return {};
  const t = title(a, es);
  return {
    title: { absolute: t },
    description: description(a, es),
    alternates: { canonical: `/es/alquiler-coche/${slug}`, languages: airportLanguages(slug) },
    openGraph: { title: `${t} | ${SITE.name}`, type: "article", locale: "es_ES" },
  };
}

function driveTimeEs(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

const kmEs = (km) => `${km.toLocaleString("es-ES")} km`;

export default async function SpanishAirportPage({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  const es = AIRPORTS_ES[slug];
  if (!a || !es) notFound();

  const fees = AIRPORT_FEES[slug];
  const feeTable = buildFeeTableEs(fees, slug, es.taxNote, es.feeNote);
  const short = feeShortEs(fees);
  const week = weekFeeEs(fees);
  const feeIsEstimate =
    (typeof fees?.concessionPct === "number" && feeSource(slug, "concession").kind === "estimate") ||
    ((typeof fees?.cfcPerDay === "number" || typeof fees?.cfcPerContract === "number") && feeSource(slug, "cfc").kind === "estimate");
  const pickup = RENTAL_PICKUP[slug];
  const pickupLine = pickupText(slug);
  const depth = RENTAL_DEPTH[slug];
  const brandUrl = Object.fromEntries((depth?.suppliers || []).map((s) => [s.brand.toLowerCase(), s.url]));
  const terminalUrl = depth?.terminals?.[0]?.url || pickup?.sourceUrl;
  const afterRules = [...new Set(es.hours.map((h) => h.after || null))];
  const afterShared = afterRules.length === 1 && afterRules[0] ? afterRules[0] : null;
  const afterColumn = !afterShared && afterRules.some(Boolean);
  const drivesData = AIRPORT_DRIVES[slug];
  const climate = drivesData?.climate;
  const drives = drivesData?.drives || [];
  const checked = dateEs(DEPTH_CHECKED.iso);
  const others = ES_SLUGS.filter((s) => s !== slug).map((s) => ({ slug: s, a: getAirport(s), es: AIRPORTS_ES[s] }));
  const weekText = week
    ? `Una semana a 50 $ al día cuesta en el ${a.iata} ${week.floor ? "al menos " : ""}${usd(week.amount)} más en tasas del aeropuerto, sin contar los impuestos.`
    : null;
  const feeAnswer = feeAnswerEs(fees, slug, a.iata);

  const faq = [
    pickupLine && {
      q: `¿Dónde se recoge el coche de alquiler en el aeropuerto de ${es.city} (${a.iata})?`,
      a: /^\d/.test(pickupLine)
        ? `Punto de recogida: ${pickupLine}. ${es.center.split(". ")[0].replace(/\.$/, "")}.`
        : es.center.split(". ").slice(0, 2).join(". ").replace(/\.?$/, "."),
    },
    feeAnswer && { q: `¿Es más caro alquilar un coche en el aeropuerto de ${es.city} que en la ciudad?`, a: pricierAnswerEs(fees, slug, a.iata) },
    feeAnswer && { q: `¿Qué tasas cobra el aeropuerto ${a.iata} por el alquiler de coche?`, a: feeAnswer },
    {
      q: "¿Están las tasas del aeropuerto incluidas en el precio?",
      a: "Depende de la oferta. Antes de reservar, compruebe en los detalles si los impuestos y las tasas del aeropuerto ya están en el precio (a menudo como «Taxes and Fees») o se cobran en el mostrador.",
    },
    es.season && { q: `¿Cuándo es más caro y cuándo más barato alquilar en el ${a.iata}?`, a: es.season },
  ].filter(Boolean);

  const url = `${SITE.domain}/es/alquiler-coche/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name: title(a, es), inLanguage: "es" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Alquiler de coche en EE. UU.", item: `${SITE.domain}/es` },
          { "@type": "ListItem", position: 2, name: `${es.city} (${a.iata})`, item: url },
        ],
      },
      ...(pickup?.address
        ? [
            {
              "@type": "Place",
              name: `Centro de alquiler de coches, ${es.name}`,
              address: { "@type": "PostalAddress", streetAddress: pickup.address, addressRegion: a.region, addressCountry: a.countryCode },
              containedInPlace: { "@type": "Airport", name: a.name, iataCode: a.iata },
              url: pickup.sourceUrl,
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        inLanguage: "es",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Ruta de navegación" className="crumb">
          <Link href="/es">Alquiler de coche en EE. UU.</Link> › <span aria-current="page">{es.city} ({a.iata})</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <div className="wrap">
          <h1>Alquiler de coche en el aeropuerto de {es.city} ({a.iata}): tasas y recogida</h1>
          <p className="lead">
            Dónde está el coche de alquiler en el {es.name}, qué añade el aeropuerto al precio y qué hay que saber de peajes y devolución.
          </p>
          <p className="faint" style={{ marginTop: 10 }}>
            {SITE.author.name ? `Elaborado por ${SITE.author.name} a partir de` : "Elaborado a partir de"} documentos de los aeropuertos, un
            estudio de la Tax Foundation y tarifarios publicados. Cada cifra indica su fuente. Tasas revisadas en{" "}
            {monthYearEs(SITE.feesReviewed)}; recogida y horarios, el <time dateTime={DEPTH_CHECKED.iso}>{checked}</time>.{" "}
            <a href={`/car-rental/${slug}`} hrefLang="en" lang="en">This page in English</a>
          </p>
          {(pickupLine || short) && (
            <div className="card" style={{ marginTop: 18, maxWidth: 680 }}>
              <dl className="info-list">
                {pickupLine && (
                  <div className="info-row">
                    <dt className="k">Recogida</dt>
                    <dd className="v">
                      {pickupLine} <a href="#recogida" className="faint">Cómo llegar</a>
                    </dd>
                  </div>
                )}
                {short && (
                  <div className="info-row">
                    <dt className="k">Tasas del aeropuerto</dt>
                    <dd className="v">
                      {feeIsEstimate ? "unos " : ""}
                      {short.text}
                      {short.partial ? " de Facility Charge, más otras tasas del aeropuerto" : ""}{" "}
                      <a href="#tasas" className="faint">Todas las tasas</a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
          <div className="hero-ctas" style={{ marginTop: 18 }}>
            <a href={`/go/dc?a=${slug}&p=es-top`} className="btn accent" rel="sponsored nofollow" target="_blank">
              Comparar precios en el {a.iata} con DiscoverCars &rarr;
            </a>
          </div>
        </div>
      </section>

      <section id="recogida">
        <div className="wrap">
          <div className="section-head"><h2>Recogida en el {a.iata}</h2></div>
          <div className="card">
            <p className="muted" style={{ marginTop: 0 }}>{es.center}</p>
            {es.terminals.length > 0 && (
              <dl className="info-list">
                {es.terminals.map((t) => (
                  <div className="info-row" key={t.terminal}>
                    <dt className="k">{t.terminal}</dt>
                    <dd className="v">
                      {t.where}.
                      {t.frequency && (
                        <>
                          <br />
                          <span className="faint">Frecuencia: {t.frequency}</span>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {terminalUrl && (
              <p className="faint" style={{ marginBottom: 0 }}>
                Fuente: <a href={terminalUrl} rel="noopener">web del aeropuerto</a> (en inglés)
              </p>
            )}
          </div>

          {es.hours.length > 0 && (
            <>
              <div className="section-head" style={{ marginTop: 28 }}>
                <h2>Empresas de alquiler en el {a.iata}: horarios</h2>
              </div>
              <div className="card" style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                  <thead>
                    <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border)" }}>
                      <th scope="col" style={{ padding: "8px 10px" }}>Empresa</th>
                      <th scope="col" style={{ padding: "8px 10px" }}>Horario</th>
                      {afterColumn && <th scope="col" style={{ padding: "8px 10px" }}>Devolución fuera de horario</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {es.hours.map((h) => (
                      <tr key={h.brand} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                        <th scope="row" style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600 }}>
                          {brandUrl[h.brand.toLowerCase()] ? <a href={brandUrl[h.brand.toLowerCase()]} rel="noopener">{h.brand}</a> : h.brand}
                        </th>
                        <td style={{ padding: "8px 10px" }}>{h.hours || "No indicado"}</td>
                        {afterColumn && <td style={{ padding: "8px 10px" }}>{h.after || "No indicado"}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {afterShared && (
                  <p className="muted" style={{ margin: "12px 10px 0" }}>
                    Devolución fuera de horario: {afterShared}.
                  </p>
                )}
              </div>
              <p className="faint" style={{ marginTop: 12 }}>
                De las webs del aeropuerto y de las empresas, a fecha de <time dateTime={DEPTH_CHECKED.iso}>{checked}</time>. En festivos y
                con poca antelación los horarios pueden cambiar; si llega tarde, revise su reserva.
              </p>
            </>
          )}
        </div>
      </section>

      {feeTable && (
        <section id="tasas">
          <div className="wrap">
            <div className="section-head"><h2>Tasas del aeropuerto en el {a.iata}</h2></div>
            <div className="card">
              <dl className="info-list">
                {feeTable.rows.map((r) => (
                  <div className="info-row" key={r.k}>
                    <dt className="k">{r.k}</dt>
                    <dd className="v">
                      {r.v}
                      {r.src && (
                        <>
                          <br />
                          <span className="faint">
                            Fuente: {r.src.url ? <a href={r.src.url} rel="noopener">{r.src.label}</a> : r.src.label}
                          </span>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
                {weekText && (
                  <div className="info-row">
                    <dt className="k">Una semana de alquiler</dt>
                    <dd className="v">{weekText}</dd>
                  </div>
                )}
                <div className="info-row">
                  <dt className="k">Oficina fuera del aeropuerto</dt>
                  <dd className="v">
                    Quien recoge en la ciudad no paga estas tasas del aeropuerto. Algunas oficinas fuera cobran una tasa propia más pequeña,
                    y antes hay que llegar hasta ellas.
                  </dd>
                </div>
              </dl>
              {feeTable.example && <p className="muted" style={{ marginBottom: 0 }}>{feeTable.example}</p>}
            </div>
            <p className="faint" style={{ marginTop: 12 }}>
              En Estados Unidos las tasas se suman al precio base y en la oferta suelen aparecer aparte, como «Taxes and Fees». Los valores
              con «unos» son cifras citadas a menudo que aún no hemos podido cotejar con el tarifario del aeropuerto.{" "}
              <a href={`/car-rental-fees/${slug}`} hrefLang="en" lang="en">Fee breakdown in English</a>
            </p>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Peajes y tráfico en {es.city}</h2></div>
          <div className="card">
            <p className="muted" style={{ margin: 0 }}>{es.driving}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Antes de reservar</h2></div>
          <div className="card">
            <dl className="info-list">
              <div className="info-row">
                <dt className="k">Empresas en el aeropuerto</dt>
                <dd className="v">{es.suppliers}</dd>
              </div>
              {es.season && (
                <div className="info-row">
                  <dt className="k">Temporada alta</dt>
                  <dd className="v">{es.season}</dd>
                </div>
              )}
              {es.tip && (
                <div className="info-row">
                  <dt className="k">Para ahorrar</dt>
                  <dd className="v">{es.tip}</dd>
                </div>
              )}
              <div className="info-row">
                <dt className="k">Devolución</dt>
                <dd className="v">
                  En el acceso, siga los carteles «Rental Car Return». La mayoría de las empresas recogen el coche donde lo entregaron, y a
                  la terminal se vuelve por el mismo camino. Repostar, entregar el coche y llegar a la terminal lleva más tiempo de lo que
                  parece.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {(drives.length > 0 || climate) && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>En coche desde {es.city}</h2></div>
            <div className="card">
              {climate && (
                <p className="muted" style={{ marginTop: 0 }}>
                  En {MONTH_ES[climate.hotMonth]} se alcanzan de día unos {climate.hotHigh}&nbsp;°C; en {MONTH_ES[climate.coldMonth]}, unos{" "}
                  {climate.coldHigh}&nbsp;°C.
                </p>
              )}
              {drives.length > 0 && (
                <dl className="info-list">
                  {drives.map((d) => (
                    <div className="info-row" key={d.to}>
                      <dt className="k">{PLACE_ES[d.to] || d.to}</dt>
                      <dd className="v">{kmEs(d.km)}, aprox. {driveTimeEs(d.mins)} en coche</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="faint" style={{ marginBottom: 0 }}>Tiempos sin atascos ni paradas, calculados con OSRM; temperaturas según Open-Meteo.</p>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <BookCardEs
            slug={slug}
            iata={a.iata}
            p="es-bottom"
            heading={`¿Alquilar un coche en el ${a.iata}?`}
            text={`Compare los precios actuales de las empresas del ${es.name} para sus fechas.`}
          />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Preguntas frecuentes sobre el alquiler en el {a.iata}</h2></div>
          {faq.map((f) => (
            <details className="faq" key={f.q}>
              <summary>{f.q}</summary>
              <p className="muted" style={{ margin: 0 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Otros aeropuertos de EE. UU.</h2></div>
          <div className="grid cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/es/alquiler-coche/${o.slug}`} className="card airport-card">
                <span className="iata">{o.a.iata}</span>
                <span className="city">{o.es.city}</span>
                <span className="country">{o.a.region}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
