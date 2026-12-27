import Link from "next/link";
import { SITE } from "@/lib/site";
import { PRIVACY_LANGUAGES } from "@/lib/langs";

export const metadata = {
  title: "Privacy policy",
  description:
    "What CarPriceRadar does and does not collect. No accounts, no selling your data, minimal tracking.",
  alternates: {
    canonical: "/privacy",
    languages: PRIVACY_LANGUAGES,
  },
};

export default function Privacy() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Your data</p>
          <h1>Privacy policy</h1>
          <p className="lead">
            {SITE.name} is a price-tracking site, not a data business. Here is
            what that means for you.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2>No accounts, no personal data</h2>
          <p className="muted">
            You do not sign in to use {SITE.name}, and we do not ask for your
            name, email or payment details. We never see your booking; that
            happens entirely on the rental partner&apos;s own site.
          </p>

          <h2>The prices we store</h2>
          <p className="muted">
            We record car-rental prices per airport over time. That data is
            about rental rates, not about you. It builds a price history that
            is not shown on the site yet.
          </p>

          <h2>Booking links and partner cookies</h2>
          <p className="muted">
            When you click a booking link, you leave {SITE.name} for a partner
            such as Discover Cars. That partner may set a cookie so they can
            credit the referral to us if you book. That cookie and anything you
            do on their site are covered by their own privacy policy, not ours.
            See our <Link href="/disclosure">affiliate disclosure</Link> for how the
            referral works.
          </p>

          <h2>Analytics</h2>
          <p className="muted">
            Only if you choose "Accept all" or turn on analytics in the cookie
            preferences, the site loads Google Analytics 4. It then sets cookies
            whose names start with _ga and sends Google data about your visit:
            the pages you view, how you got here, your device and browser type,
            and an approximate location. Google Analytics 4 does not log or store
            full IP addresses. We use the reports only to see which pages are
            useful, and advertising features are turned off. The legal basis is
            your consent. Google Ireland Limited processes this data for us; it
            can be transferred to the United States under the EU-US Data Privacy
            Framework. You can withdraw consent at any time with the Cookies
            button at the bottom of every page; the _ga cookies are then removed.
            We do not sell or share any visitor data.
          </p>

          <h2>Changes and contact</h2>
          <p className="muted">
            If this policy changes, the updated version appears here. Questions
            about your privacy? Reach us via our <Link href="/about">about page</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
