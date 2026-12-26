// Rental car pickup location per airport, transcribed from the airport
// operator's own website (sourceUrl). Checked on the date in PICKUP_CHECKED.
// address = street address as the official page prints it; location = the
// official page's own words where it gives no street address. hours247 = the
// official page says the connection (via) runs or opens 24 hours a day.
export const PICKUP_CHECKED = { iso: "2026-12-26", label: "26 December 2026" };

export const RENTAL_PICKUP = {
  "phoenix-sky-harbor": {"address":"1805 E. Sky Harbor Circle South (between 16th Street and 24th Street, south of Buckeye Road)","hours247":true,"via":"PHX Sky Train","sourceUrl":"https://www.skyharbor.com/ground-transportation/rental-cars/"},
  "honolulu": {"location":"Consolidated Rental Car Facility (CONRAC); shuttle pick-ups at T1 ground-level median across Baggage Claims 8/9, T2 median, T3 outside terminal","sourceUrl":"https://airports.hawaii.gov/hnl/getting-to-from/ground-transportation/car-rentals/"},
  "seattle-tacoma": {"address":"3150 S. 160th St., SeaTac, WA 98188","hours247":true,"via":"rental car shuttle bus","sourceUrl":"https://www.portseattle.org/sea/ground-transportation/rental-car"},
  "san-francisco": {"address":"780 N. McDonnell Road, San Francisco, CA 94128","hours247":true,"via":"AirTrain","sourceUrl":"https://www.flysfo.com/passengers/ground-transportation/rental-cars"},
  "las-vegas-harry-reid": {"address":"7135 Gilespie Street","sourceUrl":"https://www.harryreidairport.com/rental-cars"},
  "denver": {"location":"Rental agencies on airport property, courtesy shuttle from Jeppesen Terminal Level 5, Island 4, doors 505-513 (east) and 504-512 (west)","sourceUrl":"https://www.flydenver.com/parking-and-transportation/to-and-from/rental-cars/"},
  "new-york-jfk": {"location":"Federal Circle rental car center, reached by AirTrain","sourceUrl":"https://www.jfkairport.com/transportation/car-rentals"},
  "new-york-lga": {"location":"Off-terminal rental car center; shuttle pick-ups: Terminal A outside terminal, B near ground transportation zone 4, C near transportation center","sourceUrl":"https://www.laguardiaairport.com/transportation/car-rentals"},
  "miami": {"address":"3900 NW 25th Street, Miami, FL 33142","sourceUrl":"https://www.miami-airport.com/car-rentals.asp"},
  "atlanta": {"address":"2200 Rental Car Center Parkway, Atlanta, GA 30337","sourceUrl":"https://www.atl.com/directions-to-the-rcc/"},
  "los-angeles-lax": {"address":"5251 W 98th Street, Los Angeles, CA 90045","sourceUrl":"https://www.lawa.org/news-releases/2026/lax-opens-consolidated-rental-car-center-increasing-convenience-travelers"},
  "san-diego": {"address":"3355 Admiral Boland Way, San Diego, CA 92101","hours247":true,"via":"rental car shuttle","sourceUrl":"https://www.san.org/before-you-go-travel-tips/rental-car-center/"},
  "santa-ana-sna": {"location":"Rental car counters on Arrival (lower) Level between Terminals A and B across from the John Wayne statue; pick-up and return on level 0 of Parking Structures A2 and B2, 5:30am-11:30pm","sourceUrl":"https://www.ocair.com/travelers/parking-transport/rental-cars/"},
  "sacramento": {"address":"6327 Aviation Drive","hours247":true,"via":"rental car shuttle","sourceUrl":"https://sacramento.aero/assets/pdf/ground_transportation_rules_and_regulations.pdf"},
  "salt-lake-city": {"location":"Rental car counters in the Gateway Center, adjacent to the parking garage, reached from baggage claim via two bridges; off-site shuttles pick up west of the Parking Garage","sourceUrl":"https://slcairport.com/parking-and-transportation/rental-cars-2/"},
  "austin": {"location":"Consolidated Rental Car Facility, north/behind the Red Garage","sourceUrl":"https://www.flyaustin.com/ground-transportation-barbara-jordan-terminal"},
  "chicago-ohare": {"address":"10255 W. Zemke Blvd., Chicago, IL 60666","sourceUrl":"https://www.flychicago.com/ohare/tofrom/rentalcar/pages/default.aspx"},
  "dallas-fort-worth": {"address":"2424 E. 38th Street, DFW Airport, TX","hours247":true,"via":"rental car shuttle","sourceUrl":"https://www.dfwairport.com/explore/transportation/rentalcars/"},
  "houston-intercontinental": {"address":"17330 Palmetto Pines, Houston, TX 77032","hours247":true,"via":"rental car shuttle","sourceUrl":"https://www.fly2houston.com/iah/ground-transportation/rental-cars/"},
  "minneapolis-saint-paul": {"location":"Terminal 1: ground level of the Silver Parking Ramp; Terminal 2: Ground Transportation Center on ground level of the Purple Ramp across from terminal","sourceUrl":"https://www.mspairport.com/directions/ground-transportation/car-rentals"},
  "boston-logan": {"address":"15 Transportation Way, East Boston, MA 02128","sourceUrl":"https://www.massport.com/logan-airport/getting-to-logan/car-rentals"},
  "newark": {"location":"Rental Car Center on Levels 1 through 3 within the Terminal A Parking Garage","sourceUrl":"https://www.newarkairport.com/transportation/car-rentals"},
  "baltimore": {"address":"7432 New Ridge Rd., Hanover, MD 21076","sourceUrl":"https://bwiairport.com/to-from-bwi/transportation/rental-cars/"},
  "orlando": {"location":"On-airport companies at Terminals A and B on Levels R1/R2 (garages) and Terminal C at Parking C1/C2","sourceUrl":"https://www.flymco.com/rental-cars/"},
  "fort-lauderdale": {"address":"600 Terminal Drive, Fort Lauderdale, FL 33315","hours247":true,"via":"rental car center","sourceUrl":"https://www.broward.org/airport/Passengers/Transportation/rentalcars"},
  "hollywood-burbank": {"location":"Regional Intermodal Transportation Center (RITC) at the corner of N Hollywood Way and Empire Ave","sourceUrl":"https://www.hollywoodburbankairport.com/ground-transportation/about-ritc/"},
  "long-beach": {"location":"Counters in the Historic Terminal; vehicle pick-up/drop-off in the lot directly across from the Historic Terminal","sourceUrl":"https://www.longbeach.gov/lgb/news/long-beach-airports-rental-car-services-move-into-historic-terminal/"},
  "san-jose": {"address":"1639 Airport Blvd., San Jose, CA 95110","sourceUrl":"https://www.flysanjose.com/rental-cars"},
  "washington-dulles": {"location":"Rental car lots on Autopilot Drive","sourceUrl":"https://www.flydulles.com/parking-transportation/rental-cars"},
  "washington-reagan": {"location":"First floor of Parking 1 (Terminal Garage 1)","sourceUrl":"https://www.flyreagan.com/parking-transportation/rental-cars"},
  "chicago-midway": {"address":"5150 W. 55th Street, Chicago","hours247":true,"via":"rental car shuttle","sourceUrl":"https://www.flychicago.com/midway/tofrom/rentalcar/pages/default.aspx"},
  "west-palm-beach": {"location":"Baggage Claim on Level 1 of the airport terminal","sourceUrl":"https://flydjt.org/ground/car-rental/"},
  "oakland": {"address":"7600 Earhart Road, Oakland, CA 94621","sourceUrl":"https://www.iflyoak.com/ground-transportation/car-rentals/"},
  "tampa": {"location":"Rental car center about a four-minute ride from the Main Terminal on the airport's 1.4-mile automated people mover","sourceUrl":"https://news.tampaairport.com/hcaa-board-signs-contracts-to-fill-new-consolidated-rental-car-center/"},
  "houston-hobby": {"location":"HOU Airport Rental Car Center, reached by courtesy shuttle from Curb Zone 1","sourceUrl":"https://fly2houston.com/hou/ground-transportation/app-rental-cars/"},
};
