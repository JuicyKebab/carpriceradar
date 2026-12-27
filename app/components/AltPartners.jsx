import { activeTpPartners } from "@/lib/tpPartners";

// Secondary affiliate buttons under the main Discover Cars CTA. `qs` is the
// /go/ query string, e.g. "a=phoenix-sky-harbor" or "c=iceland&p=bottom".
// lang "de" or "es" swaps the button and disclosure text for that section.
export default function AltPartners({ qs, marginTop = 12, lang = "en" }) {
  if (!activeTpPartners.length) return null;
  const de = lang === "de";
  const es = lang === "es";
  const label = (p) =>
    de
      ? p.key === "wp" ? "Oder einen Flughafentransfer bei Welcome Pickups buchen" : `Auch bei ${p.name} vergleichen`
      : es
        ? p.key === "wp" ? "O reservar un traslado con Welcome Pickups" : `Comparar también en ${p.name}`
        : p.label;
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop }}>
        {activeTpPartners.map((p) => (
          <a key={p.key} href={`/go/${p.key}?${qs}`} className="btn ghost" rel="sponsored nofollow" target="_blank">
            {label(p)}
          </a>
        ))}
      </div>
      <p className="faint" style={{ marginTop: 8 }}>
        {de
          ? "Weitere Partner: Wenn Sie über diese Links buchen, erhalten wir unter Umständen eine Provision. Preise und Bedingungen legen die Partner fest."
          : es
            ? "Otros socios: si reserva a través de estos enlaces, podemos recibir una comisión. Los precios y las condiciones son suyos."
            : "Other partners: we may earn a commission if you book through these links. Prices and terms are theirs."}
      </p>
    </>
  );
}
