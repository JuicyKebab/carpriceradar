import AltPartners from "./AltPartners";

// Spanish booking card for the /es section. `p` is the /go/ placement tag
// ("es-top", "es-bottom"), so Spanish clicks show up separately.
export default function BookCardEs({ slug, iata, heading, text, p }) {
  const qs = `a=${slug}&p=${p}`;
  return (
    <div className="card">
      <div className="big" style={{ fontSize: "1.4rem" }}>{heading}</div>
      <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>{text}</p>
      <a href={`/go/dc?${qs}`} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 12 }}>
        Comparar precios en el {iata} con DiscoverCars &rarr;
      </a>
      <p className="faint" style={{ marginTop: 8, maxWidth: 560 }}>
        Gratis para usted, no añadimos nada al precio. Solo recibimos una comisión si reserva.
      </p>
      <AltPartners qs={qs} marginTop={12} lang="es" />
    </div>
  );
}
