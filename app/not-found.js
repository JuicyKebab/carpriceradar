import Link from "next/link";

// 404 in the Dose theme. The root layout supplies the nav and footer; the
// site-wide classes (.hero, .wrap, .btn) come from app/_dose/site.css.
export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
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
          </div>
        </div>
      </section>
    </main>
  );
}
