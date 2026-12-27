/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // proxy.js strips the trailing slash and the www host in one 301, so a URL
  // like www.../path/ needs one hop instead of a 308 followed by a 301.
  skipTrailingSlashRedirect: true,
  // Two root layouts ((en) and (de)) need global-not-found.js for unmatched URLs.
  experimental: { globalNotFound: true },
  // Metadata images inside the (en) route group get a hashed URL. Keep the old
  // un-hashed URLs working for social previews cached before the move. The
  // hash follows the file path, so it stays the same until the files move;
  // check `next build` output for the current names if they ever do.
  async redirects() {
    return [
      { source: "/opengraph-image", destination: "/opengraph-image-35z9bs", permanent: true },
      { source: "/car-rental/:airport/opengraph-image", destination: "/car-rental/:airport/opengraph-image-1wc8v8", permanent: true },
    ];
  },
  async headers() {
    const base = [
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    ];
    // Only third party: Google Analytics, loaded after cookie consent (see CookieConsent.jsx).
    // 'unsafe-inline' is required: Next streams its RSC payload and hydration
    // bootstrap as inline <script> tags; without it the page never hydrates and the
    // price-alert form falls back to a native GET (verified in Chrome, 2026-12-03).
    const siteCsp =
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; " +
      "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com; font-src 'self' data:; " +
      "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; " +
      "base-uri 'self'; form-action 'self'; frame-ancestors 'self';";
    return [
      {
        // Everything except the embeddable widgets keeps the frame lock + full CSP.
        source: "/((?!embed/).*)",
        headers: [
          ...base,
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: siteCsp },
        ],
      },
      {
        // The /embed/* widgets are meant to be iframed on third-party sites,
        // so no X-Frame-Options; frame-ancestors * allows any host to embed them.
        source: "/embed/:path*",
        headers: [...base, { key: "Content-Security-Policy", value: "frame-ancestors *" }],
      },
    ];
  },
};

export default nextConfig;

// Lets `next dev` use the Cloudflare Workers runtime + bindings locally.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
