// Airport seed data. Each entry powers one pSEO page: /car-rental/[slug].
// Hand-picked low-KD / high-volume airports for the MVP (see project memory).
// `status: "ready"` = passes the data-gate and is indexable; anything else is
// held back (noindex) until it has real price + logistics data.
//
// Keep the per-airport fields genuinely different (terminals, rental-center
// logistics, local driving notes, popular routes). That difference is what
// keeps these pages off Google's thin-content radar.

export const AIRPORTS = [
  {
    slug: "phoenix-sky-harbor",
    iata: "PHX",
    name: "Phoenix Sky Harbor International Airport",
    city: "Phoenix",
    region: "Arizona",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 33.4342,
    lng: -112.0116,
    rentalCenter:
      "All rental brands sit in one consolidated Rental Car Center, about 3 miles from the terminals. The free PHX Sky Train runs 24/7 from Terminals 3 and 4 straight to its own Rental Car Center station, so there is no shuttle transfer. Allow about 15-20 minutes from the terminal to the counter.",
    localDriving:
      "Loop 101 and Loop 202 ring the city, so most trips skip surface streets entirely. No toll roads in metro Phoenix. Summer asphalt gets brutally hot, so check that the A/C blows cold before you leave the lot.",
    popularRoutes: ["Grand Canyon", "Sedona", "Tucson", "Las Vegas"],
    terminals: ["Terminal 3", "Terminal 4"],
    status: "ready",
  },
  {
    slug: "honolulu",
    iata: "HNL",
    name: "Daniel K. Inouye International Airport",
    city: "Honolulu",
    region: "Hawaii",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 21.3187,
    lng: -157.9224,
    rentalCenter:
      "A Consolidated Rental Car Facility opened next to the terminals, so you walk or take a short shuttle rather than driving off-airport. Oahu demand spikes around cruise-ship turnarounds, so book early for weekend pickups.",
    localDriving:
      "H-1 is the island's spine and jams hard at rush hour between Honolulu and the west side. No tolls. A compact is plenty for Oahu; you only want an SUV if you're loading surfboards or doing the North Shore with a crowd.",
    popularRoutes: ["North Shore", "Waikiki", "Hanauma Bay", "Kailua"],
    terminals: ["Terminal 1", "Terminal 2"],
    status: "ready",
  },
  {
    slug: "seattle-tacoma",
    iata: "SEA",
    name: "Seattle-Tacoma International Airport",
    city: "Seattle",
    region: "Washington",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 47.4502,
    lng: -122.3088,
    rentalCenter:
      "The Rental Car Facility is off-site, a short five-minute shuttle ride from the terminal. Free shuttles pick up on the lower drive at the north and south ends of the baggage claim level and run around the clock.",
    localDriving:
      "I-5 and I-405 both clog badly in peak hours. Give yourself slack returning the car before a flight. The SR 520 and SR 99 tunnel are tolled electronically (Good To Go!); ask whether the rental handles tolls or you'll get a service fee later.",
    popularRoutes: ["Mount Rainier", "Olympic National Park", "Leavenworth", "Portland"],
    terminals: ["Main Terminal"],
    status: "ready",
  },
  {
    slug: "san-francisco",
    iata: "SFO",
    name: "San Francisco International Airport",
    city: "San Francisco",
    // Metro grouping: SFO, OAK and SJC share the San Francisco city page.
    metro: "San Francisco",
    region: "California",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 37.6213,
    lng: -122.379,
    rentalCenter:
      "Take the free AirTrain Red Line to the Rental Car Center, where every brand is under one roof. It runs around the clock and the ride is about 5 minutes from the terminals.",
    localDriving:
      "Bay Area bridges are tolled and mostly cashless now. The Golden Gate bills by plate, and a rental without the right toll plan turns that into an overpay. Parking in the city is scarce and expensive, so plan where the car sleeps before you book a hotel.",
    popularRoutes: ["Napa Valley", "Big Sur", "Lake Tahoe", "Yosemite"],
    terminals: ["Terminal 1", "Terminal 2", "Terminal 3", "International Terminal"],
    status: "ready",
  },
  {
    slug: "las-vegas-harry-reid",
    iata: "LAS",
    name: "Harry Reid International Airport",
    city: "Las Vegas",
    region: "Nevada",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 36.084,
    lng: -115.1537,
    rentalCenter:
      "The Rental Car Center is about 3 miles from the terminals with a dedicated shuttle running 24/7. Plan on 15-20 minutes door to counter. It's one of the busiest rental hubs in the country, so weekend lines move slowly.",
    localDriving:
      "The I-15 and the 215 beltway handle most trips; no tolls in the valley. If you're driving to the Grand Canyon or Zion, take a full-size with range, since stretches between gas stations are long and hot.",
    popularRoutes: ["Grand Canyon", "Zion National Park", "Hoover Dam", "Death Valley"],
    terminals: ["Terminal 1", "Terminal 3"],
    status: "ready",
  },
  {
    slug: "denver",
    iata: "DEN",
    name: "Denver International Airport",
    city: "Denver",
    region: "Colorado",
    country: "United States",
    currency: "USD",
    countryCode: "US",
    lat: 39.8561,
    lng: -104.6737,
    rentalCenter:
      "Rental counters and cars are at an off-terminal facility reached by shuttle from level 5, doors 505-513 (east) and 504-512 (west). The airport sits far out on the plains, so the shuttle plus the drive in means a real 30-40 minutes before you reach the city.",
    localDriving:
      "I-70 west into the mountains is gorgeous, but weather turns fast. Many rentals require or strongly suggest AWD and chains over the passes in winter. The E-470 toll road rings the east side and bills by license plate, worth knowing before you take it.",
    popularRoutes: ["Rocky Mountain National Park", "Boulder", "Aspen", "Colorado Springs"],
    terminals: ["Jeppesen Terminal (A, B, C gates)"],
    status: "ready",
  },
  {
    slug: "new-york-jfk",
    iata: "JFK",
    name: "John F. Kennedy International Airport",
    city: "New York",
    // Metro grouping: JFK, LGA and EWR share the New York city page.
    metro: "New York",
    region: "New York",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 40.6413,
    lng: -73.7781,
    // Corrected: JFK's rental brands are consolidated at Federal Circle, reached
    // by the free AirTrain — not "split across lots" as previously written.
    // src: https://www.jfkairport.com/transportation/car-rentals
    rentalCenter:
      "Every brand sits at the rental car center on Federal Circle, reached by the free AirTrain from any terminal (AirTrain rides between the terminals and Federal Circle carry no fare). Allow 15-20 minutes door to counter.",
    localDriving:
      "Driving in NYC itself is a headache and parking is punishing. Most JFK renters are really heading to Long Island, upstate, or New England. New York bridges and tunnels are cashless (E-ZPass or the pricier Tolls by Mail), and driving into Manhattan at or below 60th Street now adds the MTA congestion toll on top.",
    popularRoutes: ["The Hamptons", "Long Island", "Boston", "Upstate New York"],
    terminals: ["Terminal 1", "Terminal 4", "Terminal 5", "Terminal 7", "Terminal 8"],
    status: "ready",
  },
  {
    slug: "new-york-lga",
    iata: "LGA",
    name: "LaGuardia Airport",
    city: "New York",
    // Metro grouping: JFK, LGA and EWR share the New York city page.
    metro: "New York",
    region: "New York",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    // src: https://en.wikipedia.org/wiki/LaGuardia_Airport (40°46′38″N 73°52′21″W)
    lat: 40.7772,
    lng: -73.8726,
    // src: https://www.laguardiaairport.com/transportation/car-rentals
    rentalCenter:
      "There is no single consolidated building: the rental companies operate from an off-airport rental car center reached by each company's free complimentary shuttle. Catch the shuttle at the marked \"Rental Car Shuttles\" spot outside your terminal: outside Terminal A, at the ground-transportation level (zone 4) at Terminal B, and by the transportation center at Terminal C.",
    // src (cashless + RFK Bridge): https://www.mta.info/tolls
    // src (congestion toll): https://www.mta.info/fares-tolls/tolls/congestion-relief-zone/about
    localDriving:
      "LaGuardia sits in Queens off the Grand Central Parkway, the closest of the three New York airports to Manhattan. The MTA's RFK (Triborough) Bridge and the Queens-Midtown Tunnel are cashless (E-ZPass or the pricier Tolls by Mail), and driving into Manhattan at or below 60th Street adds the MTA congestion toll, $9 for a car with E-ZPass in the weekday peak and $2.25 overnight, charged once a day.",
    popularRoutes: ["Manhattan", "Long Island", "Westchester", "Upstate New York"],
    // src: https://www.laguardiaairport.com/transportation/car-rentals
    terminals: ["Terminal A", "Terminal B", "Terminal C"],
    status: "ready",
  },
  {
    slug: "miami",
    iata: "MIA",
    name: "Miami International Airport",
    city: "Miami",
    // Metro grouping: MIA, FLL and West Palm Beach share the Miami city page.
    metro: "Miami",
    region: "Florida",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 25.7959,
    lng: -80.287,
    rentalCenter:
      "The MIA Rental Car Center is linked to the terminal by the MIA Mover automated train: free, frequent, about a 5-minute ride. Every major brand is in the one building.",
    localDriving:
      "South Florida runs on tolled expressways (SunPass, 836, 826, Turnpike) and most are plate-billed, so a rental without a transponder racks up admin fees fast. Confirm the toll setup at the counter. Afternoon thunderstorms in summer flood underpasses.",
    popularRoutes: ["Key West", "Everglades", "Fort Lauderdale", "Naples"],
    terminals: ["North Terminal", "Central Terminal", "South Terminal"],
    status: "ready",
  },
  {
    slug: "london-heathrow",
    iata: "LHR",
    name: "London Heathrow Airport",
    city: "London",
    // Metro grouping: LHR + LGW, STN, LTN, LCY and SEN share the London city page.
    metro: "London",
    region: "England",
    country: "United Kingdom",
    countryCode: "GB",
    currency: "GBP",
    lat: 51.47,
    lng: -0.4543,
    rentalCenter:
      "Desks sit in each terminal's arrivals area, but the cars are often in nearby lots reached by a short shuttle. It varies by brand and terminal. Check which terminal your company serves before you land.",
    localDriving:
      "You'll drive on the left, and central London's ULEZ and Congestion Charge apply daily. A rental that trips them bills you back with a fee on top, so avoid driving into the zone unless you must. The M25 orbital is notorious for jams.",
    popularRoutes: ["Cotswolds", "Oxford", "Bath", "Stonehenge"],
    terminals: ["Terminal 2", "Terminal 3", "Terminal 4", "Terminal 5"],
    status: "ready",
  },
  {
    slug: "dubai",
    iata: "DXB",
    name: "Dubai International Airport",
    city: "Dubai",
    region: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
    currency: "AED",
    lat: 25.2532,
    lng: 55.3657,
    rentalCenter:
      "Rental desks are in the arrivals halls of Terminals 1 and 3. Pickup is quick by global standards, but you'll need your passport, licence and often an International Driving Permit depending on your nationality.",
    localDriving:
      "Salik toll gates are electronic and automatic. The charge passes through to the renter, usually with a per-day admin fee, so ask how it's handled. Roads are wide and fast, and speed cameras are everywhere with fines landing on the rental.",
    popularRoutes: ["Abu Dhabi", "Hatta", "Al Ain", "Sharjah"],
    terminals: ["Terminal 1", "Terminal 2", "Terminal 3"],
    status: "ready",
  },
  {
    slug: "faro",
    iata: "FAO",
    name: "Faro Airport",
    city: "Faro",
    region: "Algarve",
    country: "Portugal",
    countryCode: "PT",
    currency: "EUR",
    lat: 37.0144,
    lng: -7.9659,
    rentalCenter:
      "Most desks are right in the arrivals terminal with cars in the adjacent lot, one of the easier pickups in Europe. It's a holiday airport, so cars sell out fast in summer; booking weeks ahead beats the walk-up price badly.",
    localDriving:
      "The A22 Via do Infante along the Algarve has been toll-free since 1 January 2025, but the A2 from Lisbon still charges tolls and Portuguese rentals carry a Via Verde device for the electronic-only roads, so confirm it's active at pickup. Otherwise driving is easy and distances short between beach towns.",
    popularRoutes: ["Lagos", "Albufeira", "Tavira", "Seville"],
    terminals: ["Main Terminal"],
    status: "ready",
  },
  {
    slug: "atlanta",
    iata: "ATL",
    name: "Hartsfield-Jackson Atlanta International Airport",
    city: "Atlanta",
    region: "Georgia",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 33.6407,
    lng: -84.4277,
    rentalCenter:
      "The Rental Car Center is reached by the free ATL SkyTrain from the domestic terminal, a 5-minute ride to one building holding every brand. It's the world's busiest airport, so give returns a buffer.",
    localDriving:
      "I-285 (the Perimeter) rings the metro, and the downtown Connector (I-75/85) is one of the most congested stretches in the US. Avoid it at rush hour. The I-85 Express Lanes run on Peach Pass tolling, so it's worth knowing the rental's policy before you use them.",
    popularRoutes: ["Savannah", "Blue Ridge Mountains", "Chattanooga", "Athens"],
    terminals: ["Domestic Terminal", "International Terminal"],
    status: "ready",
  },

  // --- Wave 2: researched, held back as "queued" until promoted in batches ---
  {
    "slug": "los-angeles-lax",
    "iata": "LAX",
    "name": "Los Angeles International Airport",
    "city": "Los Angeles",
    // Metro grouping: LAX, BUR, LGB, ONT and SNA share the Los Angeles city page.
    "metro": "Los Angeles",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 33.9416,
    "lng": -118.4085,
    "rentalCenter": "All major brands moved into the new LAX Rental Car Center at 5251 W 98th St in 2026, a five-story facility built for roughly 18,000 vehicles. From baggage claim, go to the lower/arrivals level and look for the purple Rental Car Shuttles signs; free courtesy shuttles run from every terminal. Budget 15-20 minutes door to counter.",
    "localDriving": "FasTrak is the transponder used on the 91 Express Lanes and other LA toll lanes, and many rental cars now come pre-equipped and bill tolls straight to your card. The 405 through the Sepulveda Pass and the 101/110 interchange downtown jam up most weekday afternoons, so build in buffer time. Century Blvd and Sepulveda Blvd right at the airport gridlock hard during pickup and drop-off peaks.",
    "popularRoutes": ["Palm Springs", "San Diego", "Santa Barbara", "Las Vegas"],
    "terminals": ["Terminal 1", "Terminal 2", "Terminal 3", "Tom Bradley International Terminal", "Terminal 4", "Terminal 5", "Terminal 6", "Terminal 7", "Terminal 8"],
    "status": "ready"
  },
  {
    "slug": "san-diego",
    "iata": "SAN",
    "name": "San Diego International Airport",
    "city": "San Diego",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 32.7336,
    "lng": -117.1897,
    "rentalCenter": "Every company operates out of the Consolidated Rental Car Center at 3355 Admiral Boland Way, not inside Terminal 1 or Terminal 2. Free blue shuttle buses run every 10-15 minutes, 24/7, from both terminals' curbs. The ride plus walk to a counter takes about 10-15 minutes.",
    "localDriving": "San Diego's only toll road is SR-125, the South Bay Expressway, between SR-54 and SR-905 in the South Bay, paid by FasTrak or pay-by-plate. Everything else, including I-5, I-8 and I-15, is free. Coastal marine layer fog can slow morning traffic near the water, and I-5 through downtown backs up hard at rush hour.",
    "popularRoutes": ["Los Angeles", "Palm Springs", "Temecula wine country", "Anza-Borrego Desert"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "santa-ana-sna",
    "iata": "SNA",
    "name": "John Wayne Airport",
    "city": "Santa Ana",
    // Metro grouping: part of the Los Angeles city page (John Wayne/Orange County).
    "metro": "Los Angeles",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 33.6757,
    "lng": -117.8676,
    "rentalCenter": "On-airport rental counters sit between Terminal A and Terminal B on the arrivals level, and the cars themselves are staged in parking structures A2, B2 and C, all linked to the terminals by pedestrian bridges, so no shuttle is needed. Off-airport companies pick up from the departures (upper) level of those same structures. Allow about 10 minutes on foot.",
    "localDriving": "Orange County's toll network, branded The Toll Roads (SR-73, 133, 241 and 261), is FasTrak or pay-by-plate only with no cash booths, so an unpaid toll turns into a mailed bill or a rental-company admin fee. The 73 Toll Road runs right past the airport and is the fast route to Newport Beach and Laguna Beach. The 405 through Costa Mesa and Irvine crawls during weekday rush hour.",
    "popularRoutes": ["Los Angeles", "San Diego", "Palm Springs", "Big Bear Lake"],
    "terminals": ["Terminal A", "Terminal B", "Terminal C"],
    "status": "ready"
  },
  {
    "slug": "sacramento",
    "iata": "SMF",
    "name": "Sacramento International Airport",
    "city": "Sacramento",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 38.6954,
    "lng": -121.5908,
    "rentalCenter": "The Rental Car Terminal sits just south of Terminal A, in a separate building from both terminals. Shuttles leave the curb at either terminal about every 10 minutes; from Terminal B you exit the east side and cross Airport Boulevard West to the stop. Plan on 10-15 minutes including the ride.",
    "localDriving": "Sacramento has no toll roads; I-5, I-80 and Highway 99 are all free to drive. Tule fog settles into the Central Valley on winter mornings and can cut visibility to near zero on I-5 and I-80, the biggest local driving hazard. Summer brings a steady Delta breeze but traffic is light compared to the Bay Area.",
    "popularRoutes": ["Lake Tahoe", "Napa Valley", "San Francisco", "Yosemite National Park"],
    "terminals": ["Terminal A", "Terminal B"],
    "status": "ready"
  },
  {
    "slug": "portland",
    "iata": "PDX",
    "name": "Portland International Airport",
    "city": "Portland",
    "region": "Oregon",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 45.5887,
    "lng": -122.5969,
    "rentalCenter": "The Portland Rent-A-Car Center is a separate consolidated facility on the south side of the airport. From baggage claim you cross the street or walk through a connecting tunnel, about 10 minutes either way. It sits outside the main terminal building, so budget 15 minutes total.",
    "localDriving": "Oregon has no toll roads in the Portland metro today; a long-discussed I-205 tolling plan has been repeatedly paused and remains on hold. Rain is the real factor here, wet pavement on I-5 and I-84 slows traffic most of the year, and the I-5/I-84/I-405 interchange downtown backs up at rush hour.",
    "popularRoutes": ["Mount Hood", "Columbia River Gorge", "Oregon Coast (Cannon Beach)", "Mount St. Helens"],
    "terminals": ["Main Terminal", "Concourse B", "Concourse C", "Concourse D", "Concourse E"],
    "status": "ready"
  },
  {
    "slug": "salt-lake-city",
    "iata": "SLC",
    "name": "Salt Lake City International Airport",
    "city": "Salt Lake City",
    "region": "Utah",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 40.7884,
    "lng": -111.9778,
    "rentalCenter": "Rental counters are in the Gateway Center, a separate building across from the main terminal, reached via one of two elevated pedestrian bridges from the level 2 domestic baggage claim area. No shuttle needed, just a 5-10 minute walk.",
    "localDriving": "Utah has no toll roads, but winter Traction Law rules apply on the canyon routes to the ski resorts, including I-80 through Parleys Canyon and SR-190/SR-210 into Big and Little Cottonwood Canyon, requiring snow tires or chains when the beacons flash. Rentals without proper tires can be turned back at the canyon mouth during a storm.",
    "popularRoutes": ["Park City", "Alta and Snowbird (Cottonwood Canyons)", "Zion National Park", "Moab and Arches National Park"],
    "terminals": ["Terminal", "Concourse A", "Concourse B"],
    "status": "ready"
  },
  {
    "slug": "austin",
    "iata": "AUS",
    "name": "Austin-Bergstrom International Airport",
    "city": "Austin",
    "region": "Texas",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 30.1945,
    "lng": -97.6699,
    "rentalCenter": "All companies sit inside the Consolidated Rental Car Facility directly across from the Barbara Jordan Terminal, reached on foot via marked crosswalks through the garage, with counters on level 1. Land at the smaller South Terminal and a shuttle connects to the same facility. Allow about 10 minutes.",
    "localDriving": "Austin's toll network is extensive and electronic-only: 183A Toll, SH 130/Pickle Parkway and the MoPac Express Lanes all skip cash booths, so an unregistered rental gets billed by mail via TxTag or hit with a rental-company admin fee. I-35 through downtown is one of the most congested corridors in Texas and backs up most of the day, not just rush hour.",
    "popularRoutes": ["San Antonio", "Houston", "Fredericksburg and the Hill Country", "Dallas"],
    "terminals": ["Barbara Jordan Terminal", "South Terminal"],
    "status": "ready"
  },
  {
    "slug": "chicago-ohare",
    "iata": "ORD",
    "name": "Chicago O'Hare International Airport",
    "city": "Chicago",
    // Metro grouping: ORD and MDW share the Chicago city page.
    "metro": "Chicago",
    "region": "Illinois",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 41.9742,
    "lng": -87.9073,
    "rentalCenter": "All major rental brands sit in O'Hare's Multi-Modal Facility, about 2 miles from the terminals. The free Airport Transit System train connects Terminals 1, 2, 3 and 5 to the facility 24/7, or catch a shuttle marked Rental Cars/Parking F from the lower level. Either way, budget 10-15 minutes.",
    "localDriving": "I-PASS is the transponder for Illinois Tollway roads like I-90 (Jane Addams Tollway) and I-294 (Tri-State), both of which you'll likely hit leaving the airport. Without a tag you still pass through on pay-by-plate billing, but tolls cost more and arrive as a mailed invoice. Lake-effect snow and Kennedy Expressway congestion are the real time-killers, not the tolls.",
    "popularRoutes": ["Downtown Chicago", "Milwaukee", "Indiana Dunes", "Galena"],
    "terminals": ["Terminal 1", "Terminal 2", "Terminal 3", "Terminal 5"],
    "status": "ready"
  },
  {
    "slug": "dallas-fort-worth",
    "iata": "DFW",
    "name": "Dallas/Fort Worth International Airport",
    "city": "Dallas",
    // Metro grouping: DFW and Dallas Love Field (DAL) share the Dallas city page.
    "metro": "Dallas",
    "region": "Texas",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 32.8998,
    "lng": -97.0403,
    "rentalCenter": "DFW's Rental Car Center sits at 2424 E. 38th Street near the south entrance, separate from all five terminals. After baggage claim, follow Rental Car signs to the lower-level pickup point and board a shuttle that runs every 10-15 minutes, 24 hours a day. The ride takes about 10 minutes.",
    "localDriving": "NTTA TollTag covers the Dallas North Tollway, Bush Turnpike and Sam Rayburn Tollway that fan out from DFW. No-tag drivers get billed by mail as ZipCash at roughly double the rate, so check whether your rental already carries a transponder before assuming you need one. DFW's layout spans two cities, so cross-metro trips like Dallas to Fort Worth can eat 45+ minutes even without traffic.",
    "popularRoutes": ["Downtown Dallas", "Fort Worth Stockyards", "Waco", "Lake Texoma"],
    "terminals": ["Terminal A", "Terminal B", "Terminal C", "Terminal D", "Terminal E"],
    "status": "ready"
  },
  {
    "slug": "houston-intercontinental",
    "iata": "IAH",
    "name": "George Bush Intercontinental Airport",
    "city": "Houston",
    // Metro grouping: IAH and William P. Hobby (HOU) share the Houston city page.
    "metro": "Houston",
    "region": "Texas",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 29.9844,
    "lng": -95.3414,
    "rentalCenter": "The Rental Car Center is a standalone facility at 17330 Palmetto Pines, signposted from Will Clayton Parkway and John F. Kennedy Boulevard. Shuttles pick up outside baggage claim at Terminals A, C and E every 5 minutes during the day and every 10 minutes overnight. The trip runs about 5 minutes door to door.",
    "localDriving": "Harris County's toll network (Sam Houston Tollway/Beltway 8, Hardy Toll Road) runs on EZ TAG and is electronic-only, no cash lanes left. A rental without a tag or an interoperable transponder still gets billed by plate, and the Hardy Toll Road is actually the most direct way south out of IAH. Summer thunderstorms can flood underpasses fast, so flash-flood warnings aren't background noise here.",
    "popularRoutes": ["Downtown Houston", "Galveston", "The Woodlands", "College Station"],
    "terminals": ["Terminal A", "Terminal B", "Terminal C", "Terminal D", "Terminal E"],
    "status": "ready"
  },
  {
    "slug": "minneapolis-saint-paul",
    "iata": "MSP",
    "name": "Minneapolis-Saint Paul International Airport",
    "city": "Minneapolis",
    "region": "Minnesota",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 44.8848,
    "lng": -93.2223,
    "rentalCenter": "MSP splits rental pickup by terminal. At Terminal 1 (Lindbergh), counters are on the ground level of the Silver Ramp, reached by an underground tram. At Terminal 2 (Humphrey), they're in the Ground Transportation Center across from the terminal in the Purple Ramp. Either way it's a short walk, not a shuttle ride.",
    "localDriving": "Minnesota has no traditional toll roads, but MnPASS express lanes run on I-394 and I-35W for drivers willing to pay for a faster lane with an E-ZPass-compatible transponder. The bigger factor is winter: snow and ice removal is aggressive, but a January deep freeze still slows everything and cuts visibility. Rush hour on I-35W into downtown is the other predictable delay.",
    "popularRoutes": ["Downtown Minneapolis", "Mall of America", "Duluth", "Stillwater"],
    "terminals": ["Terminal 1 (Lindbergh)", "Terminal 2 (Humphrey)"],
    "status": "ready"
  },
  {
    "slug": "detroit-metro",
    "iata": "DTW",
    "name": "Detroit Metropolitan Wayne County Airport",
    "city": "Detroit",
    "region": "Michigan",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 42.2162,
    "lng": -83.3554,
    "rentalCenter": "The rental car campus sits at the airport's northeast corner on Lucas Drive, shared by all brands. Courtesy shuttles run 24/7 from the Ground Transportation Centers at both the McNamara Terminal parking garage and the Evans Terminal's Big Blue Deck. Figure 5-10 minutes each way.",
    "localDriving": "Michigan has almost no toll roads near Detroit; the Blue Water and Ambassador Bridge tolls to Canada are the exception, not something a typical rental trip hits. The real local quirk is the 'Michigan left': on divided highways you often can't turn left directly, instead you go straight, loop through a median U-turn past the intersection, then come back and turn right. Lake-effect snow off the Great Lakes is the other thing to plan around in winter.",
    "popularRoutes": ["Downtown Detroit", "Ann Arbor", "Frankenmuth", "Toledo"],
    "terminals": ["McNamara Terminal", "Evans Terminal"],
    "status": "ready"
  },
  {
    "slug": "san-antonio",
    "iata": "SAT",
    "name": "San Antonio International Airport",
    "city": "San Antonio",
    "region": "Texas",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 29.5337,
    "lng": -98.4698,
    "rentalCenter": "San Antonio's Consolidated Rental Car Center sits directly across from Terminal B, linked by a Sky Bridge off the mezzanine level. Take the elevator or escalator up, cross the bridge, and you're at the counters, no shuttle needed. The whole walk takes under 10 minutes.",
    "localDriving": "TxTag covers Texas toll roads; locally that mostly means SH 130 if you're heading toward Austin, a camera-and-transponder road with no booths where no-tag drivers get billed around 25% more by mail. Loop 1604, the main outer loop around San Antonio, is free. Summer heat and flash flooding during heavy rain at the city's low-water crossings are bigger day-to-day hazards than any toll road.",
    "popularRoutes": ["Downtown San Antonio / River Walk", "Austin", "New Braunfels", "Fredericksburg"],
    "terminals": ["Terminal A", "Terminal B"],
    "status": "ready"
  },
  {
    "slug": "raleigh-durham",
    "iata": "RDU",
    "name": "Raleigh-Durham International Airport",
    "city": "Raleigh",
    "region": "North Carolina",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 35.8776,
    "lng": -78.7875,
    "rentalCenter": "RDU's rental car facilities are on airport property, a short shuttle ride from the terminals. Green Rental Car shuttle signs mark the pickup at Zone 4 outside Terminal 1 and Zone 5 outside Terminal 2, with buses running every 5-10 minutes. The ride takes 5-7 minutes.",
    "localDriving": "The Triangle Expressway (NC 540) is all-electronic tolling with no cash booths at all; NC Quick Pass is the local transponder, and E-ZPass works too since the systems are interoperable. Skip both and you get a mailed bill at a higher rate. Traffic between Raleigh, Durham and Chapel Hill can back up at rush hour on I-40 and the Durham Freeway, so build in buffer if you're driving through around 5pm.",
    "popularRoutes": ["Downtown Raleigh", "Chapel Hill", "Durham", "Outer Banks"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "boston-logan",
    "iata": "BOS",
    "name": "Logan International Airport",
    "city": "Boston",
    "region": "Massachusetts",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 42.3656,
    "lng": -71.0096,
    "rentalCenter": "All major brands sit in one consolidated Rental Car Center off Jack R. Kelly Drive, away from the terminals. Free Massport shuttle buses run 24/7 from every terminal's lower level, every 5-10 minutes, with the ride itself taking just a few minutes. Look for blue-and-white buses marked Rental Car Shuttle.",
    "localDriving": "Massachusetts tolling is fully cashless: pay through E-ZPass MA or get billed via Pay By Plate, which runs nearly double the toll plus an invoice fee. Rentals auto-enroll in the company's e-Toll program, adding its own daily fee on top. The Ted Williams Tunnel and the Sumner/Callahan Tunnel feed Logan and back up hard at rush hour, and winter nor'easters can shut down I-93/I-95 with little warning.",
    "popularRoutes": ["Cape Cod", "Salem", "Portsmouth, NH", "Providence, RI"],
    "terminals": ["Terminal A", "Terminal B", "Terminal C", "Terminal E"],
    "status": "ready"
  },
  {
    "slug": "newark",
    "iata": "EWR",
    "name": "Newark Liberty International Airport",
    "city": "Newark",
    "metro": "New York",
    "region": "New Jersey",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 40.6895,
    "lng": -74.1745,
    // rentalCenter corrected: RCC moved to the Terminal A garage with the new
    // Terminal A; old "Station P3" is outdated.
    // src: https://www.newarkairport.com/transportation/car-rentals
    // localDriving tolls src: https://www.panynj.gov/bridges-tunnels/en/cashless-tolling---b-t.html
    // + https://www.mta.info/fares-tolls/tolls/congestion-relief-zone/about
    "rentalCenter": "Every brand operates from the consolidated Rental Car Center on Levels 1-3 of the Terminal A parking garage. From Terminal A it is walking distance, no shuttle or AirTrain needed; from Terminals B and C, take the free AirTrain to the Terminal A station and follow the signs to the Rental Car Center.",
    "localDriving": "The New Jersey Turnpike and Garden State Parkway are cashless E-ZPass tolling; without a transponder you're billed by plate at a higher rate, and rental programs like Hertz PlatePass or Avis e-Toll add daily admin fees whether or not you actually hit a toll road. The airport sits right off Turnpike Exit 14/13A, but traffic into Manhattan via the Lincoln Tunnel or George Washington Bridge backs up for miles most afternoons, and Manhattan below 60th Street carries the MTA congestion toll.",
    "popularRoutes": ["Manhattan", "Jersey Shore", "Atlantic City", "Princeton"],
    "terminals": ["Terminal A", "Terminal B", "Terminal C"],
    "status": "ready"
  },
  {
    "slug": "philadelphia",
    "iata": "PHL",
    "name": "Philadelphia International Airport",
    "city": "Philadelphia",
    "region": "Pennsylvania",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 39.8744,
    "lng": -75.2424,
    "rentalCenter": "The rental lots are away from the terminals, so you do not walk to your car. Each company runs a free shuttle from Zone 2 on Arrivals Road, outside baggage claim.",
    "localDriving": "The PA Turnpike bills rentals through Toll By Plate, and the rental company stacks its own admin fee on top, often turning a small toll into 15-25 dollars. I-95 through the city has had rolling construction for years, and the Schuylkill Expressway, locally the 'Surekill,' jams hard at rush hour almost regardless of season.",
    "popularRoutes": ["Atlantic City", "Lancaster", "Valley Forge", "Wildwood/Cape May"],
    "terminals": ["Terminal A-West", "Terminal A-East", "Terminal B", "Terminal C", "Terminal D", "Terminal E", "Terminal F"],
    "status": "ready"
  },
  {
    "slug": "baltimore",
    "iata": "BWI",
    "name": "Baltimore/Washington International Thurgood Marshall Airport",
    "city": "Baltimore",
    // Metro grouping: BWI, IAD (Dulles) and DCA (Reagan) share the Washington city page.
    "metro": "Washington",
    "region": "Maryland",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 39.1774,
    "lng": -76.6684,
    "rentalCenter": "A single Consolidated Rental Car Facility off-site handles all brands. Free shuttles board at the inner curb of the Arrivals/Lower Level, doors 1, 11 and 16, running every 8-10 minutes for a roughly 10-minute ride.",
    "localDriving": "Maryland runs all-electronic tolling on I-95's Fort McHenry Tunnel and the Baltimore Harbor Tunnel (I-895), billed by MD E-ZPass, out-of-state E-ZPass, or video toll if you have none. The ICC (MD 200) toward Montgomery County is also cashless. I-95 between Baltimore and DC runs congested most of the day, and the BW Parkway (MD 295) is patrolled by speed cameras.",
    "popularRoutes": ["Washington, DC", "Annapolis", "Baltimore Inner Harbor", "Ocean City, MD"],
    "terminals": ["Concourse A", "Concourse B", "Concourse C", "Concourse D", "Concourse E"],
    "status": "ready"
  },
  {
    "slug": "orlando",
    "iata": "MCO",
    "name": "Orlando International Airport",
    "city": "Orlando",
    "region": "Florida",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 28.4312,
    "lng": -81.3081,
    "rentalCenter": "MCO has no single off-site rental facility; counters sit inside each terminal's parking garage. In Terminal C the counters are on Level 4 with vehicles staged in the garage below; Terminal A/B (North Terminal Complex) counters are built into that terminal's own garage, so there's no shuttle ride either way.",
    "localDriving": "Florida tolling runs on SunPass or toll-by-plate billing, with the rental company adding its own admin fee to any plate-billed toll. Central Florida's expressways, the 417 GreeneWay, the 528 Beachline (the direct route to Cocoa Beach/Port Canaveral) and the 429, are all tolled, and a transponder isn't automatically included, so ask at the counter. Summer brings near-daily afternoon thunderstorms that can slow I-4 to a crawl.",
    "popularRoutes": ["Walt Disney World", "Cocoa Beach/Kennedy Space Center", "Daytona Beach", "St. Augustine"],
    "terminals": ["Terminal A", "Terminal B", "Terminal C"],
    "status": "ready"
  },
  {
    "slug": "fort-lauderdale",
    "iata": "FLL",
    "name": "Fort Lauderdale-Hollywood International Airport",
    "city": "Fort Lauderdale",
    // Metro grouping: part of the Miami / South Florida city page.
    "metro": "Miami",
    "region": "Florida",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 26.0725,
    "lng": -80.1528,
    "rentalCenter": "The Rental Car Center sits just south of the terminals, next to Terminal 1. From Terminal 1 it's a walk across a Level 2 pedestrian bridge; from Terminals 2, 3 and 4, a free shuttle runs 24/7 every 5-10 minutes from outside baggage claim.",
    "localDriving": "SunPass or toll-by-plate covers Florida's toll roads, and the rental counter will ask which option you want. I-595, the airport's main connector to I-95 and the Turnpike, includes variably priced express toll lanes. I-95 through Broward County backs up reliably at rush hour, and hurricane season (June-November) can trigger sudden evacuation-level traffic on the interstates.",
    "popularRoutes": ["Miami", "Key West", "Palm Beach", "Everglades"],
    "terminals": ["Terminal 1", "Terminal 2", "Terminal 3", "Terminal 4"],
    "status": "ready"
  },
  {
    "slug": "tampa",
    "iata": "TPA",
    "name": "Tampa International Airport",
    "city": "Tampa",
    "region": "Florida",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 27.9755,
    "lng": -82.5332,
    "rentalCenter": "The Rental Car Center sits south of the Economy Parking Garage and is reached from the Main Terminal via the free SkyConnect automated people mover, a ride of under 5 minutes including a stop at the economy garage.",
    "localDriving": "SunPass or toll-by-plate applies on Tampa's tolled expressways, including the reversible Selmon Expressway toll lanes downtown. The I-4/I-275 interchange just north of downtown is locally nicknamed Malfunction Junction for a reason, and summer brings frequent afternoon lightning storms worth planning around.",
    "popularRoutes": ["St. Pete/Clearwater Beach", "Sarasota", "Busch Gardens", "Orlando"],
    "terminals": ["Main Terminal", "Airside A", "Airside C", "Airside E", "Airside F"],
    "status": "ready"
  },
  {
    "slug": "fort-myers",
    "iata": "RSW",
    "name": "Southwest Florida International Airport",
    "city": "Fort Myers",
    "region": "Florida",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    "lat": 26.5362,
    "lng": -81.7552,
    "rentalCenter": "The Rental Car Center is directly across from the terminal on the ground level of the parking garage, within walking distance of baggage claim. No shuttle bus is needed, just follow the Rental Cars signs past baggage claim.",
    "localDriving": "Florida's SunPass/toll-by-plate system covers the Midpoint Bridge and Cape Coral Bridge across the river to Cape Coral; I-75, the main corridor past the airport, isn't tolled here. Traffic is light most of the year but swells heavily during snowbird season (December-April), and hurricane season can prompt sudden evacuation traffic on I-75.",
    "popularRoutes": ["Naples", "Sanibel Island", "Captiva Island", "Marco Island"],
    "terminals": ["Concourse B", "Concourse C", "Concourse D"],
    "status": "ready"
  },
  {
    "slug": "cancun",
    "iata": "CUN",
    "name": "Cancun International Airport",
    "city": "Cancun",
    "region": "Quintana Roo",
    "country": "Mexico",
    "countryCode": "MX",
    "currency": "MXN",
    "lat": 21.0365,
    "lng": -86.8771,
    "rentalCenter": "Counters for the major brands (Avis, Budget, Alamo, Enterprise, Hertz) sit inside the arrivals halls of Terminals 2, 3 and 4, while off-airport companies like Sixt and Green Motion run a free shuttle to a lot about a kilometre away. The well-documented gotcha is the counter upsell: staff often claim a prepaid online booking doesn't cover mandatory Mexican liability insurance and push a second policy, so bring a printed voucher and confirm in writing what's actually required. Arrival-time queues can run 45-60 minutes.",
    "localDriving": "Mexico drives on the right. The Cancun-Playa del Carmen toll autopista (Highway 307 bypass) is cash-only in pesos at staffed booths, while the free libre road alternative is slower and runs through town traffic. Fuel is sold by Pemex and private stations by the litre; carry cash since card readers are unreliable off the tourist corridor.",
    "popularRoutes": ["Playa del Carmen", "Tulum", "Chichen Itza", "Valladolid"],
    "terminals": ["Terminal 2", "Terminal 3", "Terminal 4"],
    "status": "ready"
  },
  {
    "slug": "keflavik",
    "iata": "KEF",
    "name": "Keflavik International Airport",
    "city": "Reykjavik",
    "region": "Southern Peninsula",
    "country": "Iceland",
    "countryCode": "IS",
    "currency": "ISK",
    "lat": 63.9850,
    "lng": -22.6056,
    "rentalCenter": "Most major brands (Hertz, Avis, Europcar, Sixt) keep a service desk inside the arrivals hall near baggage claim, but the actual cars are parked at depots a short walk or a short shuttle ride of a few minutes away along Route 41 or in Keflavik town. Confirm whether your booking is a walk-to-the-lot pickup or a shuttle pickup before landing, since both models are mixed among companies at the same terminal.",
    "localDriving": "Iceland drives on the right. Ring Road (Route 1) circles the island and is paved, though many side roads are gravel, and F-roads in the highlands are legally restricted to 4x4 vehicles and closed outside summer. Rental contracts commonly carry separate add-on insurance for gravel damage, sand/ash abrasion, and wind damage (strong gusts can tear open a door), and standard CDW usually excludes all three.",
    "popularRoutes": ["Golden Circle", "Blue Lagoon", "Reykjavik", "Vik and the South Coast"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "dublin",
    "iata": "DUB",
    "name": "Dublin Airport",
    "city": "Dublin",
    "region": "County Dublin",
    "country": "Ireland",
    "countryCode": "IE",
    "currency": "EUR",
    "lat": 53.4213,
    "lng": -6.2701,
    "rentalCenter": "Rental desks sit in the arrivals halls of both Terminal 1 and Terminal 2, but the cars themselves are kept at the Car Rental Village (Eastlands facility) and reached by a frequent free shuttle from either terminal. Returns funnel through the same Eastlands site with a shuttle back to the terminals, and the facility runs 24/7.",
    "localDriving": "Ireland drives on the left. The M50 Dublin ring road has no toll booths: an overhead gantry photographs your plate, and the toll must be paid online at eflow.ie by 8pm the next day or an automatic penalty is issued, on top of whatever admin fee the rental company adds. Outside Dublin, roads are mostly free single-carriageway N-roads, and rural routes can be narrow with tight bends.",
    "popularRoutes": ["Wicklow Mountains", "Belfast", "Galway", "Kilkenny"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "edinburgh",
    "iata": "EDI",
    "name": "Edinburgh Airport",
    "city": "Edinburgh",
    "region": "Scotland",
    "country": "United Kingdom",
    "countryCode": "GB",
    "currency": "GBP",
    "lat": 55.9500,
    "lng": -3.3725,
    "rentalCenter": "Edinburgh has a single terminal, and the Car Rental Centre is a short covered walk from it, out through the plaza beside the multi-storey car park. No shuttle is needed for the brands based there. Enterprise says its airport branch is operating alongside a phased construction project, so allow a little extra time at pickup and return.",
    "localDriving": "Scotland drives on the left. There are no tolls on Scottish roads (the Forth Road Bridge toll was abolished in 2008), but Edinburgh's city-centre Low Emission Zone fines non-compliant vehicles; rental fleets are new enough to comply by default. The A9 north toward the Highlands has long single-carriageway stretches and frequent average-speed cameras.",
    "popularRoutes": ["Loch Lomond", "St Andrews", "Glasgow", "Cairngorms National Park"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "manchester",
    "iata": "MAN",
    "name": "Manchester Airport",
    "city": "Manchester",
    "region": "England",
    "country": "United Kingdom",
    "countryCode": "GB",
    "currency": "GBP",
    "lat": 53.3537,
    "lng": -2.2750,
    "rentalCenter": "Manchester runs two terminals, Terminal 2 and Terminal 3, after Terminal 1 closed to departures in late 2025 and was folded into the Terminal 3 building. Rental desks are split across both, with a courtesy shuttle to the on-site car hire village; check which terminal your specific brand uses since the reshuffle moved several counters.",
    "localDriving": "England drives on the left. Greater Manchester's planned Clean Air Zone daily charge was shelved and will not be introduced, so there's no driving charge in the city itself. The M60 orbital motorway rings Manchester and feeds the M6/M62 corridor; routes out of the airport are toll-free, though the separate M6 Toll bypass near Birmingham further south is paid.",
    "popularRoutes": ["Lake District", "Peak District", "Liverpool", "Chester"],
    "terminals": ["Terminal 2", "Terminal 3"],
    "status": "ready"
  },
  {
    "slug": "auckland",
    "iata": "AKL",
    "name": "Auckland Airport",
    "city": "Auckland",
    "region": "Auckland",
    "country": "New Zealand",
    "countryCode": "NZ",
    "currency": "NZD",
    "lat": -37.0082,
    "lng": 174.7850,
    "rentalCenter": "Rental branches cluster a 3-5 minute drive from both the International and Domestic terminals. Pickup is by courtesy shuttle, boarded outside Door 8 (International) or Door 9 (Domestic) at the marked off-site shuttle point, rather than a walk-up counter inside the terminal.",
    "localDriving": "New Zealand drives on the left. Tolls on nearby State Highway 1 (the Northern Gateway Toll Road north of Auckland, Tauranga Eastern Link further south) are unstaffed and must be paid online within 5 days at the NZTA tolling site, or the rental company bills it plus an admin fee. Away from the main motorways, expect one-lane bridges with give-way signage and winding two-lane roads once off State Highway 1.",
    "popularRoutes": ["Rotorua", "Bay of Islands", "Waitomo Caves", "Coromandel Peninsula"],
    "terminals": ["International Terminal", "Domestic Terminal"],
    "status": "ready"
  },
  {
    "slug": "paris-cdg",
    "iata": "CDG",
    "name": "Paris Charles de Gaulle Airport",
    "city": "Paris",
    // Metro grouping: CDG + ORY and BVA share the Paris city page.
    "metro": "Paris",
    "region": "Ile-de-France",
    "country": "France",
    "countryCode": "FR",
    "currency": "EUR",
    "lat": 49.0097,
    "lng": 2.5479,
    "rentalCenter": "Rental desks are spread across all three terminal complexes: Terminal 1 has them on Level 5 between gates 24-30, Terminal 2 (A-D) on Level 1 between the paired halls, and Terminal 2E/F requires walking out to the Central Plaza car park; Terminal 3 has its own desks near arrivals. Confirm your exact terminal letter before landing since different airlines use different 2-series halls.",
    "localDriving": "France drives on the right. Autoroute tolls (peage) are charged by distance at barriers accepting cash or card, or via a telepeage tag, and the roads linking CDG to central Paris and beyond are tolled past the immediate airport approach. Driving into central Paris requires a Crit'Air emissions sticker for the city's low-emission zone; most rental cars qualify but older diesel hires may not.",
    "popularRoutes": ["Versailles", "Reims", "Giverny", "Disneyland Paris"],
    "terminals": ["Terminal 1", "Terminal 2", "Terminal 3"],
    "status": "ready"
  },
  {
    "slug": "malaga",
    "iata": "AGP",
    "name": "Malaga-Costa del Sol Airport",
    "city": "Malaga",
    "region": "Costa del Sol, Andalusia",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    "lat": 36.6750,
    "lng": -4.4992,
    "rentalCenter": "Rental desks sit together on Level -1 of what is now one connected terminal complex (the old T1/T2/T3 split still shows on signage, but T2 and T3 run as a single building). After signing, most firms shuttle you about 5 minutes to the P2 parking structure to collect the car; a few off-site firms run their own shuttle from outside arrivals. Summer books out fast across the whole Costa del Sol, so late bookings get stuck with smaller, pricier cars.",
    "localDriving": "The AP-7 toll motorway runs parallel to the free A-7 along the coast from Malaga through Marbella to Estepona, with manned booths taking cash or card; tolls rise further in July and August under seasonal pricing. Most rentals don't carry a Via-T tag by default, so budget for booth stops if you take the AP-7. Drive on the right; the free A-7 through town centers slows to a crawl with roundabouts and beach traffic in season.",
    "popularRoutes": ["Marbella", "Ronda", "Nerja", "Granada"],
    "terminals": ["Terminal 2", "Terminal 3"],
    "status": "ready"
  },
  {
    "slug": "alicante",
    "iata": "ALC",
    "name": "Alicante-Elche Miguel Hernandez Airport",
    "city": "Alicante",
    "region": "Costa Blanca, Valencian Community",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    "lat": 38.2822,
    "lng": -0.5581,
    "rentalCenter": "All rental desks sit in the arrivals hall; Record Go, Sixt and Goldcar line one side, Centauro and Europcar the other, with Avis, OK Mobility and Hertz-Firefly across in the car park opposite. From the desk you cross to the multi-storey garage either via a walkway one floor up or a tunnel at street level. Easter and summer peaks sell out the cheapest categories weeks in advance.",
    "localDriving": "The AP-7 is toll-free along most of the Costa Blanca since the 2020 nationalisation, but the southern stretch from Alicante past Torrevieja toward Murcia and Cartagena still charges at manned booths, cash or card, no transponder required. Drive on the right; roundabouts dominate junctions on the N-332 coast road through Benidorm and Torrevieja, and old-town Alicante parking is tight and mostly paid.",
    "popularRoutes": ["Benidorm", "Torrevieja", "Murcia", "Elche"],
    "terminals": ["Terminal"],
    "status": "ready"
  },
  {
    "slug": "palma-mallorca",
    "iata": "PMI",
    "name": "Palma de Mallorca Airport (Son Sant Joan)",
    "city": "Palma de Mallorca",
    "region": "Balearic Islands",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    "lat": 39.5517,
    "lng": 2.7388,
    "rentalCenter": "Hertz, Avis, Sixt and Europcar hold desks in the ground-floor arrivals hall; Hertz, for example, sits just left of Exit C. Rental parking is in the general parking building on Level 0-1, directly opposite the terminal and a short walk away. Off-site firms like Alamo and Enterprise shuttle from the Transport Meeting Point outside Exit 6. Mallorca's July-August and Easter peaks push prices harder than almost anywhere else on this list, so book early.",
    "localDriving": "Mallorca has no toll roads at all, unusual for Spain, so there's nothing to budget for beyond fuel. The MA-20 Palma ring road and MA-13 to Alcudia carry most traffic; expect roundabout-heavy junctions and narrow, winding roads once you leave the motorway network for the Tramuntana mountains or inland villages. Drive on the right; Palma old town and Soller fill up fast for parking by mid-morning in season.",
    "popularRoutes": ["Alcudia", "Soller", "Valldemossa", "Cala Millor"],
    "terminals": ["Terminal"],
    "status": "ready"
  },
  {
    "slug": "tenerife-south",
    "iata": "TFS",
    "name": "Tenerife South-Reina Sofia Airport",
    "city": "Tenerife",
    "region": "Canary Islands",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    "lat": 28.0444,
    "lng": -16.5725,
    "rentalCenter": "Rental counters line the ground-floor arrivals hall right next to the baggage claim exit; Europcar, Sixt, Goldcar and Hertz hold terminal desks, while some off-airport firms run a short shuttle to a separate office nearby. Tenerife draws visitors year-round, not just in summer, so cars tighten up over Christmas and February half-term as well as peak season.",
    "localDriving": "The Canary Islands have no toll roads anywhere, so the TF-1 motorway south to Los Cristianos and Playa de las Americas and the TF-5 north to Santa Cruz are both free. Drive on the right. The real hazard is the road up to Mount Teide and across the Anaga mountains: narrow, winding, with fog and cold even when the coast is hot.",
    "popularRoutes": ["Los Cristianos", "Costa Adeje", "Playa de las Americas", "Santa Cruz de Tenerife"],
    "terminals": ["Terminal"],
    "status": "ready"
  },
  {
    "slug": "gran-canaria",
    "iata": "LPA",
    "name": "Gran Canaria Airport",
    "city": "Las Palmas de Gran Canaria",
    "region": "Canary Islands",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    "lat": 27.9319,
    "lng": -15.3867,
    "rentalCenter": "The single terminal is split into zones for national, inter-island and international arrivals, and rental desks sit in whichever zone matches your flight, with cars collected a short walk away in parking area P1. Sixt, Europcar, Budget and Goldcar are among the firms with permanent counters. Demand runs high over winter with northern European sun-seekers as much as in summer.",
    "localDriving": "Like the rest of the Canary Islands, Gran Canaria has no toll roads; the GC-1 south to Maspalomas and Puerto Rico and the GC-2 north toward Agaete are both free motorways. Drive on the right. The GC-1 backs up entering Las Palmas at rush hour, and interior roads toward Tejeda and the central mountains are narrow switchbacks that take far longer than the map distance suggests.",
    "popularRoutes": ["Maspalomas", "Puerto Rico", "Puerto de Mogan", "Las Palmas"],
    "terminals": ["Terminal"],
    "status": "ready"
  },
  {
    "slug": "barcelona",
    "iata": "BCN",
    "name": "Josep Tarradellas Barcelona-El Prat Airport",
    "city": "Barcelona",
    // Metro grouping: BCN + GRO and REU share the Barcelona city page.
    "metro": "Barcelona",
    "region": "Catalonia",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    "lat": 41.2969,
    "lng": 2.0783,
    "rentalCenter": "Terminal 1 and Terminal 2 each run their own rental desks, so pick up where you land rather than switching terminals; T1's counters sit on the ground floor near the meeting point, T2B's are just outside exit B. Avis, Europcar, Hertz, Sixt, Enterprise and Goldcar operate at both. A free inter-terminal shuttle exists but adds 20-30 minutes if you land at the wrong one.",
    "localDriving": "The AP-7 Mediterranean corridor north of Barcelona to the French border was made toll-free in 2021, but the C-32 coastal road south to Sitges still charges at manned booths or via app, no Via-T tag needed for cash or card. Drive on the right. Barcelona's low-emission zone restricts older petrol and diesel cars inside the ring roads, so check your rental's sticker before heading into the city centre.",
    "popularRoutes": ["Sitges", "Girona", "Tarragona", "Lloret de Mar"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "madrid",
    "iata": "MAD",
    "name": "Adolfo Suarez Madrid-Barajas Airport",
    "city": "Madrid",
    "region": "Community of Madrid",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    "lat": 40.4918,
    "lng": -3.5695,
    "rentalCenter": "T1 and T4 both host full rental counters; at T1 look in Arrivals Hall 2 on the ground floor in front of baggage claim, at T4 the desks sit one floor down in the Arrivals Hall (Level -1). T2 and T3 passengers take the free inter-terminal shuttle to reach a desk. Demand is steadier year-round here than at the coastal airports, driven by business travel as much as tourism.",
    "localDriving": "The M-12 airport link motorway charges a small per-kilometre toll but runs free from midnight to 6am. The old R-2, R-3, R-4 and R-5 radial toll roads around Madrid were nationalised between 2018 and 2021 and are now free to drive. Drive on the right; the M-30 ring road gets heavy at rush hour, and Madrid's low-emission zone restricts the oldest diesel and petrol vehicles from the centre.",
    "popularRoutes": ["Toledo", "Segovia", "Avila", "El Escorial"],
    "terminals": ["Terminal 1", "Terminal 2", "Terminal 3", "Terminal 4"],
    "status": "ready"
  },
  {
    "slug": "lisbon",
    "iata": "LIS",
    "name": "Humberto Delgado Airport (Lisbon Airport)",
    "city": "Lisbon",
    "region": "Lisbon District",
    "country": "Portugal",
    "countryCode": "PT",
    "currency": "EUR",
    "lat": 38.7742,
    "lng": -9.1342,
    "rentalCenter": "All major rental desks sit in the Terminal 1 arrivals hall near baggage claim; Terminal 2, used by low-cost carriers, has no rental counters, so T2 arrivals shuttle over to T1 first. The car itself usually isn't at the terminal: after paperwork you take a short shuttle to a dedicated parking silo (P1 or P2) to collect it. Queues build fast on summer weekend mornings, one of the busiest pickup points in southern Europe.",
    "localDriving": "Lisbon's two Tagus crossings, Ponte 25 de Abril and Ponte Vasco da Gama, charge a toll only heading into the city, not leaving, and most rental cars already carry an active Via Verde transponder billed to the rental company; confirm at pickup if yours doesn't. Many other roads around Lisbon, including the A5 to Cascais, are electronic-only with no cash lanes at all. Drive on the right, and don't assume the visitor toll schemes cover the Lisbon bridge crossings, since they sometimes don't.",
    "popularRoutes": ["Sintra", "Cascais", "Obidos", "Setubal"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "porto",
    "iata": "OPO",
    "name": "Francisco Sa Carneiro Airport",
    "city": "Porto",
    "region": "Norte",
    "country": "Portugal",
    "countryCode": "PT",
    "currency": "EUR",
    "lat": 41.2356,
    "lng": -8.6781,
    "rentalCenter": "Porto has one terminal, and rental desks sit in the arrivals hall right after baggage claim, marked Aluguer de Viaturas. After signing, a free shuttle or a 2-5 minute walk takes you to the P4/P6 pickup area; a handful of off-site firms run their own shuttle from just outside arrivals. Demand is lighter and more forgiving than at the southern beach airports, though summer weekends and city festivals tighten supply.",
    "localDriving": "The A28 coastal motorway north of Porto and other newer roads run electronic-only tolling with no booths at all; the older A1 toward Lisbon mixes traditional toll plazas with Via Verde lanes. Rental cars almost always come with an active Via Verde transponder already fitted, billed to the rental company with a daily service fee, so there's rarely anything to set up beyond confirming it's switched on. Drive on the right; Porto's historic centre has narrow, steep, one-way streets that are easier to park outside of and walk into.",
    "popularRoutes": ["Braga", "Guimaraes", "Aveiro", "Douro Valley"],
    "terminals": ["Terminal"],
    "status": "ready"
  },
  {
    "slug": "rome-fiumicino",
    "iata": "FCO",
    "name": "Leonardo da Vinci-Fiumicino Airport",
    "city": "Rome",
    // Metro grouping: FCO + CIA share the Rome city page (held noindex while FCO is queued).
    "metro": "Rome",
    "region": "Lazio",
    "country": "Italy",
    "countryCode": "IT",
    "currency": "EUR",
    "lat": 41.8003,
    "lng": 12.2389,
    "rentalCenter": "Rental desks are in Office Tower 2, reached by pedestrian tunnels that also connect the terminals to the Multilevel Parking. Cars are collected and returned in Multilevel Parking buildings A, B or C. Follow the Autonoleggio signs and allow up to about 10 minutes from baggage claim, and check your voucher for the exact meeting point.",
    "localDriving": "Italy drives on the right. Rome's historic centre is a ZTL (limited traffic zone) enforced by cameras, and a fine reaches you through the rental company months later, usually with an admin fee on top. Motorways (autostrade) charge distance-based tolls at plazas that take cash or cards, and you should never enter a Telepass-only lane without a tag.",
    "popularRoutes": ["Rome", "Orvieto", "Tuscany", "Amalfi Coast"],
    "terminals": ["Terminal 1", "Terminal 3"],
    "status": "queued"
  },
  {
    "slug": "venice-marco-polo",
    "iata": "VCE",
    "name": "Venice Marco Polo Airport",
    "city": "Venice",
    "region": "Veneto",
    "country": "Italy",
    "countryCode": "IT",
    "currency": "EUR",
    "lat": 45.5053,
    "lng": 12.3519,
    "rentalCenter": "Rental desks sit on level 3 of the P1 car park building, not inside the terminal. After baggage claim follow the Autonoleggi / Rent-a-Car signs along the covered walkway on the left as you leave arrivals, which takes roughly 5 to 7 minutes on foot. Confirm the exact meeting point on your voucher, since a few off-airport firms use a shuttle instead.",
    "localDriving": "Venice itself is car-free: the road ends at Piazzale Roma, so you pick up a car at the airport only for onward trips to the Dolomites, Lake Garda, Verona or Tuscany. The airport sits near the Mestre ring road and the motorways. Italy drives on the right, and autostrade tolls are charged by distance at plazas that take cash or cards, so avoid Telepass-only lanes without a tag.",
    "popularRoutes": ["Dolomites", "Lake Garda", "Verona", "Prosecco Hills"],
    "terminals": ["Main Terminal"],
    "status": "queued"
  },
  {
    "slug": "florence-peretola",
    "iata": "FLR",
    "name": "Florence Airport (Amerigo Vespucci)",
    "city": "Florence",
    "region": "Tuscany",
    "country": "Italy",
    "countryCode": "IT",
    "currency": "EUR",
    "lat": 43.8100,
    "lng": 11.2051,
    "rentalCenter": "Rental offices are in a separate rental building on Via Palagio degli Spini, off the airport site, reached by a short free shuttle from outside the arrivals exit. Shuttle frequency differs between companies, so check the schedule on your voucher, especially for late arrivals.",
    "localDriving": "Italy drives on the right. Florence's historic centre is a strictly enforced ZTL with cameras, and the fine comes through the rental company with an admin fee, so park outside the centre and walk or take a tram. Most Tuscany trips use the autostrade, which charge distance-based tolls at plazas taking cash or cards, so avoid Telepass-only lanes without a tag.",
    "popularRoutes": ["Chianti", "Siena", "San Gimignano", "Pisa"],
    "terminals": ["Main Terminal"],
    "status": "queued"
  },

  // --- Wave 3: multi-airport metro siblings (US). Each shares a city page with
  // an already-present primary via the `metro` field. Facts sourced this session;
  // see inline // src comments. Unverifiable figures omitted (see report).
  {
    "slug": "hollywood-burbank",
    "iata": "BUR",
    "name": "Hollywood Burbank Airport",
    "city": "Burbank",
    "metro": "Los Angeles",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Hollywood_Burbank_Airport
    "lat": 34.2006,
    "lng": -118.3586,
    // src: https://www.hollywoodburbankairport.com/ground-transportation/rental-cars/
    "rentalCenter": "All rental brands are consolidated under one roof in the Regional Intermodal Transportation Center (RITC), with the customer-service counters on the second floor; returns use the Avenue B entrance off the Empire Avenue airport entrance. Because it is one building rather than scattered lots, there is no inter-terminal shuttle to hunt for.",
    // src: https://www.bayareafastrak.org/en/tolls/sc-express-lanes.shtml
    "localDriving": "Burbank sits in Los Angeles County. The nearest toll facilities are the cashless Metro ExpressLanes on I-10 and I-110, and every Southern California express lane requires a valid FasTrak transponder rather than cash, so check whether your rental is toll-equipped before using them.",
    "popularRoutes": ["Hollywood", "Universal Studios", "Pasadena", "Santa Monica"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "long-beach",
    "iata": "LGB",
    "name": "Long Beach Airport",
    "city": "Long Beach",
    "metro": "Los Angeles",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Long_Beach_Airport
    "lat": 33.8178,
    "lng": -118.1517,
    // src: https://www.longbeach.gov/lgb/news/long-beach-airports-rental-car-services-move-into-historic-terminal/
    "rentalCenter": "As of December 2025 the rental counters moved into the landmark Historic Terminal, just steps from where passengers exit the concourse, after three decades in modular trailers. Vehicle pickup and drop-off stays in the lot directly across from the Historic Terminal, a short walk with no shuttle needed.",
    // src: https://www.bayareafastrak.org/en/tolls/sc-express-lanes.shtml
    "localDriving": "Long Beach is in Los Angeles County, served by the cashless Metro ExpressLanes on I-10 and I-110, with Orange County's 91 Express Lanes and The Toll Roads (SR-73, 133, 241, 261) close by. All of them need a FasTrak transponder, so an un-equipped rental gets billed by plate at a higher rate.",
    "popularRoutes": ["Long Beach waterfront", "Orange County", "Los Angeles", "Huntington Beach"],
    "terminals": ["Historic Terminal"],
    "status": "ready"
  },
  {
    "slug": "ontario-california",
    "iata": "ONT",
    "name": "Ontario International Airport",
    "city": "Ontario",
    "metro": "Los Angeles",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Ontario_International_Airport
    "lat": 34.0561,
    "lng": -117.6011,
    // src: https://en.wikipedia.org/wiki/Ontario_International_Airport (consolidated ground transportation center)
    "rentalCenter": "All on-airport rental companies share one Rental Car Center at 3450 East Airport Drive, near Haven Avenue, on the east side of the airport. Free shuttles run between the passenger terminals and the center, stopping in front of the building.",
    // src: https://www.bayareafastrak.org/en/tolls/sc-express-lanes.shtml
    "localDriving": "Ontario is in San Bernardino County, near a dense toll network: the I-15 Express Lanes in Riverside County, Orange County's 91 Express Lanes and The Toll Roads, and LA's Metro ExpressLanes on I-10 and I-110. All require a FasTrak transponder, so confirm your rental is toll-equipped before you take one.",
    "popularRoutes": ["Los Angeles", "Palm Springs", "Big Bear Lake", "Riverside"],
    "terminals": ["Terminal 2", "Terminal 4"],
    "status": "ready"
  },
  {
    "slug": "oakland",
    "iata": "OAK",
    "name": "Oakland International Airport",
    "city": "Oakland",
    "metro": "San Francisco",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Oakland_International_Airport
    "lat": 37.7214,
    "lng": -122.2208,
    // src: https://www.iflyoak.com/ground-transportation/car-rentals/
    "rentalCenter": "Rental pickup is at an off-terminal Rental Car Center at 7600 Earhart Road in the airport's North Field, not inside the terminals. From Terminals 1 and 2 you take the complimentary Rental Car Shuttle, boarding at the 3rd curb (stops 3A and 3D); the ride is about 10 minutes, and during the 11:30pm-4am window buses are pre-staged at both ends.",
    // src: https://511.org/travel/bridges/paying-tolls
    "localDriving": "Every Bay Area bridge is all-electronic and cashless, including the San Francisco-Oakland Bay Bridge. FasTrak is the main payment method; a rental without a transponder either needs a short-term License Plate Account or gets a toll invoice mailed to the registered owner, usually with a rental-company admin fee on top.",
    "popularRoutes": ["San Francisco", "Berkeley", "Napa Valley", "Silicon Valley"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "san-jose",
    "iata": "SJC",
    "name": "Norman Y. Mineta San Jose International Airport",
    "city": "San Jose",
    "metro": "San Francisco",
    "region": "California",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/San_Jose_International_Airport
    "lat": 37.3631,
    "lng": -121.9286,
    // src: https://www.flysanjose.com/rental-cars + https://www.flysanjose.com/sjc-shuttle-buses
    "rentalCenter": "All brands share one Rental Car Center across from Terminal B at 1639 Airport Blvd. From Terminal B you can walk across Airport Boulevard at the crosswalks from baggage claim; from Terminal A and international arrivals you take any airport shuttle bus, which runs 24 hours every 7-10 minutes. Vehicle drop-off is open 24/7 even when a counter is not staffed.",
    // src: https://511.org/travel/bridges/paying-tolls
    "localDriving": "San Jose sits inland, but any trip north or east crosses the all-electronic, cashless Bay Area bridges (San Mateo-Hayward, Dumbarton, Bay Bridge). FasTrak is the main payment method; a rental without a transponder uses a short-term License Plate Account or gets a mailed toll invoice at a higher rate.",
    "popularRoutes": ["San Francisco", "Santa Cruz", "Monterey", "Napa Valley"],
    "terminals": ["Terminal A", "Terminal B"],
    "status": "ready"
  },
  {
    "slug": "washington-dulles",
    "iata": "IAD",
    "name": "Washington Dulles International Airport",
    "city": "Dulles",
    "metro": "Washington",
    "region": "Virginia",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Dulles_International_Airport
    "lat": 38.9444,
    "lng": -77.4558,
    // src: https://www.flydulles.com/parking-transportation/rental-cars
    "rentalCenter": "The rental companies are on-airport but not in a terminal-walkable garage: you reach them by a free shuttle bus run by each rental company. From the Baggage Claim level, go down the ramp to Doors 2 and 4 and board at Curb 2C or 2D. Some brands share a shuttle (Enterprise/National/Alamo together; Hertz/Dollar/Thrifty together), so confirm your brand before boarding.",
    // src: https://www.avis.com/en/products-and-services/services/avis-e-toll/virginia-tolls
    "localDriving": "The dedicated Dulles Access Road lanes serving the airport are free for airport trips, but the parallel Dulles Toll Road (VA-267) is all-electronic and cashless, payable only by E-ZPass, pay-by-plate or a rental e-Toll service. Virginia's Express Lanes on I-495, I-66, I-95 and I-395 are electronic-toll too, so plan for a transponder.",
    "popularRoutes": ["Washington DC", "Shenandoah National Park", "Virginia wine country", "Baltimore"],
    "terminals": ["Main Terminal", "Concourse A", "Concourse B", "Concourse C", "Concourse D"],
    "status": "ready"
  },
  {
    "slug": "washington-reagan",
    "iata": "DCA",
    "name": "Ronald Reagan Washington National Airport",
    "city": "Arlington",
    "metro": "Washington",
    "region": "Virginia",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Ronald_Reagan_Washington_National_Airport
    "lat": 38.8522,
    "lng": -77.0378,
    // src: https://www.flyreagan.com/parking-transportation/rental-cars
    "rentalCenter": "On-airport rental counters are on the first floor of Parking Garage 1. Unlike Dulles, this is reachable on foot, roughly a 10-15 minute walk from Terminals 1 and 2 following the Parking 1 signs, or by the free Rental Car/Parking airport shuttle. The off-airport brands (Avis and Budget) run their own shuttles instead.",
    // src: https://www.avis.com/en/products-and-services/services/avis-e-toll/virginia-tolls
    "localDriving": "Reagan National sits directly off the George Washington Memorial Parkway. The wider Virginia toll context is cashless electronic tolling (E-ZPass or pay-by-plate) on the Express Lanes and the Dulles Toll Road, so a rental without a transponder is billed by plate at a higher rate.",
    "popularRoutes": ["Washington DC", "Mount Vernon", "Old Town Alexandria", "Annapolis"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "chicago-midway",
    "iata": "MDW",
    "name": "Chicago Midway International Airport",
    "city": "Chicago",
    "metro": "Chicago",
    "region": "Illinois",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Midway_International_Airport
    "lat": 41.7861,
    "lng": -87.7525,
    // src: https://www.flychicago.com/midway/tofrom/rentalcar/pages/default.aspx
    "rentalCenter": "Rental cars at Midway are not at the terminal: every company is consolidated at the off-airport Midway Rental Car Facility at 5150 W. 55th Street. You take a free rental-car shuttle from Lower Level Door #2, which the airport runs 24/7 scheduled every 15 minutes.",
    // src: https://wwd.illinoistollway.com/help + https://en.wikipedia.org/wiki/I-Pass
    "localDriving": "Midway itself is reached on non-tolled roads (the I-55 Stevenson Expressway and S. Cicero Ave), but the Illinois Tollway roads you hit leaving the metro, like the Tri-State (I-294), are all-electronic and cashless. Pay with an I-PASS transponder (interoperable with E-ZPass) or Pay Online afterward; skip it and you are billed by plate at roughly double the I-PASS rate plus a per-toll invoice fee.",
    "popularRoutes": ["Downtown Chicago", "Indiana Dunes", "Milwaukee", "Starved Rock"],
    "terminals": ["Concourse A", "Concourse B", "Concourse C"],
    "status": "ready"
  },
  {
    "slug": "west-palm-beach",
    "iata": "DJT",
    "name": "President Donald J. Trump International Airport",
    "city": "West Palm Beach",
    "metro": "Miami",
    "region": "Florida",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Palm_Beach_International_Airport
    "lat": 26.6831,
    "lng": -80.0956,
    // name/code change src: https://en.wikipedia.org/wiki/Palm_Beach_International_Airport (renamed 9 Jul 2026; IATA PBI -> DJT on 18 Aug 2026)
    // pickup src: https://flydjt.org/ground/car-rental/
    "rentalCenter": "West Palm Beach's airport, long known as Palm Beach International (PBI) and renamed President Donald J. Trump International Airport in 2026 (its IATA code changed from PBI to DJT), keeps rental pickup on-site: the airport's own site states car rental services are in Baggage Claim on Level 1 of the terminal, so no shuttle for the on-airport brands. Several off-airport providers operate under county permit and run their own courtesy shuttles.",
    // src: https://en.wikipedia.org/wiki/SunPass + https://95express.com/who-can-use-95-express/
    "localDriving": "Florida is an all-electronic tolling state with no cash booths. Driving from the airport you meet Florida's Turnpike and the I-95 express lanes; a SunPass transponder is cheapest, toll-by-plate bills the registered owner at roughly double (then the rental firm bills you back with an admin fee), and the I-95 express lanes require a transponder and do not accept toll-by-plate at all.",
    "popularRoutes": ["Palm Beach", "Boca Raton", "Fort Lauderdale", "Miami"],
    "terminals": ["Concourse A", "Concourse B", "Concourse C"],
    "status": "ready"
  },
  {
    "slug": "dallas-love-field",
    "iata": "DAL",
    "name": "Dallas Love Field",
    "city": "Dallas",
    "metro": "Dallas",
    "region": "Texas",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/Dallas_Love_Field
    "lat": 32.8472,
    "lng": -96.8517,
    // src: https://www.dallas-lovefield.com/passenger-services/ground-transportation/rental-cars
    "rentalCenter": "Each rental company has a counter in the hallway leading to baggage claim, with vehicle shuttles picking up and dropping off on the transportation lower level, so counters and pickup sit at the same terminal with no off-airport transfer. Love Field is a single-terminal airport about 6 miles northwest of downtown Dallas.",
    // src: https://www.ntta.org/get-a-tolltag + https://en.wikipedia.org/wiki/President_George_Bush_Turnpike
    "localDriving": "North Texas toll roads like the Dallas North Tollway and the President George Bush Turnpike are run by NTTA and are all-electronic, with no cash booths. Pay with a prepaid TollTag (lowest rate) or get billed by plate as ZipCash at roughly double; a rental without a tag is billed ZipCash with a rental-company admin fee on top.",
    "popularRoutes": ["Downtown Dallas", "Fort Worth", "Arlington", "Plano"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "houston-hobby",
    "iata": "HOU",
    "name": "William P. Hobby Airport",
    "city": "Houston",
    "metro": "Houston",
    "region": "Texas",
    "country": "United States",
    "countryCode": "US",
    "currency": "USD",
    // src: https://en.wikipedia.org/wiki/William_P._Hobby_Airport
    "lat": 29.6456,
    "lng": -95.2789,
    // src: https://www.fly2houston.com/hou/ground-transportation/app-rental-cars/
    "rentalCenter": "Rental cars at Hobby are off-airport, reached by a free courtesy shuttle boarded at Curb Zone 1 outside Baggage Claim on the Arrivals level (follow the Ground Transportation / Rental Car Shuttle signs). The airport runs courtesy shuttle service between the terminal and the rental car facilities.",
    // src: https://www.hctra.org + https://en.wikipedia.org/wiki/Harris_County_Toll_Road_Authority
    "localDriving": "Houston's tollways around Hobby, the Sam Houston Tollway / Beltway 8 and the Hobby Airport Connector run by HCTRA, are electronic-only; cash lanes on the Sam Houston Tollway closed in 2022 and the Airport Connector is EZ TAG only. An EZ TAG (or interoperable TxTag) is required, though I-45 and US-59 reach downtown from Hobby toll-free.",
    "popularRoutes": ["Downtown Houston", "Galveston", "NASA Space Center", "Kemah"],
    "terminals": ["Central Concourse", "West Concourse"],
    "status": "ready"
  },

  // --- Wave 4: multi-airport metro siblings (UK/EU). Sourced this session; see
  // inline // src. UK context uses VAT / ULEZ / Congestion Charge / Dart Charge
  // (NOT US toll concepts); FR uses peage + Crit'Air; ES notes the toll-free
  // AP-7; IT uses autostrade tolls + ZTL. Figures no official page published are
  // omitted, not guessed. London/Paris/Barcelona siblings are "ready"; Rome
  // Ciampino is "queued" to match its anchor FCO (Rome metro stays noindex).
  {
    "slug": "london-gatwick",
    "iata": "LGW",
    "name": "London Gatwick Airport",
    "city": "Gatwick",
    "metro": "London",
    "region": "England",
    "country": "United Kingdom",
    "countryCode": "GB",
    "currency": "GBP",
    // src: https://en.wikipedia.org/wiki/Gatwick_Airport
    "lat": 51.14806,
    "lng": -0.19028,
    // src: https://www.enterprise.co.uk/en/car-hire-locations/uk/london-gatwick-airport-u130.html (South Terminal, Lower Forecourt Road, RH6 0NP) + https://en.wikipedia.org/wiki/Gatwick_Airport (inter-terminal monorail)
    "rentalCenter": "All car hire is collected at the Car Rental Centre outside the South Terminal on Level 0 (Lower Forecourt Road, RH6 0NP). If you land at the North Terminal, take the free inter-terminal monorail from Level 1 to the South Terminal, then go down to Level 0 and follow the Car Rental signs.",
    // src (ULEZ/Congestion Charge): https://tfl.gov.uk/modes/driving/ultra-low-emission-zone + https://tfl.gov.uk/modes/driving/congestion-charge
    "localDriving": "You drive on the left. Gatwick sits just off the M23, which joins the M25 orbital (notorious for jams) about 45 km south of central London. Driving into the centre adds the Congestion Charge (£18 a day if paid on or before the travel day) between 07:00 and 18:00 on weekdays, and the London-wide ULEZ charges £12.50 a day for a non-compliant car; a rental that trips either bills you back with a fee on top. The A23/M23 runs south to Brighton and the Sussex coast.",
    "popularRoutes": ["Brighton", "The South Downs", "Sussex coast", "London"],
    "terminals": ["North Terminal", "South Terminal"],
    "status": "ready"
  },
  {
    "slug": "london-stansted",
    "iata": "STN",
    "name": "London Stansted Airport",
    "city": "Stansted",
    "metro": "London",
    "region": "England",
    "country": "United Kingdom",
    "countryCode": "GB",
    "currency": "GBP",
    // src: https://en.wikipedia.org/wiki/Stansted_Airport
    "lat": 51.885,
    "lng": 0.235,
    // src: https://www.stanstedairport.com/at-the-airport/car-rental/ (Car Rental Village, Coopers End Road CM24 1SJ, free bus every 10 min)
    "rentalCenter": "Car hire is off the terminal at the Car Rental Village on Coopers End Road (CM24 1SJ), reached by a free transfer bus from the terminal forecourt about every 10 minutes, seven days a week. Individual desk hours vary, so check your supplier before a late arrival.",
    // src (Dart Charge): https://www.gov.uk/pay-dartford-crossing-charge/charges ; (ULEZ/CC) https://tfl.gov.uk/modes/driving/ultra-low-emission-zone
    "localDriving": "You drive on the left. Stansted sits on the M11, which runs south to central London and north to Cambridge, and meets the M25 orbital. The eastern M25 crosses the Thames at the Dartford Crossing, where the Dart Charge applies (£2.80 pre-paid or £3.50 pay-as-you-go for a car, for crossings between 06:00 and 22:00, payable by midnight the next day). Driving into central London adds the Congestion Charge and the London-wide ULEZ.",
    "popularRoutes": ["Cambridge", "London", "Colchester", "Harwich"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "london-luton",
    "iata": "LTN",
    "name": "London Luton Airport",
    "city": "Luton",
    "metro": "London",
    "region": "England",
    "country": "United Kingdom",
    "countryCode": "GB",
    "currency": "GBP",
    // src: https://en.wikipedia.org/wiki/Luton_Airport
    "lat": 51.87472,
    "lng": -0.36833,
    // src: https://www.london-luton.co.uk/to-and-from-lla/car (off-terminal Car Hire Centre, free shuttle from Bus Bay C). Brand list OMITTED: the official page says "approved suppliers" but names none.
    "rentalCenter": "Car hire is at an off-terminal Car Hire Centre reached by a free shuttle bus from Bus Bay C, outside the front of the terminal. The airport's own page refers only to its \"approved suppliers\" and does not name the brands, so check your booking for the operator.",
    // src (Dart Charge): https://www.gov.uk/pay-dartford-crossing-charge/charges ; (ULEZ/CC) https://tfl.gov.uk/modes/driving/congestion-charge
    "localDriving": "You drive on the left. Luton sits just off the M1, which runs south to central London and north to Milton Keynes and the Midlands, and links to the M25 orbital and the Dartford Crossing (Dart Charge: £2.80 pre-paid or £3.50 pay-as-you-go for a car, 06:00-22:00). Driving into central London adds the Congestion Charge and the London-wide ULEZ (£12.50 a day for a non-compliant car).",
    "popularRoutes": ["Milton Keynes", "St Albans", "London", "The Midlands"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "london-city",
    "iata": "LCY",
    "name": "London City Airport",
    "city": "London",
    "metro": "London",
    "region": "England",
    "country": "United Kingdom",
    "countryCode": "GB",
    "currency": "GBP",
    // src: https://en.wikipedia.org/wiki/London_City_Airport
    "lat": 51.50528,
    "lng": 0.05528,
    // src: https://www.avis.co.uk/drive-avis/car-hire-locations/europe/united-kingdom/england/london/london-city-airport (E16 2PX; returns cabin on Hartmann Road). Airport's own page 403'd this session, so only Avis/Budget are confirmed.
    "rentalCenter": "Car-hire desks are in a Car Rental building just outside the terminal: leave the main entrance and turn left. Collected vehicles sit in the parking yard on Hartmann Road a short walk away (postcode E16 2PX).",
    // src (ULEZ/CC): https://tfl.gov.uk/modes/driving/ultra-low-emission-zone + https://tfl.gov.uk/modes/driving/congestion-charge
    "localDriving": "You drive on the left. London City sits in the Docklands inside the London-wide ULEZ, so a non-compliant car is charged £12.50 a day from the moment you leave the lot. The A13 and A1020 run west into the City and Canary Wharf and east toward Essex, and the A406 North Circular links to the M11 and M25. Central London below the Congestion Charge boundary adds £18 a day on weekdays 07:00-18:00.",
    "popularRoutes": ["Canary Wharf", "Essex", "The City of London", "Greenwich"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "london-southend",
    "iata": "SEN",
    "name": "London Southend Airport",
    "city": "Southend",
    "metro": "London",
    "region": "England",
    "country": "United Kingdom",
    "countryCode": "GB",
    "currency": "GBP",
    // src: https://en.wikipedia.org/wiki/London_Southend_Airport
    "lat": 51.57028,
    "lng": 0.69333,
    // src: https://londonsouthendairport.com/getting-to-and-from/car-hire/ (desk inside Arrivals Hall; Green Motion the only brand named)
    "rentalCenter": "Car rental is handled from a desk inside the Arrivals Hall of the terminal, which sits right next to Southend Airport railway station. Green Motion is the only brand the airport's own page names.",
    // src (Dart Charge): https://www.gov.uk/pay-dartford-crossing-charge/charges ; (ULEZ/CC) https://tfl.gov.uk/modes/driving/ultra-low-emission-zone
    "localDriving": "You drive on the left. Southend is the furthest of the London airports from the centre, about 60 km east. The A127 and A13 run west toward London and meet the M25 orbital and the Dartford Crossing (Dart Charge: £2.80 pre-paid or £3.50 pay-as-you-go for a car, 06:00-22:00). The Congestion Charge applies in central London, and the London-wide ULEZ (£12.50 a day for a non-compliant car) once you cross into the London boroughs.",
    "popularRoutes": ["Southend-on-Sea", "London", "Chelmsford", "Colchester"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "paris-orly",
    "iata": "ORY",
    "name": "Paris Orly Airport",
    "city": "Orly",
    "metro": "Paris",
    "region": "Ile-de-France",
    "country": "France",
    "countryCode": "FR",
    "currency": "EUR",
    // src: https://en.wikipedia.org/wiki/Orly_Airport
    "lat": 48.72333,
    "lng": 2.37944,
    // src: https://www.enterprise.fr/en/car-hire-locations/fr/paris-orly-airport-f5ac.html (desk on arrivals level, cars one level down; Enterprise collects from Orly 3). Airport's own page (parisaeroport.fr) bot-blocked, so the full brand list is not stated.
    "rentalCenter": "Rental desks are on the arrivals level of the terminal, with the cars one level down in the terminal car park; Enterprise, for example, collects from the Orly 3 junction building. Confirm your exact terminal and meeting point on your voucher, since Orly 1 to 4 are linked but spread out.",
    // src (Crit'Air): https://en.wikipedia.org/wiki/Crit%27air ; (peage) https://ulys.com/autoroute/a16/
    "localDriving": "France drives on the right. Orly sits about 13 km south of central Paris off the A106, which feeds the A6 'Autoroute du Soleil' south and the Paris ring roads north. French autoroutes charge distance-based tolls (peage) at barriers taking cash, card or a telepeage tag. Driving into central Paris requires a Crit'Air emissions sticker for the Grand Paris low-emission zone; most hire cars qualify, but confirm the car carries a valid sticker.",
    "popularRoutes": ["Versailles", "Fontainebleau", "Paris", "Disneyland Paris"],
    "terminals": ["Orly 1", "Orly 2", "Orly 3", "Orly 4"],
    "status": "ready"
  },
  {
    "slug": "paris-beauvais",
    "iata": "BVA",
    "name": "Beauvais-Tille Airport",
    "city": "Beauvais",
    "metro": "Paris",
    "region": "Hauts-de-France",
    "country": "France",
    "countryCode": "FR",
    "currency": "EUR",
    // src: https://en.wikipedia.org/wiki/Beauvais%E2%80%93Till%C3%A9_Airport
    "lat": 49.45444,
    "lng": 2.11278,
    // src: https://www.aeroportparisbeauvais.com/en/access-parking/car-rental (single dedicated car-rental hall signposted from both terminals)
    "rentalCenter": "The airport has a single hall dedicated to the car-rental agencies in the heart of the compact airport, signposted from both terminals, so every desk sits together rather than split by terminal.",
    // src (distance): https://en.wikipedia.org/wiki/Beauvais%E2%80%93Till%C3%A9_Airport ; (A16 tolled) https://ulys.com/autoroute/a16/ ; (Crit'Air) https://en.wikipedia.org/wiki/Crit%27air
    "localDriving": "France drives on the right. Beauvais is about 69 km north-northwest of Paris, and the usual route in is the A16 autoroute, a tolled (peage) motorway with barriers taking cash, card or a telepeage tag. The A16 also runs north through Amiens toward Calais and the coast. Driving into central Paris requires a Crit'Air emissions sticker for the Grand Paris low-emission zone.",
    "popularRoutes": ["Paris", "Amiens", "Beauvais", "Calais"],
    "terminals": ["Terminal 1", "Terminal 2"],
    "status": "ready"
  },
  {
    "slug": "girona",
    "iata": "GRO",
    "name": "Girona-Costa Brava Airport",
    "city": "Girona",
    "metro": "Barcelona",
    "region": "Catalonia",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    // src: https://en.wikipedia.org/wiki/Girona%E2%80%93Costa_Brava_Airport
    "lat": 41.90083,
    "lng": 2.76056,
    // src: https://www.aena.es/en/girona-costa-brava/airport-services/car-hire.html (single small terminal; per-desk location block is JS-rendered and did not load, so not stated as fact)
    "rentalCenter": "Girona is a single small terminal, so the car-hire desks sit together inside the terminal with the collection cars in the adjacent airport car park. Check your voucher for the exact desk, since Aena's car-hire page lists the suppliers but did not render the per-desk location this session.",
    // src (AP-7 toll-free 2021): https://www.catalannews.com/society-science/item/crashes-with-injuries-on-ap-7-up-28-since-toll-removal ; (distances) https://en.wikipedia.org/wiki/Girona%E2%80%93Costa_Brava_Airport ; (ZBE) https://ajuntament.barcelona.cat/qualitataire/en/low-emission-zone/what-barcelona-ring-roads-low-emission-zone
    "localDriving": "Spain drives on the right. Girona is about 74 km north of Barcelona and 12.5 km from Girona city, linked down the coast by the AP-7 motorway, which became toll-free across Catalonia in September 2021, so that corridor no longer has barriers. Spanish quotes include 21% VAT. Barcelona's low-emission zone (ZBE Rondes) restricts unlabelled older cars inside the ring roads on weekdays, though modern hire cars normally qualify.",
    "popularRoutes": ["Costa Brava", "Girona", "Barcelona", "Figueres"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "reus",
    "iata": "REU",
    "name": "Reus Airport",
    "city": "Reus",
    "metro": "Barcelona",
    "region": "Catalonia",
    "country": "Spain",
    "countryCode": "ES",
    "currency": "EUR",
    // src: https://en.wikipedia.org/wiki/Reus_Airport
    "lat": 41.1475,
    "lng": 1.16722,
    // src: https://www.aena.es/en/reus/airport-services/car-hire.html (integrated terminal; desks on Floor 0 near arrivals)
    "rentalCenter": "Reus is one integrated terminal, and the car-hire desks Aena lists sit on the ground floor (Floor 0) near arrivals, with the cars in the adjacent parking.",
    // src (AP-7 toll-free): https://www.catalannews.com/society-science/item/crashes-with-injuries-on-ap-7-up-28-since-toll-removal ; (distances) https://en.wikipedia.org/wiki/Reus_Airport ; (ZBE) https://ajuntament.barcelona.cat/qualitataire/en/low-emission-zone/what-barcelona-ring-roads-low-emission-zone
    "localDriving": "Spain drives on the right. Reus is about 103 km southwest of Barcelona and 8 km from Tarragona, close to the Salou and PortAventura resort strip. The AP-7 around Tarragona became toll-free in 2021 (the Tarragona-Alicante stretch had already dropped its toll in 2020), so routes here no longer have toll barriers. Spanish quotes include 21% VAT, and Barcelona's low-emission zone applies if you drive into the city.",
    "popularRoutes": ["Salou", "PortAventura World", "Tarragona", "Barcelona"],
    "terminals": ["Main Terminal"],
    "status": "ready"
  },
  {
    "slug": "rome-ciampino",
    "iata": "CIA",
    "name": "Rome Ciampino Airport",
    "city": "Ciampino",
    "metro": "Rome",
    "region": "Lazio",
    "country": "Italy",
    "countryCode": "IT",
    "currency": "EUR",
    // src: https://en.wikipedia.org/wiki/Ciampino%E2%80%93G._B._Pastine_International_Airport
    "lat": 41.79944,
    "lng": 12.59722,
    // src: https://www.adr.it/web/aeroporti-di-roma-en/pax-cia-car-rental (desks operate from car parks P6/P8/P12, free shuttle, return to same park)
    "rentalCenter": "Ciampino's rental companies operate from three car parks, P6, P8 and P12, each reached by a free shuttle to and from the single terminal, and you return the car to the same car park where you collected it. Follow your voucher for which park your supplier uses.",
    // src (distance + ZTL): https://en.wikipedia.org/wiki/Ciampino%E2%80%93G._B._Pastine_International_Airport + https://en.wikipedia.org/wiki/Limited_traffic_zone ; (Telepass) https://en.wikipedia.org/wiki/Telepass
    "localDriving": "Italy drives on the right. Ciampino is about 12 km southeast of central Rome, whose historic centre is a camera-enforced ZTL (limited-traffic zone): entering in a hire car usually comes back months later as a fine plus the rental company's admin fee. Italian autostrade charge distance-based tolls at plazas taking cash or card, so never enter a Telepass-only lane without a tag. Via Appia Nuova (SS7) runs up to the Castelli Romani wine towns nearby.",
    "popularRoutes": ["Rome", "Frascati & the Castelli Romani", "Naples", "Amalfi Coast"],
    "terminals": ["Main Terminal"],
    "status": "queued"
  },
  {
    slug: "nashville",
    iata: "BNA",
    name: "Nashville International Airport",
    city: "Nashville",
    region: "Tennessee",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    lat: 36.1267,
    lng: -86.6782,
    rentalCenter:
      "On-airport rental counters sit on Level 1, the ground transportation level of BNA's single main terminal, near baggage claim. A short walk across Terminal Drive reaches the rental garage area near Terminal Garage 1. BNA is currently building a new Consolidated Rental Car Facility, for around 4,700 vehicles, on the former Terminal Lot A as part of its ongoing BNA Vision expansion, which will eventually replace the current setup.",
    localDriving:
      "BNA sits just off I-40 and near I-24, both reachable via Briley Parkway (TN-155), which loops around the airport. Tennessee has no toll roads statewide, so a rental trip from BNA typically won't hit any tolls. Winter can occasionally bring ice storms that slow traffic on I-40 and I-24, and spring and summer bring a real risk of severe thunderstorms.",
    popularRoutes: ["Great Smoky Mountains National Park", "Memphis", "Franklin", "Chattanooga"],
    terminals: ["Concourse B", "Concourse C", "Concourse D"],
    status: "ready",
  },
];

// "ready" = live: surfaced in nav/home/hub and in the sitemap, indexable.
// "queued" = built (so pages exist and the price cron can warm data) but held
// back: noindex, not in the sitemap, not linked from nav/home/hub. Promote to
// "ready" in weekly batches of ~25-30 (staggered release indexes far better
// than dumping every page at once).
export const READY_AIRPORTS = AIRPORTS.filter((a) => a.status === "ready");
// Every airport that should get a statically-built page.
export const BUILT_AIRPORTS = AIRPORTS.filter(
  (a) => a.status === "ready" || a.status === "queued"
);

export function getAirport(slug) {
  return AIRPORTS.find((a) => a.slug === slug) || null;
}

const CURRENCY_SYMBOLS = {
  USD: "$",
  GBP: "£",
  EUR: "€",
  AED: "AED ",
  MXN: "MX$",
  ISK: "kr ",
  NZD: "NZ$",
};

export function currencySymbol(code) {
  return CURRENCY_SYMBOLS[code] || `${code} `;
}

// Format a km distance in the unit the airport's audience expects: miles for the
// US and UK, kilometres everywhere else. Data is stored in km; this converts only
// for display.
const IMPERIAL = new Set(["US", "GB"]);
export function formatDistance(km, airport) {
  if (airport && IMPERIAL.has(airport.countryCode)) {
    return `${Math.round(km * 0.621371)} miles`;
  }
  return `${km} km`;
}

// Haversine distance in km, used for the "nearby airports" internal-linking block.
function distanceKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export function nearbyAirports(airport, limit = 3) {
  // Relevance over raw distance: same country first, then same region, then the
  // rest by distance. A 5000 km "nearby" link helps nobody.
  const rank = (a) =>
    a.countryCode === airport.countryCode ? 0 : a.region === airport.region ? 1 : 2;
  return READY_AIRPORTS.filter((a) => a.slug !== airport.slug)
    .map((a) => ({ ...a, km: distanceKm(airport, a) }))
    .sort((x, y) => rank(x) - rank(y) || x.km - y.km)
    .slice(0, limit);
}
