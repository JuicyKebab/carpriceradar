import Link from "next/link";
import "../globals.css";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "../_dose/site.css";
import { SITE } from "@/lib/site";
import CookieConsent from "../components/CookieConsent";
import { fontClasses } from "../fonts";

// Root layout of the Spanish section (/es), so pages carry <html lang="es">
// and a Spanish header, footer and cookie banner.
export const metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name}: alquiler de coche en Estados Unidos, tasas de aeropuerto y recogida`,
    template: `%s | ${SITE.name}`,
  },
  openGraph: { siteName: SITE.name, type: "website", locale: "es_ES" },
  twitter: { card: "summary_large_image" },
};

function Header() {
  return (
    <header className="ds-nav">
      <div className="container ds-nav-in">
        <Link href="/es" className="ds-mark">
          <span className="ds-mark-dot" aria-hidden="true" />
          {SITE.name}
        </Link>
        <nav className="ds-nav-links" aria-label="Navegación principal">
          <Link href="/es#aeropuertos">Aeropuertos</Link>
          <Link href="/es#tasas" className="ds-nav-opt">Las tasas</Link>
          <a href="/" hrefLang="en" lang="en">English</a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="ds-foot">
      <div className="container">
        <p className="ds-foot-statement">
          Los precios se comparan en DiscoverCars. Nosotros aportamos lo que allí suele faltar: las tasas del aeropuerto con su fuente y
          el camino hasta el coche.
        </p>
        <p className="ds-foot-disclosure">
          Los enlaces de reserva llevan a nuestros socios, que pueden pagarnos una comisión. Su precio no cambia por ello.
        </p>
        <nav className="ds-foot-links" aria-label="Pie de página">
          <Link href="/es">Alquiler de coche en EE. UU.: aeropuertos</Link>
          <Link href="/es/privacidad">Privacidad</Link>
          <a href="/car-rental" hrefLang="en" lang="en">All airports (English)</a>
          <a href="/car-rental-fee-index" hrefLang="en" lang="en">Airport fee index (English)</a>
          <a href="/about" hrefLang="en" lang="en">About (English)</a>
          <a href="/disclosure" hrefLang="en" lang="en">Affiliate disclosure (English)</a>
          <a href="/terms" hrefLang="en" lang="en">Terms (English)</a>
        </nav>
        <p className="ds-foot-legal">© {"2026"} {SITE.name}</p>
      </div>
    </footer>
  );
}

export default function SpanishRootLayout({ children }) {
  return (
    <html lang="es" className={fontClasses}>
      <body>
        <a href="#main" className="skip-link">Ir al contenido</a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <CookieConsent lang="es" />
      </body>
    </html>
  );
}
