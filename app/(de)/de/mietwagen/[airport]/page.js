import Link from "next/link";
import { notFound } from "next/navigation";
import { getAirport } from "@/lib/airports";
import { AIRPORT_FEES } from "@/lib/airportDetails";
import { RENTAL_PICKUP } from "@/lib/rentalPickup";
import { RENTAL_DEPTH, DEPTH_CHECKED } from "@/lib/rentalDepth";
import { AIRPORT_DRIVES } from "@/lib/airportDrives";
import { SITE } from "@/lib/site";
import { feeSource } from "@/lib/feeSources";
import { DE_SLUGS, AIRPORTS_DE, PLACE_DE, MONTH_DE } from "@/lib/de/airportsDe";
import { buildFeeTableDe, feeShortDe, weekFeeDe, usd, pct, perDayFeeBite, feeAnswerDe } from "@/lib/de/fees";
import { dateDe, monthYearDe } from "@/lib/de/dates";
import BookCardDe from "@/app/components/BookCardDe";
import { airportLanguages } from "@/lib/langs";

// No dynamicParams = false: without an incremental cache, OpenNext on Workers
// throws NoFallbackError for it. Unknown slugs hit notFound() below instead.

export function generateStaticParams() {
  return DE_SLUGS.map((airport) => ({ airport }));
}

// Rank by daily fee bite on 50 $/day, within the German selection. Only
// airports with a known concession %, or a missing fee would look cheap.
const RANKED = DE_SLUGS.filter((slug) => typeof AIRPORT_FEES[slug]?.concessionPct === "number")
  .map((slug) => ({ slug, bite: perDayFeeBite(AIRPORT_FEES[slug]) }))
  .filter((r) => r.bite != null)
  .sort((x, y) => y.bite - x.bite);

function pickupText(slug) {
  return AIRPORTS_DE[slug].pickup || RENTAL_PICKUP[slug]?.address || RENTAL_PICKUP[slug]?.location || null;
}

function title(a, de) {
  const opts = [
    `Mietwagen ${de.city} Flughafen (${a.iata}): Gebühren & Abholung`,
    `Mietwagen ${de.city} (${a.iata}): Gebühren & Abholung`,
    `Mietwagen ${a.iata}: Flughafengebühren & Abholung`,
  ];
  return opts.find((t) => t.length <= 60) || opts[opts.length - 1];
}

function description(a, de) {
  const f = feeShortDe(AIRPORT_FEES[a.slug]);
  const p = RENTAL_PICKUP[a.slug]?.address;
  const opts = [];
  // German searchers use both "Mietwagen" and "Autovermietung"; the first option
  // that fits carries both.
  if (p && f && !f.partial) opts.push(`Autovermietung am Flughafen ${de.city}: Abholung ${p}, Gebühren ${f.text}. Mit Maut, Öffnungszeiten und Preisvergleich.`);
  if (f && !f.partial) opts.push(`Autovermietung am Flughafen ${de.city} (${a.iata}): Gebühren ${f.text}, Weg zum Mietwagen, Maut und Rückgabe.`);
  if (p && f && !f.partial) opts.push(`Mietwagen am Flughafen ${de.city}: Abholung ${p}, Gebühren ${f.text}. Mit Maut, Öffnungszeiten und Preisvergleich.`);
  if (f && !f.partial) opts.push(`Mietwagen am Flughafen ${de.city} (${a.iata}): Gebühren ${f.text}, so kommen Sie zum Mietwagenzentrum, dazu Maut und Rückgabe.`);
  opts.push(`Autovermietung am Flughafen ${de.city} (${a.iata}): wo Sie den Mietwagen abholen, welche Gebühren anfallen und was bei der Maut gilt.`);
  opts.push(`Mietwagen am Flughafen ${de.city} (${a.iata}): wo Sie das Auto abholen, welche Flughafengebühren anfallen und worauf Sie bei der Maut achten.`);
  return opts.find((d) => d.length <= 155) || opts[opts.length - 1];
}

export async function generateMetadata({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  const de = AIRPORTS_DE[slug];
  if (!a || !de) return {};
  const t = title(a, de);
  return {
    title: { absolute: t },
    description: description(a, de),
    alternates: {
      canonical: `/de/mietwagen/${slug}`,
      languages: airportLanguages(slug),
    },
    openGraph: { title: `${t} | ${SITE.name}`, type: "article", locale: "de_DE" },
  };
}

function driveTimeDe(mins) {
  if (mins < 60) return `${mins} Min.`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h} Std. ${m} Min.` : `${h} Std.`;
}

const kmDe = (km) => `${km.toLocaleString("de-DE")} km`;

// "Sind Mietwagen am Flughafen teurer?" is the question Google shows for every
// German airport rental search. Answered from the fee data only: no claims
// about base prices, which we do not track.
function pricierAnswer(fees, slug, iata, week) {
  const est = (part) => (feeSource(slug, part).kind === "estimate" ? "etwa " : "");
  const parts = [];
  if (typeof fees.concessionPct === "number") parts.push(`die Konzessionsgebühr (${est("concession")}${pct(fees.concessionPct)})`);
  if (typeof fees.cfcPerDay === "number") parts.push(`die Facility Charge (${est("cfc")}${usd(fees.cfcPerDay)} pro Tag${fees.cfcCapDays ? `, höchstens ${fees.cfcCapDays} Tage` : ""})`);
  if (typeof fees.cfcPerContract === "number") parts.push(`die Facility Charge (${est("cfc")}${usd(fees.cfcPerContract)} pro Anmietung)`);
  const which = parts.length ? parts.join(" und ") : "eigene Flughafengebühren";
  const weekPart = week
    ? ` Bei 50 $ pro Tag sind das für eine Woche ${week.floor ? "mindestens " : ""}${usd(week.amount)}.`
    : "";
  const verb = parts.length > 1 ? "kommen" : "kommt";
  const noConc = typeof fees.concessionPct !== "number" ? " Dazu kommt eine Konzessionsgebühr, für die wir keinen bestätigten Satz haben." : "";
  return `Bei gleichem Grundpreis ja: Am ${iata} ${verb} ${which} hinzu, die eine Station in der Stadt nicht berechnet.${weekPart}${noConc} Ob die Stadt am Ende günstiger ist, hängt vom Grundpreis dort ab und davon, was der Weg zur Station kostet.`;
}

export default async function GermanAirportPage({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  const de = AIRPORTS_DE[slug];
  if (!a || !de) notFound();

  const fees = AIRPORT_FEES[slug];
  const feeTable = buildFeeTableDe(fees, slug, de.taxNote, de.feeNote);
  const short = feeShortDe(fees);
  const week = weekFeeDe(fees);
  // "etwa" in the hero when any shown component is an estimate.
  const feeIsEstimate =
    (typeof fees?.concessionPct === "number" && feeSource(slug, "concession").kind === "estimate") ||
    ((typeof fees?.cfcPerDay === "number" || typeof fees?.cfcPerContract === "number") && feeSource(slug, "cfc").kind === "estimate");
  const rank = RANKED.findIndex((r) => r.slug === slug) + 1;
  const pickup = RENTAL_PICKUP[slug];
  const pickupLine = pickupText(slug);
  const depth = RENTAL_DEPTH[slug];
  const brandUrl = Object.fromEntries((depth?.suppliers || []).map((s) => [s.brand.toLowerCase(), s.url]));
  const terminalUrl = depth?.terminals?.[0]?.url || pickup?.sourceUrl;
  const afterRules = [...new Set(de.hours.map((h) => h.after || null))];
  const afterShared = afterRules.length === 1 && afterRules[0] ? afterRules[0] : null;
  const afterColumn = !afterShared && afterRules.some(Boolean);
  const drivesData = AIRPORT_DRIVES[slug];
  const climate = drivesData?.climate;
  const drives = drivesData?.drives || [];
  const checked = dateDe(DEPTH_CHECKED.iso);
  const others = DE_SLUGS.filter((s) => s !== slug).map((s) => ({ slug: s, a: getAirport(s), de: AIRPORTS_DE[s] }));
  const weekText = week
    ? `Eine Woche zu 50\u00a0$ pro Tag kostet am ${a.iata} ${week.floor ? "mindestens " : ""}${usd(week.amount)} mehr an Flughafengebühren, die Steuern nicht mitgerechnet.`
    : null;
  const feeAnswer = feeAnswerDe(fees, slug, a.iata);

  const faq = [
    pickupLine && {
      q: `Wo hole ich den Mietwagen am Flughafen ${de.city} (${a.iata}) ab?`,
      // An address gets the first sentence of the route; a described place gets the first two sentences, which already name it.
      a: /^\d/.test(pickupLine)
        ? `Abholort: ${pickupLine}. ${de.center.split(". ")[0].replace(/\.$/, "")}.`
        : de.center.split(". ").slice(0, 2).join(". ").replace(/\.?$/, "."),
    },
    feeAnswer && { q: `Sind Mietwagen am Flughafen ${de.city} teurer als in der Stadt?`, a: pricierAnswer(fees, slug, a.iata, week) },
    feeAnswer && { q: `Welche Flughafengebühren fallen am ${a.iata} an?`, a: feeAnswer },
    weekText && { q: `Was kosten die Flughafengebühren am ${a.iata} bei einer Woche Miete?`, a: weekText },
    {
      q: "Sind die Flughafengebühren im Mietpreis enthalten?",
      a: "Das hängt vom Angebot ab. Prüfen Sie vor der Buchung in den Angebotsdetails, ob Steuern und Flughafengebühren schon im Preis stecken (oft als „Taxes and Fees“ ausgewiesen) oder erst am Schalter berechnet werden.",
    },
    de.season && { q: `Wann ist ein Mietwagen am ${a.iata} am teuersten, wann am günstigsten?`, a: de.season },
  ].filter(Boolean);

  const url = `${SITE.domain}/de/mietwagen/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name: title(a, de), inLanguage: "de" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Mietwagen USA", item: `${SITE.domain}/de` },
          { "@type": "ListItem", position: 2, name: `${de.city} (${a.iata})`, item: url },
        ],
      },
      ...(pickup?.address
        ? [
            {
              "@type": "Place",
              name: `Mietwagenzentrum ${de.name}`,
              address: { "@type": "PostalAddress", streetAddress: pickup.address, addressRegion: a.region, addressCountry: a.countryCode },
              containedInPlace: { "@type": "Airport", name: a.name, iataCode: a.iata },
              url: pickup.sourceUrl,
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        inLanguage: "de",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="wrap">
        <nav aria-label="Brotkrumen" className="crumb">
          <Link href="/de">Mietwagen USA</Link> › <span aria-current="page">{de.city} ({a.iata})</span>
        </nav>
      </div>

      <section className="hero" style={{ paddingTop: 8, paddingBottom: 24 }}>
        <div className="wrap">
          <h1>Mietwagen am Flughafen {de.city} ({a.iata}): Gebühren und Abholung</h1>
          <p className="lead">
            Wo der Mietwagen am {de.name} steht, was der Flughafen auf den Mietpreis aufschlägt und was bei Maut und Rückgabe gilt.
          </p>
          <p className="faint" style={{ marginTop: 10 }}>
            {SITE.author.name ? `Zusammengestellt von ${SITE.author.name} aus` : "Zusammengestellt aus"} Unterlagen der Flughäfen, einer
            Studie der Tax Foundation und veröffentlichten Gebührenlisten. Bei jeder Zahl steht, woher sie kommt. Gebühren
            geprüft im {monthYearDe(SITE.feesReviewed)}, Abholung und Öffnungszeiten am <time dateTime={DEPTH_CHECKED.iso}>{checked}</time>.{" "}
            <a href={`/car-rental/${slug}`} hrefLang="en" lang="en">This page in English</a>
          </p>
          {(pickupLine || short) && (
            <div className="card" style={{ marginTop: 18, maxWidth: 680 }}>
              <dl className="info-list">
                {pickupLine && (
                  <div className="info-row">
                    <dt className="k">Abholung</dt>
                    <dd className="v">
                      {pickupLine} <a href="#abholung" className="faint">So kommen Sie hin</a>
                    </dd>
                  </div>
                )}
                {short && (
                  <div className="info-row">
                    <dt className="k">Flughafengebühren</dt>
                    <dd className="v">
                      {feeIsEstimate ? "etwa " : ""}
                      {short.text}
                      {short.partial ? " Facility Charge, dazu weitere Flughafengebühren" : ""}{" "}
                      <a href="#gebuehren" className="faint">Alle Gebühren</a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
          <div className="hero-ctas" style={{ marginTop: 18 }}>
            <a href={`/go/dc?a=${slug}&p=de-top`} className="btn accent" rel="sponsored nofollow" target="_blank">
              Preise am {a.iata} bei DiscoverCars vergleichen &rarr;
            </a>
          </div>
        </div>
      </section>

      <section id="abholung">
        <div className="wrap">
          <div className="section-head"><h2>Abholung am {a.iata}</h2></div>
          <div className="card">
            <p className="muted" style={{ marginTop: 0 }}>{de.center}</p>
            {de.terminals.length > 0 && (
              <dl className="info-list">
                {de.terminals.map((t) => (
                  <div className="info-row" key={t.terminal}>
                    <dt className="k">{t.terminal}</dt>
                    <dd className="v">
                      {t.where}.
                      {t.frequency && (
                        <>
                          <br />
                          <span className="faint">Takt: {t.frequency}</span>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {terminalUrl && (
              <p className="faint" style={{ marginBottom: 0 }}>
                Quelle: <a href={terminalUrl} rel="noopener">Website des Flughafens</a> (Englisch)
              </p>
            )}
          </div>

          {de.hours.length > 0 && (
            <>
              <div className="section-head" style={{ marginTop: 28 }}>
                <h2>Autovermietungen am {a.iata}: Öffnungszeiten</h2>
              </div>
              <div className="card" style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                  <thead>
                    <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border)" }}>
                      <th scope="col" style={{ padding: "8px 10px" }}>Anbieter</th>
                      <th scope="col" style={{ padding: "8px 10px" }}>Öffnungszeiten</th>
                      {afterColumn && <th scope="col" style={{ padding: "8px 10px" }}>Rückgabe außerhalb der Zeiten</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {de.hours.map((h) => (
                      <tr key={h.brand} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                        <th scope="row" style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600 }}>
                          {brandUrl[h.brand.toLowerCase()] ? <a href={brandUrl[h.brand.toLowerCase()]} rel="noopener">{h.brand}</a> : h.brand}
                        </th>
                        <td style={{ padding: "8px 10px", whiteSpace: (h.hours || "").length <= 24 ? "nowrap" : "normal" }}>
                          {h.hours || "Nicht angegeben"}
                        </td>
                        {afterColumn && <td style={{ padding: "8px 10px" }}>{h.after || "Nicht angegeben"}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {afterShared && (
                  <p className="muted" style={{ margin: "12px 10px 0" }}>
                    Rückgabe außerhalb der Öffnungszeiten: {afterShared}.
                  </p>
                )}
              </div>
              <p className="faint" style={{ marginTop: 12 }}>
                Von den Seiten des Flughafens und der Anbieter, Stand <time dateTime={DEPTH_CHECKED.iso}>{checked}</time>. An
                Feiertagen und kurzfristig können sich die Zeiten ändern; prüfen Sie bei später Ankunft Ihre Buchung.
              </p>
            </>
          )}
        </div>
      </section>

      {feeTable && (
        <section id="gebuehren">
          <div className="wrap">
            <div className="section-head"><h2>Flughafengebühren am {a.iata}</h2></div>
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
                            Quelle: {r.src.url ? <a href={r.src.url} rel="noopener">{r.src.label}</a> : r.src.label}
                          </span>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
                {weekText && (
                  <div className="info-row">
                    <dt className="k">Eine Woche Miete</dt>
                    <dd className="v">
                      {weekText}
                      {rank > 0 && (
                        <>
                          <br />
                          <span className="faint">
                            Platz {rank} von {RANKED.length} bei der Tagesgebühr unter den Flughäfen mit bekannter Konzessionsgebühr in unserer{" "}
                            <Link href="/de#flughaefen">deutschen Übersicht</Link>.
                          </span>
                        </>
                      )}
                    </dd>
                  </div>
                )}
                <div className="info-row">
                  <dt className="k">Station außerhalb des Flughafens</dt>
                  <dd className="v">
                    Wer in der Stadt abholt, zahlt diese Flughafengebühren nicht. Manche Stationen außerhalb verlangen eine kleinere
                    eigene Gebühr, und Sie müssen erst dorthin kommen.
                  </dd>
                </div>
              </dl>
              {feeTable.example && <p className="muted" style={{ marginBottom: 0 }}>{feeTable.example}</p>}
            </div>
            <p className="faint" style={{ marginTop: 12 }}>
              Die Gebühren kommen in den USA auf den Grundpreis und stehen im Angebot oft getrennt unter „Taxes and Fees“. Werte mit
              „Etwa“ sind häufig genannte Zahlen, die wir noch nicht mit dem Gebührenplan des Flughafens abgleichen konnten.{" "}
              <a href={`/car-rental-fees/${slug}`} hrefLang="en" lang="en">Fee breakdown in English</a>
            </p>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Maut und Verkehr rund um {de.city}</h2></div>
          <div className="card">
            <p className="muted" style={{ margin: 0 }}>{de.driving}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Gut zu wissen vor der Buchung</h2></div>
          <div className="card">
            <dl className="info-list">
              <div className="info-row">
                <dt className="k">Anbieter vor Ort</dt>
                <dd className="v">{de.suppliers}</dd>
              </div>
              {de.season && (
                <div className="info-row">
                  <dt className="k">Hauptsaison</dt>
                  <dd className="v">{de.season}</dd>
                </div>
              )}
              {de.tip && (
                <div className="info-row">
                  <dt className="k">Spartipp</dt>
                  <dd className="v">{de.tip}</dd>
                </div>
              )}
              <div className="info-row">
                <dt className="k">Rückgabe</dt>
                <dd className="v">
                  Folgen Sie auf der Zufahrt den Schildern „Rental Car Return“. Die meisten Anbieter nehmen das Auto dort zurück, wo Sie
                  es abgeholt haben, und zum Terminal geht es auf demselben Weg zurück. Tanken, Übergabe und der Weg zum Terminal
                  brauchen zusammen mehr Zeit, als man denkt.
                </dd>
              </div>
              <div className="info-row">
                <dt className="k">Führerschein, Kreditkarte, Versicherung</dt>
                <dd className="v">
                  Was Sie für die Anmietung in den USA brauchen, steht in unseren{" "}
                  <Link href="/de/mietwagen-usa-tipps">Tipps zum Mietwagen in den USA</Link>.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {(drives.length > 0 || climate) && (
        <section>
          <div className="wrap">
            <div className="section-head"><h2>Mit dem Auto ab {de.city}</h2></div>
            <div className="card">
              {climate && (
                <p className="muted" style={{ marginTop: 0 }}>
                  Im {MONTH_DE[climate.hotMonth]} werden es tagsüber um {climate.hotHigh}&nbsp;°C, im {MONTH_DE[climate.coldMonth]} um{" "}
                  {climate.coldHigh}&nbsp;°C.
                </p>
              )}
              {drives.length > 0 && (
                <dl className="info-list">
                  {drives.map((d) => (
                    <div className="info-row" key={d.to}>
                      <dt className="k">{PLACE_DE[d.to] || d.to}</dt>
                      <dd className="v">{kmDe(d.km)}, etwa {driveTimeDe(d.mins)} mit dem Auto</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="faint" style={{ marginBottom: 0 }}>Fahrzeiten ohne Stau und Pausen, berechnet mit OSRM; Temperaturen nach Open-Meteo.</p>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <BookCardDe
            slug={slug}
            iata={a.iata}
            p="de-bottom"
            heading={`Mietwagen am ${a.iata} buchen?`}
            text={`Vergleichen Sie die aktuellen Preise der Anbieter am ${de.name} für Ihre Reisedaten.`}
          />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>Häufige Fragen zum Mietwagen am {a.iata}</h2></div>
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
          <div className="section-head"><h2>Weitere Flughäfen in den USA</h2></div>
          <div className="grid cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/de/mietwagen/${o.slug}`} className="card airport-card">
                <span className="iata">{o.a.iata}</span>
                <span className="city">{o.de.city}</span>
                <span className="country">{o.a.region}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
