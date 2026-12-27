import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";
import { DE_SLUGS } from "@/lib/de/airportsDe";

export const alt = `${SITE.name}: Mietwagen in den USA, Flughafengebühren und Abholung`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded default social card, Dose colours (Hallmark theme; hex equivalents of
// the OKLCH tokens in app/_dose/tokens.css, since next/og cannot read CSS vars). Statically generated at build (no request-time
// data), so it ships as a cached static asset — no edge runtime needed.
export default function Image() {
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
        <div style={{ fontSize: 34, fontWeight: 700, color: "#005f3a", display: "flex" }}>
          {SITE.name}
        </div>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, marginTop: 24, display: "flex" }}>
          Mietwagen USA: Flughafengebühren
        </div>
        <div style={{ fontSize: 30, color: "#26342f", marginTop: 28, display: "flex" }}>
          Gebühren und Abholung an {DE_SLUGS.length} Flughäfen, vor der Buchung.
        </div>
      </div>
    ),
    { ...size }
  );
}
