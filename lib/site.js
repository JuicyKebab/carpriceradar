export const SITE = {
  name: "CarPriceRadar",
  domain: "https://carpriceradar.com",
  tagline: "Compare airport car-rental prices before you book",
  // Short, human description reused in metadata + JSON-LD.
  description:
    "Airport car-rental fees and the pickup details (rental-center location, shuttle time, tolls) that catch travellers out, with a link to compare live prices on DiscoverCars.",
  // Price-history tracking is built but dormant until a live price feed exists
  // (Discover Cars API unlocks at ~50k visitors/month). Flip to true to show the
  // daily-trend module + populate it via the /api/snapshot cron.
  priceHistoryEnabled: false,
  // Author / E-E-A-T. Config-driven and empty-safe: the byline only renders when
  // `name` is non-empty. No invented surname or credentials — "independent builder"
  // is the honest role. Both fields are env-overridable.
  author: {
    name: (process.env.NEXT_PUBLIC_AUTHOR_NAME ?? "Anthony").trim(),
    role: (process.env.NEXT_PUBLIC_AUTHOR_ROLE ?? "independent builder").trim(),
  },
  // Honest, site-level granularity for "last reviewed". There is no per-airport
  // check date in the data, so we stamp the month the fee data was last reviewed
  // rather than fabricate a precise per-airport date. Env-overridable.
  feesReviewed: (process.env.NEXT_PUBLIC_FEES_REVIEWED ?? "November 2026").trim(),
  // Entity-profielen (sameAs) voor Organization-schema: komma-gescheiden URLs in env,
  // na aanmaken socials/Crunchbase/Product Hunt/etc. (AEO: entity + consensus).
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ||
    "https://github.com/JuicyKebab/carpriceradar,https://github.com/JuicyKebab/carpriceradar-mcp,https://www.instagram.com/carpriceradar/,https://www.facebook.com/profile.php?id=61595340780773"
  ).split(",").map((s) => s.trim()).filter(Boolean),
};
