import Link from "next/link";
import { READY_COUNTRIES } from "@/lib/countries";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Car rental guides by country: rules, tolls and insurance",
  description:
    "Car rental guides by country: licence and age rules, tolls, insurance and deposits, checked against official sources, for Europe, the UAE, Mexico, Hawaii and New Zealand.",
  alternates: { canonical: "/rent-a-car" },
};

export default function CountryGuidesHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
      { "@type": "ListItem", position: 2, name: "Country guides", item: `${SITE.domain}/rent-a-car` },
    ],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb">
            <Link href="/">Home</Link> › <span aria-current="page">Country guides</span>
          </nav>
          <p className="eyebrow">Country guides</p>
          <h1>Car rental guides by country</h1>
          <p className="lead">
            What you need to rent a car in each country: licence and age rules, tolls,
            insurance, deposits and the charges that get added at the counter. Each
            guide lists its sources and the date we last checked them.
          </p>
        </div>
      </section>
      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="grid cols-3">
            {READY_COUNTRIES.map((c) => (
              <Link key={c.slug} href={`/rent-a-car/${c.slug}`} className="card">
                <div className="big" style={{ fontSize: "1.2rem" }}>Renting a car in {c.name}</div>
                <p style={{ marginTop: 6 }}>{c.metaDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
