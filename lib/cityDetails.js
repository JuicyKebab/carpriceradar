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

  // --- Wave 3 metros. Every address below was read this session from the
  // supplier's OWN location page (cited). Branches confirmable only via a
  // third-party aggregator were omitted, not guessed.
  "los-angeles": {
    downtownPickups: [
      {
        supplier: "Avis",
        area: "Downtown LA (Financial District)",
        address: "888 S Figueroa St, Ste 130, Los Angeles, CA 90017",
        source: "https://www.avis.com/en/locations/nam/us/ca/los-angeles/la1",
      },
      {
        supplier: "Enterprise",
        area: "Downtown LA (Union Bank Plaza)",
        address: "445 S Figueroa St, Los Angeles, CA 90071",
        source:
          "https://www.enterprise.com/en/car-rental-locations/us/ca/downtown-los-angeles-union-bank-plaza-3217.html",
      },
      {
        supplier: "Enterprise",
        area: "Downtown LA (University Park)",
        address: "1944 S Figueroa St, Los Angeles, CA 90007",
        source:
          "https://www.enterprise.com/en/car-rental-locations/us/ca/downtown-los-angeles-university-park-3272.html",
      },
      {
        supplier: "Hertz",
        area: "Downtown LA (LA Grand / Financial District)",
        address: "333 S Figueroa St, Los Angeles, CA 90071",
        source:
          "https://www.hertz.co.uk/rentacar/car-hire/united_states/los_angeles_ca/laxc10",
      },
    ],
  },
  "san-francisco": {
    downtownPickups: [
      {
        supplier: "Avis",
        area: "Union Square",
        address: "675 Post St (btwn Jones & Taylor St), San Francisco, CA 94109",
        source: "https://www.avis.com/en/locations/nam/us/ca/san-francisco/sf1",
      },
      {
        supplier: "Enterprise",
        area: "Union Square",
        address: "233 Ellis St, San Francisco, CA 94102",
        source:
          "https://www.enterprise.com/en/car-rental-locations/us/ca/san-francisco-union-square-233g.html",
      },
      {
        supplier: "Hertz",
        area: "Downtown (O'Farrell St)",
        address: "550 O'Farrell St, San Francisco, CA 94102",
        source:
          "https://www.hertz.co.uk/rentacar/car-hire/united_states/san_francisco_ca/sfoc22",
      },
    ],
  },
  "washington": {
    downtownPickups: [
      {
        supplier: "Avis",
        area: "Downtown (Golden Triangle, L St NW)",
        address: "1908 L St NW, Washington, DC 20036",
        source: "https://www.avis.com/en/locations/nam/us/dc/washington/dc2",
      },
      {
        supplier: "Enterprise",
        area: "Downtown (14th St NW)",
        address: "1110 14th St NW, Washington, DC 20005",
        source:
          "https://www.enterprise.com/en/car-rental-locations/us/dc/downtown-washington-dc-1609.html",
      },
    ],
  },
  "chicago": {
    downtownPickups: [
      {
        supplier: "Avis",
        area: "Downtown Loop (Clark & Wacker)",
        address: "214 N Clark St, Chicago, IL 60601",
        source: "https://www.avis.com/en/locations/nam/us/il/chicago/ch1",
      },
      {
        supplier: "Enterprise",
        area: "Loop (Millennium Park)",
        address: "20 E Randolph St, 3rd Fl, Chicago, IL 60601",
        source:
          "https://www.enterprise.com/en/car-rental/locations/us/il/millennium-park-15kb.html",
      },
    ],
  },
  "miami": {
    downtownPickups: [
      {
        supplier: "Enterprise",
        area: "Brickell (Downtown Miami)",
        address: "1109 Brickell Ave, Miami, FL 33131",
        source:
          "https://www.enterprise.com/en/car-rental-locations/us/fl/downtown-miami-jw-marriott-hotel-41jd.html",
      },
      {
        supplier: "Avis",
        area: "Downtown Miami",
        address: "99 SE 2nd St (at SE 1st Ave), Miami, FL 33131",
        source: "https://www.avis.com/en/locations/us/fl/miami/m6i",
      },
      {
        supplier: "Avis",
        area: "Miami Beach",
        address: "6742 Collins Ave, Miami Beach, FL 33141",
        source: "https://www.avis.com/en/locations/us/fl/miami-beach/mab",
      },
    ],
  },
  "dallas": {
    downtownPickups: [
      {
        supplier: "Enterprise",
        area: "Downtown (Hyatt Regency)",
        address: "300 Reunion Blvd, Dallas, TX 75207",
        source:
          "https://www.enterprise.com/en/car-rental-locations/us/tx/downtown-hyatt-09hy.html",
      },
      {
        supplier: "Avis",
        area: "Downtown (Adolphus Hotel)",
        address: "1303 Commerce St, Dallas, TX 75202",
        source: "https://www.avis.com/en/locations/nam/us/tx/dallas/d5l",
      },
      {
        supplier: "Budget",
        area: "Downtown (Adolphus Hotel)",
        address: "1303 Commerce St, Dallas, TX 75202",
        source: "https://www.budget.com/en/locations/us/tx/dallas/dt6",
      },
    ],
  },
  "houston": {
    downtownPickups: [
      {
        supplier: "Avis",
        area: "Downtown (Fannin & Webster)",
        address: "1010 Webster St, Houston, TX 77002",
        source: "https://www.avis.com/en/locations/nam/us/tx/houston/wc6",
      },
      {
        supplier: "Hertz",
        area: "Downtown (Louisiana St)",
        address: "2120 Louisiana St, Houston, TX 77002",
        source:
          "https://www.hertz.co.uk/rentacar/car-hire/united_states/houston_tx/houc25",
      },
    ],
  },

  // --- Wave 4 metros (UK/EU). Every address read this session from the
  // supplier's OWN location page (cited). Branches confirmable only via a
  // third-party aggregator were omitted, not guessed. Rome has no downtown
  // block: its city page stays noindex while FCO is queued.
  "london": {
    downtownPickups: [
      {
        supplier: "Avis",
        area: "London Bridge / Tower Bridge",
        address: "46-50 Gainsford Street, London SE1 2NE",
        source:
          "https://www.avis.co.uk/drive-avis/car-hire-locations/europe/united-kingdom/england/london/london-bridge-station",
      },
      {
        supplier: "Enterprise",
        area: "Waterloo",
        address: "Upper Marsh, London SE1 7EQ",
        source:
          "https://www.enterprise.co.uk/en/car-hire-locations/uk/london-waterloo-u109.html",
      },
      {
        supplier: "Enterprise",
        area: "Waterloo (Southbank)",
        address: "2 Coin Street, London SE1 9NS",
        source:
          "https://www.enterprise.co.uk/en/car-hire-locations/uk/london-waterloo-southbank-u1h5.html",
      },
      {
        supplier: "Avis Prestige",
        area: "Kensington",
        address: "18 Petersham Mews, Kensington, London SW7 5NR",
        source:
          "https://www.avis.co.uk/drive-avis/car-hire-locations/europe/united-kingdom/england/london/london-prestige-kensington",
      },
    ],
  },
  "paris": {
    downtownPickups: [
      {
        supplier: "Hertz",
        area: "Montparnasse (14th)",
        address: "45 Avenue du Maine, 75014 Paris",
        source: "https://www.hertz.co.uk/p/car-hire/france/paris/montparnasse-avenue-du-maine",
      },
      {
        supplier: "Hertz",
        area: "Porte Maillot (17th)",
        address: "27 Place St. Ferdinand, 75017 Paris",
        source: "https://www.hertz.co.uk/p/car-hire/france/paris/porte-maillot",
      },
    ],
  },
  "barcelona": {
    downtownPickups: [
      {
        supplier: "Sixt",
        area: "Rambla Catalunya (Eixample)",
        address: "Rambla de Catalunya 74, 08007 Barcelona",
        source: "https://www.sixt.com/car-rental/spain/barcelona/barcelona-rambla-catalunya/",
      },
      {
        supplier: "Sixt",
        area: "Passeig de Gracia (Eixample)",
        address: "Passeig de Gracia 126, 08008 Barcelona",
        source: "https://www.sixt.com/car-rental/spain/barcelona/barcelona-passeig-gracia/",
      },
      {
        supplier: "Sixt",
        area: "Centre / Eixample",
        address: "Carrer d'Arago 54, 08015 Barcelona",
        source: "https://www.sixt.com/car-rental/spain/barcelona/barcelona-centre-eixample/",
      },
      {
        supplier: "Europcar",
        area: "Gran Via (Eixample)",
        address: "Gran Via de les Corts Catalanes 680, 08010 Barcelona",
        source: "https://www.europcar.com/en-us/places/car-rental-spain/barcelona/barcelona-gran-via",
      },
    ],
  },
};

export function getCityDetails(slug) {
  return CITY_DETAILS[slug] || null;
}
