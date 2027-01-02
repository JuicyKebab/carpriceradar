// Where each fee figure in AIRPORT_FEES comes from, per component.
//   airport  = the airport operator's own document (schedule, ordinance, report)
//   study    = the Tax Foundation rental car study (April 2026), built from quoted rates
//   estimate = a commonly quoted figure we have not yet matched to the airport's
//              own schedule; shown as "about" and flagged in the CSV
// Anything not listed here is an estimate.
const TF = {
  kind: "study",
  label: "Tax Foundation rental car taxes and fees study (April 2026)",
  url: "https://taxfoundation.org/blog/rental-car-taxes-fees/",
};
const EST = {
  kind: "estimate",
  label: "widely quoted figure, not yet checked against the airport's own schedule",
};
const airport = (label, url) => ({ kind: "airport", label, ...(url ? { url } : {}) });

export const FEE_SOURCES = {
  nashville: { cfc: airport("Metropolitan Nashville Airport Authority, FY2026 rates and charges") },
  "seattle-tacoma": { cfc: airport("Port of Seattle, 2025 annual disclosure (June 2026)", "https://www.portseattle.org/sites/default/files/2026-06/2025%20Annual%20Disclosure%20Final.pdf") },
  "houston-intercontinental": { cfc: airport("City of Houston, annual financial report FY2026", "https://houstontx.gov/council/2026/acfr-fy2026.pdf") },
  "atlanta": { cfc: airport("City of Atlanta Resolution 25-R-3205, CFC bond notice (in force since 1 Jul 2025)", "https://www.atl.com/wp-content/uploads/2025/08/Cede-Co._DTC-Notice-Atlanta-Airport-2025-CFC-Bonds-Amendment-to-MBO-FINAL-including-exhibits-351933129-v3-c-002.pdf") },
  "orlando": { cfc: airport("Greater Orlando Aviation Authority, adopted budget FY2025-2026", "https://assets.ctfassets.net/qiecpoxp4bka/76wffSKKX1gC2aEn6lgOTS/ae1b0e326ab4b6395f34bbb563496199/GFOA-GOAA-AdoptedBudgets-FY2025-2026.pdf") },
  "philadelphia": { cfc: airport("City of Philadelphia, airport bond statement, Series 2025", "https://www.phila.gov/media/20250826123415/investor-info-airport-revenue-refunding-bonds-series-2025ab.pdf") },
  "raleigh-durham": { cfc: airport("Raleigh-Durham Airport Authority, annual report FY2026", "https://assets.ctfassets.net/l0zj89u1z4tn/3GK2XdhWCkeR89tM9Mjbyz/15d1a5b8b5ef42e0132cc1476d94897d/25-26_Raleigh-Durham_Airport_Authority_ACFR.pdf") },
  "tampa": { cfc: airport("Hillsborough County Aviation Authority, preliminary bond statement (Dec 2026)", "https://www.tampaairport.com/sites/default/files/2026-12/FINAL%20POS%20HCAA%20TIA%20Revenue%20Bonds%202027%20Series%20A%20(AMT)_2027%20Series%20B%20(Non-AMT)_Subordinated%20Revenue%20Bonds%202027%20Series%20A%20(Non-AMT)(69911973.1).pdf") },
  "portland": { cfc: airport("Port of Portland, continuing disclosure FY2023", "https://cdn.portofportland.com/pdfs/Port%20of%20Portland%20Continuing%20Disclosure%20-%20FY2023%20vF.pdf") },
  "minneapolis-saint-paul": { cfc: airport("Metropolitan Airports Commission, airport car rental page", "https://www.mspairport.com/directions/ground-transportation/car-rentals") },
  "honolulu": { cfc: airport("State of Hawaii airports, official bond statement 2025", "https://investorrelations.hawaii.gov/dot-airports/wp-content/uploads/sites/5/2025/04/2025-Official-Statement.pdf") },
  "dallas-fort-worth": { cfc: airport("DFW Airport, FY2026 schedule of charges (listed there as a per diem fee)", "https://assets.ctfassets.net/m2p70vmwc019/2ZzvQLPUVRCbJ0Ee5ps2BT/3ab5d3c49b2c9e67fb69f337353c9ff9/FY_2026_Schedule_of_Charges.pdf") },
  "las-vegas-harry-reid": { cfc: airport("Clark County Department of Aviation, annual report FY2024", "https://fsweb.harryreidairport.com/fswebfile/e69ef710-88cc-43d9-a993-c525853faa35/1402339/FY24%20Annual%20Comprehensive%20Financial%20Report.pdf") },
  denver: { cfc: airport("Denver International Airport rules, Part 125") },
  "salt-lake-city": { cfc: airport("Salt Lake City International Airport, consolidated fee schedule") },
  "los-angeles-lax": { cfc: airport("Los Angeles World Airports, published facility charge schedule (in force since 1 Sep 2019)"), concession: TF },
  "san-diego": { cfc: airport("San Diego County Regional Airport Authority, Resolution 2025-0087 (in force since 4 Feb 2026)"), concession: TF },
  "san-jose": { cfc: airport("San Jose Mineta International Airport, FY2025 annual facility charge report", "https://www.flysanjose.com/rental-cars"), concession: TF },
  sacramento: { concession: TF },
  "new-york-jfk": { concession: TF },
  "new-york-lga": { concession: TF },
  newark: { concession: TF },
};

// part: "concession" or "cfc".
export function feeSource(slug, part) {
  return FEE_SOURCES[slug]?.[part] || EST;
}

// How well the figures in one AIRPORT_FEES entry are sourced, for the index.
export function basis(slug, f) {
  const kinds = [];
  if (typeof f.concessionPct === "number") kinds.push(feeSource(slug, "concession").kind);
  if (typeof f.cfcPerDay === "number" || typeof f.cfcPerContract === "number" || f.cfcNone) kinds.push(feeSource(slug, "cfc").kind);
  const est = kinds.filter((k) => k === "estimate").length;
  return est === 0 ? "Sourced" : est === kinds.length ? "Estimate" : "Partly sourced";
}
