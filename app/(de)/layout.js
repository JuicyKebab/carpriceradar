import Link from "next/link";
import "../globals.css";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "../_dose/site.css";
import { SITE } from "@/lib/site";
import CookieConsent from "../components/CookieConsent";
import { fontClasses } from "../fonts";

// Root layout of the German section (/de). A separate root layout so the page
// carries <html lang="de"> and a German header, footer and cookie banner.
export const metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name}: Mietwagen in den USA, Flughafengebühren und Abholung`,
    template: `%s | ${SITE.name}`,
  },
  openGraph: { siteName: SITE.name, type: "website", locale: "de_DE" },
  twitter: { card: "summary_large_image" },
};

function Header() {
  return (
    <header className="ds-nav">
      <div className="container ds-nav-in">
        <Link href="/de" className="ds-mark">
          <span className="ds-mark-dot" aria-hidden="true" />
          {SITE.name}
        </Link>
        <nav className="ds-nav-links" aria-label="Hauptnavigation">
          <Link href="/de#flughaefen" className="ds-nav-opt2">Flughäfen</Link>
          <Link href="/de#gebuehren" className="ds-nav-opt">Gebühren erklärt</Link>
          <Link href="/de/mietwagen-usa-tipps">Tipps</Link>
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
          Preise vergleichen Sie bei DiscoverCars. Von uns kommt, was dort meist fehlt: die Flughafengebühren mit Quelle und der Weg zum Mietwagen.
        </p>
        <p className="ds-foot-disclosure">
          Buchungslinks führen zu unseren Partnern, die uns eine Provision zahlen können. Ihr Preis ändert sich dadurch nicht.
        </p>
        <nav className="ds-foot-links" aria-label="Fußzeile">
          <Link href="/de">Mietwagen USA: Flughäfen</Link>
          <Link href="/de/datenschutz">Datenschutz</Link>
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

export default function GermanRootLayout({ children }) {
  return (
    <html lang="de" className={fontClasses}>
      <body>
        <a href="#main" className="skip-link">Zum Inhalt springen</a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <CookieConsent lang="de" />
      </body>
    </html>
  );
}
