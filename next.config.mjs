/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    const base = [
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    ];
    // No third-party scripts/analytics/external images on this site (self-hosted only).
    // 'unsafe-inline' is required: Next streams its RSC payload and hydration
    // bootstrap as inline <script> tags; without it the page never hydrates and the
    // price-alert form falls back to a native GET (verified in Chrome, 2026-12-03).
    const siteCsp =
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; " +
      "img-src 'self' data:; font-src 'self' data:; connect-src 'self'; " +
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
