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

// Links to the sister site GBScout (travel eSIM price comparison). Only for airports outside the
// US: our US pages mostly serve domestic travellers, who have no use for a travel eSIM.
const GBSCOUT = "https://gbscout.com/esim/";

const COUNTRY_TO_GBSCOUT = {
  AE: "uae",
  ES: "spain",
  FR: "france",
  GB: "united-kingdom",
  IE: "ireland",
  IS: "iceland",
  IT: "italy",
  MX: "mexico",
  NZ: "new-zealand",
  PT: "portugal",
};

// GBScout eSIM page for the country of one of our airports, or null.
export function esimLink(airport) {
  const slug = COUNTRY_TO_GBSCOUT[airport.countryCode];
  if (!slug) return null;
  const q = new URLSearchParams({ utm_source: "carpriceradar", utm_medium: "crosssite", utm_campaign: `airport-${airport.slug}` });
  return `${GBSCOUT}${slug}?${q.toString()}`;
}

// AmIOwed delay page for one of our airports, or null.
export function delayStatsLink(airportSlug) {
  const slug = AIRPORT_TO_AMIOWED[airportSlug];
  if (!slug) return null;
  const q = new URLSearchParams({ utm_source: "carpriceradar", utm_medium: "crosssite", utm_campaign: `airport-${airportSlug}` });
  return `${AMIOWED}${slug}/?${q.toString()}`;
}
