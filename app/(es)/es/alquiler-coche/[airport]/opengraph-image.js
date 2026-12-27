import { ImageResponse } from "next/og";
import { getAirport } from "@/lib/airports";
import { SITE } from "@/lib/site";
import { ES_SLUGS, AIRPORTS_ES } from "@/lib/es/airportsEs";

export const alt = "Alquiler de coche en un aeropuerto de EE. UU.: tasas y recogida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// One static card per Spanish airport page; the page's openGraph object would
// otherwise drop the image inherited from /es.
export function generateStaticParams() {
  return ES_SLUGS.map((airport) => ({ airport }));
}

export default async function Image({ params }) {
  const { airport: slug } = await params;
  const a = getAirport(slug);
  const es = AIRPORTS_ES[slug];
  const heading = a && es ? `Alquiler de coche en el aeropuerto de ${es.city} (${a.iata})` : "Alquiler de coche en EE. UU.";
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
        <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, marginTop: 24, display: "flex" }}>{heading}</div>
        <div style={{ fontSize: 30, color: "#26342f", marginTop: 28, display: "flex" }}>
          Tasas del aeropuerto con su fuente y el camino hasta el coche.
        </div>
      </div>
    ),
    { ...size }
  );
}
