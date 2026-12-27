import Link from "next/link";
import "../globals.css";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "../_dose/site.css";
import { SITE } from "@/lib/site";
import CookieConsent from "../components/CookieConsent";
import { fontClasses } from "../fonts";


export const metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name}: ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

function Header() {
  return (
    <header className="ds-nav">
      <div className="container ds-nav-in">
        <Link href="/" className="ds-mark">
          <span className="ds-mark-dot" aria-hidden="true" />
          {SITE.name}
        </Link>
        <nav className="ds-nav-links" aria-label="Primary">
          <Link href="/car-rental">Airports</Link>
          <Link href="/rent-a-car">Country guides</Link>
          <Link href="/how-it-works">How it works</Link>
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
          Live prices open on DiscoverCars. We add the airport pickup detail other sites skip.
        </p>
        <p className="ds-foot-disclosure">
          Booking links go to our partners, who may pay us a
          commission. It never changes the price you pay.
        </p>
        <nav className="ds-foot-links" aria-label="Footer">
          <Link href="/car-rental">All airports</Link>
          <Link href="/car-rental#by-city">Car rental by city</Link>
          <Link href="/rent-a-car">Car rental guides by country</Link>
          <Link href="/car-rental-fees">Airport fees compared</Link>
          <Link href="/car-rental-fee-index">Airport fee index</Link>
          <Link href="/car-rental-vs-turo">Car rental vs Turo</Link>
          <Link href="/car-rental-under-25">Under-25 car rental fees</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/about">About</Link>
          <Link href="/disclosure">Affiliate disclosure</Link>
          <Link href="/alternatives">Alternatives</Link>
          <Link href="/embed">Free tools</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="https://www.instagram.com/carpriceradar/" target="_blank" rel="me noopener">Instagram</a>
          <a href="https://www.facebook.com/profile.php?id=61595340780773" target="_blank" rel="me noopener">Facebook</a>
          <a href="https://github.com/JuicyKebab/carpriceradar-mcp" target="_blank" rel="noopener">GitHub</a>
          <Link href="/mcp-server">MCP server</Link>
          <a href="/de" hrefLang="de" lang="de">Mietwagen USA (Deutsch)</a>
          <a href="/es" hrefLang="es" lang="es">Alquiler de coche en EE. UU. (español)</a>
        </nav>
        <p className="ds-foot-legal">© {"2026"} {SITE.name}</p>
      </div>
    </footer>
  );
}

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.domain}/#org`,
      name: SITE.name,
      url: SITE.domain,
      description: SITE.description,
      email: "hello@carpriceradar.com",
      publishingPrinciples: `${SITE.domain}/about#editorial`,
      knowsAbout: ["airport car rental", "car hire", "rental car pickup", "car rental prices", "airport transport"],
      ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    },
    { "@type": "WebSite", "@id": `${SITE.domain}/#site`, name: SITE.name, url: SITE.domain, publisher: { "@id": `${SITE.domain}/#org` } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
