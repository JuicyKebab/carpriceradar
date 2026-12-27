import Link from "next/link";
import "./globals.css";
import "./_dose/site.css";
import { fontClasses } from "./fonts";

// With two root layouts, (en) and (de), there is no single layout to build a
// 404 for unmatched URLs from, so Next renders this page directly. It brings
// its own <html>, styles and fonts. notFound() inside a route still uses the
// not-found.js of that language's group.
export const metadata = {
  title: "Page not found | CarPriceRadar",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <main>
          <section className="hero">
            <div className="wrap">
              <p className="eyebrow">Error 404</p>
              <h1>We couldn&apos;t find that page</h1>
              <p className="lead">
                The link may be old, or the airport may have moved to a new address.
                Every airport we cover is listed on the airports page.
              </p>
              <div className="hero-ctas">
                <Link href="/car-rental" className="btn">All airports</Link>
                <Link href="/" className="btn ghost">Back to the homepage</Link>
                <Link href="/de" className="btn ghost" hrefLang="de" lang="de">Auf Deutsch</Link>
                <Link href="/es" className="btn ghost" hrefLang="es" lang="es">En español</Link>
              </div>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
