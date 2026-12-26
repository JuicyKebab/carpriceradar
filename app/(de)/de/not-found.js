import Link from "next/link";

export const metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function NichtGefunden() {
  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Fehler 404</p>
          <h1>Diese Seite gibt es nicht</h1>
          <p className="lead">Der Link ist vielleicht veraltet. Alle Flughäfen der deutschen Übersicht finden Sie auf der Startseite.</p>
          <div className="hero-ctas">
            <Link href="/de" className="btn">Zur Übersicht</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
