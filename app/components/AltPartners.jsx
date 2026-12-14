import { activeTpPartners } from "@/lib/tpPartners";

// Secondary affiliate buttons under the main Discover Cars CTA. `qs` is the
// /go/ query string, e.g. "a=phoenix-sky-harbor" or "c=iceland&p=bottom".
export default function AltPartners({ qs, marginTop = 12 }) {
  if (!activeTpPartners.length) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop }}>
      {activeTpPartners.map((p) => (
        <a key={p.key} href={`/go/${p.key}?${qs}`} className="btn ghost" rel="sponsored nofollow" target="_blank">
          Also compare on {p.name}
        </a>
      ))}
    </div>
  );
}
