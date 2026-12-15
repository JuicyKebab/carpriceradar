// Links to the sister site AmIOwed (UK flight delay statistics and UK261/EU261 checker). Plain
// links with UTM tags so clicks show up in its analytics; not an affiliate redirect.
// Only UK airports that AmIOwed has a delay page for.
const AMIOWED = "https://amiowedcompensation.com/uk-airport-delays/";

const AIRPORT_TO_AMIOWED = {
  "london-heathrow": "heathrow",
  "london-gatwick": "gatwick",
  "london-stansted": "stansted",
  "london-luton": "luton",
  "london-city": "london-city",
  manchester: "manchester",
  edinburgh: "edinburgh",
};

// AmIOwed delay page for one of our airports, or null.
export function delayStatsLink(airportSlug) {
  const slug = AIRPORT_TO_AMIOWED[airportSlug];
  if (!slug) return null;
  const q = new URLSearchParams({ utm_source: "carpriceradar", utm_medium: "crosssite", utm_campaign: `airport-${airportSlug}` });
  return `${AMIOWED}${slug}/?${q.toString()}`;
}
