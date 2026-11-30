// City-level enrichment that does not belong to any single airport, keyed by
// city slug (the metro slug — see lib/cities.js). Same pattern as
// lib/airportDetails.js: hand-researched, source-backed, any field optional.
//
// NO FABRICATION: every downtown pickup below is a real supplier branch whose
// exact street address was read this session from the supplier's own location
// page (primary source), cited inline. Branches that could only be confirmed
// via a third-party aggregator were left out, not guessed.
export const CITY_DETAILS = {
  "new-york": {
    // Real Manhattan rental branches — an alternative to the airport pickups for
    // travellers already in the city. Addresses verified from each supplier's
    // own location pages this session.
    downtownPickups: [
      {
        supplier: "Avis",
        area: "Lower Manhattan (Tribeca)",
        address: "120 Warren St (btwn Greenwich St & West St), New York, NY 10007",
        // src: https://www.avis.com/en/locations/nam/us/ny/new-york-city
        source: "https://www.avis.com/en/locations/nam/us/ny/new-york-city",
      },
      {
        supplier: "Avis",
        area: "Greenwich Village",
        address: "68 E 11th St (btwn University Pl & Broadway), New York, NY 10003",
        source: "https://www.avis.com/en/locations/nam/us/ny/new-york-city",
      },
      {
        supplier: "Avis",
        area: "Midtown West (Penn Station area)",
        address: "220 W 31st St (btwn 7th & 8th Ave), New York, NY 10001",
        source: "https://www.avis.com/en/locations/nam/us/ny/new-york-city",
      },
      {
        supplier: "Avis",
        area: "Midtown East (Grand Central area)",
        address: "225 E 43rd St (btwn 2nd & 3rd Ave), New York, NY 10017",
        source: "https://www.avis.com/en/locations/nam/us/ny/new-york-city",
      },
      {
        supplier: "Enterprise",
        area: "Upper East Side",
        address: "305 E 80th St, New York, NY 10075",
        // src: https://www.enterprise.com/en/car-rental-locations/us/ny/manhattan-upper-east-side-80th-st-24g4.html
        source:
          "https://www.enterprise.com/en/car-rental-locations/us/ny/manhattan-upper-east-side-80th-st-24g4.html",
      },
    ],
  },
};

export function getCityDetails(slug) {
  return CITY_DETAILS[slug] || null;
}
