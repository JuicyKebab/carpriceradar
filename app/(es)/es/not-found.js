import Link from "next/link";

export const metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
};

export default function NoEncontrada() {
  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Error 404</p>
          <h1>Esta página no existe</h1>
          <p className="lead">Puede que el enlace esté anticuado. Todos los aeropuertos de la versión en español están en la página de inicio.</p>
          <div className="hero-ctas">
            <Link href="/es" className="btn">Ir al resumen</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
