import { ImageResponse } from "next/og";
import { getAirport } from "@/lib/airports";
import { SITE } from "@/lib/site";
import { DE_SLUGS, AIRPORTS_DE } from "@/lib/de/airportsDe";

export const alt = "Mietwagen am US-Flughafen: Gebühren und Abholung";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// One static card per German airport page. A file here (not only
// openGraph in the page metadata) because a page's openGraph object would
// otherwise drop the image inherited from /de.
export function generateStaticParams() {
  return DE_SLUGS.map((airport) => ({ airport }));
}

export default async function Image({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  const de = AIRPORTS_DE[slug];
  const heading = a && de ? `Mietwagen am Flughafen ${de.city} (${a.iata})` : "Mietwagen USA";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#faf7ef",
          color: "#0c1c16",
          borderTop: "24px solid #007948",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, color: "#005f3a", display: "flex" }}>{SITE.name}</div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, marginTop: 24, display: "flex" }}>{heading}</div>
        <div style={{ fontSize: 30, color: "#26342f", marginTop: 28, display: "flex" }}>
          Flughafengebühren mit Quelle und der Weg zum Mietwagen.
        </div>
      </div>
    ),
    { ...size }
  );
}
