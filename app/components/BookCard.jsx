import AltPartners from "./AltPartners";

// Mid/bottom-page booking card: main DiscoverCars button plus the other partners.
// `p` is the placement tag logged by /go/ ("fees", "mid", "bottom").
export default function BookCard({ slug, iata, heading, text, p }) {
  const qs = `a=${slug}&p=${p}`;
  return (
    <div className="card">
      <div className="big" style={{ fontSize: "1.4rem" }}>{heading}</div>
      <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>{text}</p>
      <a href={`/go/dc?${qs}`} className="btn accent" rel="sponsored nofollow" target="_blank" style={{ marginTop: 12 }}>
        Compare live prices at {iata} &rarr; on DiscoverCars
      </a>
      <p className="faint" style={{ marginTop: 8, maxWidth: 560 }}>
        Free for you. Same price as booking direct. We only earn a commission if you book.
      </p>
      <AltPartners qs={qs} marginTop={12} />
    </div>
  );
}
