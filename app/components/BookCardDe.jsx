import AltPartners from "./AltPartners";

// German booking card for the /de section. `p` is the /go/ placement tag
// ("de-top", "de-fees", "de-bottom"), so German clicks show up separately.
export default function BookCardDe({ slug, iata, heading, text, p }) {
  const qs = `a=${slug}&p=${p}`;
  return (
    <div className="card">
      <div className="big" style={{ fontSize: "1.4rem" }}>{heading}</div>
      <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>{text}</p>
      <a href={`/go/dc?${qs}`} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 12 }}>
        Preise am {iata} bei DiscoverCars vergleichen &rarr;
      </a>
      <p className="faint" style={{ marginTop: 8, maxWidth: 560 }}>
        Kostenlos für Sie, wir schlagen nichts auf. Eine Provision erhalten wir nur, wenn Sie buchen.
      </p>
      <AltPartners qs={qs} marginTop={12} lang="de" />
    </div>
  );
}
