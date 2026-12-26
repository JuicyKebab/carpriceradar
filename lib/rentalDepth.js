// Per-terminal pickup directions and per-brand counter hours, from the airport's
// and the rental brands' own pages (url per row). Checked on DEPTH_CHECKED.
// Missing data is left out, never filled in.
export const DEPTH_CHECKED = { iso: "2026-12-26", label: "26 December 2026" };

export const RENTAL_DEPTH = {
 "phoenix-sky-harbor": {
  "terminals": [],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "Sun-Sat, Open 24 hrs",
    "afterHoursReturn": "24 hour drop off",
    "url": "https://www.avis.com/en/locations/us/az/phoenix/phxt01"
   }
  ]
 },
 "honolulu": {
  "terminals": [
   {
    "terminal": "Terminal 1",
    "where": "Rental car shuttle from the ground level median (blue & white curb) across the middle elevator/escalators between Baggage Claim 8 and 9; rental counters on Level 2 of the CONRAC",
    "frequency": null,
    "url": "https://airports.hawaii.gov/hnl/getting-to-from/ground-transportation/car-rentals/"
   },
   {
    "terminal": "Terminal 2",
    "where": "Baggage Claims 19-31 are within walking distance of the CONRAC entrances; International Arrivals (Baggage Claims 16-18): shuttle at ground level median (blue & white curb) across Baggage Claim 18; rental companies on Level 2",
    "frequency": "4 a.m. to midnight (the facility's hours)",
    "url": "https://airports.hawaii.gov/hnl/getting-to-from/ground-transportation/car-rentals/"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "5:00 AM to 1:00 AM, seven days a week",
    "afterHoursReturn": null,
    "url": "https://www.avis.com/en/locations/nam/us/hi/honolulu-oahu/hnl"
   }
  ]
 },
 "seattle-tacoma": {
  "terminals": [
   {
    "terminal": "Main Terminal",
    "where": "Two pickup areas on the lower drive at the baggage claim level: the north end near Alaska Airlines, or the south end near the international airlines",
    "frequency": "24 hours a day",
    "url": "https://www.portseattle.org/sea/ground-transportation/rental-car"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "open 24 hours every day",
    "afterHoursReturn": "Park in the car return area on Level 1 of the parking garage; put the completed contract and keys in the key drop box at the return counter",
    "url": "https://www.avis.com/en/locations/nam/us/wa/seatac/sea"
   }
  ]
 },
 "san-francisco": {
  "terminals": [],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "open 24 hours, seven days a week",
    "afterHoursReturn": "24-hour drop-off",
    "url": "https://www.avis.com/en/locations/nam/us/ca/san-francisco/sfo"
   }
  ]
 },
 "las-vegas-harry-reid": {
  "terminals": [
   {
    "terminal": "Terminal 1",
    "where": "Go to Ground Transportation on Level 1 from Baggage Claim; Rental Car Shuttle stop outside doors 10 and 11",
    "frequency": null,
    "url": "https://www.harryreidairport.com/rental-cars"
   },
   {
    "terminal": "Terminal 3",
    "where": "Go to Ground Transportation on Level Zero from Baggage Claim; Rental Car Shuttle stops at both ends of the terminal",
    "frequency": null,
    "url": "https://www.harryreidairport.com/rental-cars"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "Sun-Sat, open 24 hrs",
    "afterHoursReturn": "24-hour drop-off; if no agent is there, leave the keys in the car, note mileage and fuel, and get your receipt at the counter upstairs",
    "url": "https://www.avis.com/en/locations/nam/us/nv/las-vegas/las"
   },
   {
    "brand": "Hertz",
    "hours": "Mon-Sun 24 hours",
    "afterHoursReturn": null,
    "url": "https://www.hertz.com/us/en/location/unitedstates/nevada/lasvegas/last11"
   }
  ]
 },
 "denver": {
  "terminals": [
   {
    "terminal": "Jeppesen Terminal",
    "where": "Free shuttle from Terminal Level 5, Island 4, outside doors 505-513 (east side) and 504-512 (west side); all rental counters are off-site",
    "frequency": null,
    "url": "https://www.flydenver.com/parking-and-transportation/to-and-from/rental-cars/"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": null,
    "afterHoursReturn": "Drop-off available around the clock; follow Car Rental Return signs",
    "url": "https://www.avis.com/en/locations/nam/us/co/denver/den"
   }
  ]
 },
 "new-york-jfk": {
  "terminals": [
   {
    "terminal": "All terminals (1, 4, 5, 7, 8)",
    "where": "Take the AirTrain from any terminal to Federal Circle; the ride between the terminals and Federal Circle is free",
    "frequency": "AirTrain every 5 to 15 minutes",
    "url": "https://www.jfkairport.com/transportation/car-rentals"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "open 24 hours, every day",
    "afterHoursReturn": "Park, lock, put keys in the key drop box in the return area; checked in next business day if location closed",
    "url": "https://www.avis.com/en/locations/nam/us/ny/jamaica/jfk"
   }
  ]
 },
 "new-york-lga": {
  "terminals": [
   {
    "terminal": "Terminal A",
    "where": "Follow Rental Car Shuttles signs to the designated spot outside the terminal",
    "frequency": null,
    "url": "https://www.laguardiaairport.com/transportation/car-rentals"
   },
   {
    "terminal": "Terminal B",
    "where": "Follow Rental Car Shuttles signs to the pickup spot near the ground transportation level at Zone 4",
    "frequency": null,
    "url": "https://www.laguardiaairport.com/transportation/car-rentals"
   },
   {
    "terminal": "Terminal C",
    "where": "Follow Rental Car Shuttles signs to the designated spot near the transportation center",
    "frequency": null,
    "url": "https://www.laguardiaairport.com/transportation/car-rentals"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "Sun-Sat, open 24 hrs",
    "afterHoursReturn": "24 hour drop off; park and lock, put contract and keys in the Drop Box in the Returns area",
    "url": "https://www.avis.com/en/locations/nam/us/ny/flushing/lga"
   }
  ]
 },
 "miami": {
  "terminals": [
   {
    "terminal": "All terminals",
    "where": "Take the MIA Mover from its station on the 3rd level between the Dolphin and Flamingo garages, reached by the third-level moving walkways",
    "frequency": null,
    "url": "https://www.miami-airport.com/car-rentals.asp"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": null,
    "afterHoursReturn": "Go to Level 2 Car Returns, record mileage and fuel, leave keys with car, do not lock; get receipt on Level 4",
    "url": "https://www.avis.com/en/locations/nam/us/fl/miami/mia"
   }
  ]
 },
 "atlanta": {
  "terminals": [
   {
    "terminal": "Domestic Terminal",
    "where": "SkyTrain (free, 24 hours) from the West Transportation curb to the Rental Car Center",
    "frequency": null,
    "url": "https://www.atl.com/ground-transportation/"
   },
   {
    "terminal": "International Terminal",
    "where": "Terminal-to-terminal shuttle connects the International Terminal with the Rental Car Center",
    "frequency": "about every 15 minutes, 24 hours a day",
    "url": "https://www.atl.com/ground-transportation/"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": "open 24 hours a day, seven days a week",
    "afterHoursReturn": "24 hour drop off",
    "url": "https://www.avis.com/en/locations/nam/us/ga/college-park/atl"
   }
  ]
 },
 "los-angeles-lax": {
  "terminals": [
   {
    "terminal": "All terminals",
    "where": "Rental car shuttles pick up at the purple Rental Car Shuttles signs on the outer curb of the Lower/Arrivals level, outside baggage claim",
    "frequency": null,
    "url": "https://www.flylax.com/lax-traffic-and-ground-transportation"
   }
  ],
  "suppliers": [
   {
    "brand": "Avis",
    "hours": null,
    "afterHoursReturn": "Return Center counter staffed at all times",
    "url": "https://www.avis.com/en/locations/nam/us/ca/los-angeles/lax"
   },
   {
    "brand": "Hertz",
    "hours": "24HR every day",
    "afterHoursReturn": null,
    "url": "https://www.hertz.com/us/en/location/unitedstates/california/losangeles/laxt15"
   }
  ]
 },
 "san-diego": {
  "terminals": [],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "5:30 AM to 11:59 PM every day",
    "afterHoursReturn": "After-hours returns available (counter on first floor, returns on second floor; shared lane for Enterprise, National and Alamo)",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/ca/san-diego-international-airport-323m.html"
   }
  ]
 },
 "santa-ana-sna": {
  "terminals": [
   {
    "terminal": "Terminals A and B",
    "where": "On-site rental counters on the Arrival (lower) Level between Terminals A and B, across from the John Wayne statue; pickup/return at Level 0 of Parking Structures A2 and B2 (elevator down in A2, B2 or the Ground Transportation Center)",
    "frequency": null,
    "url": "https://www.ocair.com/travelers/parking-transport/rental-cars/"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "06:00 AM - 11:30 PM every day",
    "afterHoursReturn": "After-hours returns available",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/ca/orange-county-john-wayne-airport-320m.html"
   }
  ]
 },
 "sacramento": {
  "terminals": [],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "7:00 AM to 11:59 PM every day",
    "afterHoursReturn": "After-Hours Returns Available",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/ca/sacramento-international-airport-30es.html"
   }
  ]
 },
 "portland": {
  "terminals": [
   {
    "terminal": "Main Terminal (all concourses)",
    "where": "No shuttle: on-site Rental Car Center is walkable; from baggage claim take the South Tunnel beside carousels 3 and 4 and follow Rental Car Center signs",
    "frequency": null,
    "url": "https://www.flypdx.com/Stories/rental-car-center-opens"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "5:30 AM to 11:59 PM, seven days a week",
    "afterHoursReturn": "After-hours returns available",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/or/portland-international-airport-46e1.html"
   },
   {
    "brand": "Avis",
    "hours": "Counter open 5 AM to 1 AM; return area staffed 4 AM to 11 PM",
    "afterHoursReturn": null,
    "url": "https://www.avis.com/en/locations/nam/us/or/portland/pdx"
   }
  ]
 },
 "salt-lake-city": {
  "terminals": [
   {
    "terminal": "Terminal",
    "where": "Rental counters in the Gateway Center next to the parking garage; reach via the two bridges in the baggage claim area (off-airport shuttle pickup west of the Parking Garage)",
    "frequency": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   }
  ],
  "suppliers": [
   {
    "brand": "Alamo",
    "hours": "7 a.m. to midnight",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   },
   {
    "brand": "Avis",
    "hours": "5 a.m. to 2 a.m.",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   },
   {
    "brand": "Budget",
    "hours": "24 hours",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   },
   {
    "brand": "Dollar",
    "hours": "7 a.m. to 11 p.m.",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   },
   {
    "brand": "Enterprise",
    "hours": "7 a.m. to midnight",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   },
   {
    "brand": "Hertz",
    "hours": "7 a.m. to 11 p.m.",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   },
   {
    "brand": "National",
    "hours": "7 a.m. to midnight",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   },
   {
    "brand": "Sixt",
    "hours": "7 a.m. to midnight",
    "afterHoursReturn": null,
    "url": "https://slcairport.com/parking-and-transportation/rental-cars-2/"
   }
  ]
 },
 "austin": {
  "terminals": [],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "6:30 AM to 11:59 PM, every day",
    "afterHoursReturn": "After-Hours Returns Available",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/tx/austin-bergstrom-international-airport-65v4.html"
   },
   {
    "brand": "Avis",
    "hours": "7:00 AM - 1:00 AM Sunday through Friday and 7:00 AM - 12:00 AM Saturday",
    "afterHoursReturn": null,
    "url": "https://www.avis.com/en/locations/nam/us/tx/austin/aus"
   }
  ]
 },
 "chicago-ohare": {
  "terminals": [],
  "suppliers": [
   {
    "brand": "Alamo",
    "hours": "24 hours a day, seven days a week",
    "afterHoursReturn": "Accepts returns 24 hours a day; follow car rental return signs",
    "url": "https://www.alamo.com/en_US/car-rental/locations/us/ordt71-chicago-ohare-airport.html"
   }
  ]
 },
 "dallas-fort-worth": {
  "terminals": [
   {
    "terminal": "All terminals",
    "where": "After baggage claim, follow Rental Car signs to the pickup area on the lower level and board the Rental Car shuttle. The ride takes about 10 minutes",
    "frequency": "every 10-15 minutes, 24 hours a day",
    "url": "https://www.dfwairport.com/explore/transportation/rentalcars/"
   }
  ],
  "suppliers": []
 },
 "houston-intercontinental": {
  "terminals": [
   {
    "terminal": "Terminal A",
    "where": "South side, Door A-115",
    "frequency": "every 5 minutes 7am-11pm; every 10 minutes 11pm-7am",
    "url": "https://www.fly2houston.com/iah/ground-transportation/rental-cars/"
   },
   {
    "terminal": "Terminal C",
    "where": "South side, Door C-105 or C-106",
    "frequency": "every 5 minutes 7am-11pm; every 10 minutes 11pm-7am",
    "url": "https://www.fly2houston.com/iah/ground-transportation/rental-cars/"
   },
   {
    "terminal": "Terminal E",
    "where": "West side, E-101",
    "frequency": "every 5 minutes 7am-11pm; every 10 minutes 11pm-7am",
    "url": "https://www.fly2houston.com/iah/ground-transportation/rental-cars/"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "5:00 AM to 11:59 PM daily",
    "afterHoursReturn": "After-hours returns available",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/tx/houston-george-bush-intercontinental-airport-066i.html"
   }
  ]
 },
 "minneapolis-saint-paul": {
  "terminals": [
   {
    "terminal": "Terminal 1 (Lindbergh)",
    "where": "Counters at ground level of the Silver Parking Ramp; take the underground tram to the ramp and follow wayfinding signs",
    "frequency": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "terminal": "Terminal 2 (Humphrey)",
    "where": "Counters at ground level of the Purple Ramp in the Ground Transportation Center, directly across from the terminal building",
    "frequency": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   }
  ],
  "suppliers": [
   {
    "brand": "Alamo",
    "hours": "Terminal 1: Open 24 hours; Terminal 2: 6 a.m.-12 a.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "brand": "Avis",
    "hours": "Terminal 1: 6 a.m.-1 a.m.; Terminal 2: 8 a.m.-12 a.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "brand": "Budget",
    "hours": "Terminal 1: 6 a.m.-1 a.m.; Terminal 2: 8 a.m.-12 a.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "brand": "Enterprise",
    "hours": "Terminal 1: 6 a.m.-12 a.m.; Terminal 2: 6 a.m.-12 a.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "brand": "Hertz",
    "hours": "Terminal 1: 6 a.m.-12 a.m.; Terminal 2: 6 a.m.-12 a.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "brand": "National",
    "hours": "Terminal 1: Open 24 hours; Terminal 2: 9 a.m.-8:30 p.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "brand": "Dollar",
    "hours": "Terminal 1: 6 a.m.-11 p.m.; Terminal 2: 11 a.m.-7 p.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   },
   {
    "brand": "Sixt",
    "hours": "Terminal 1: 8 a.m.-1 a.m.; Terminal 2: 8 a.m.-1 a.m.",
    "afterHoursReturn": null,
    "url": "https://www.mspairport.com/directions/ground-transportation/car-rentals"
   }
  ]
 },
 "detroit-metro": {
  "terminals": [
   {
    "terminal": "Evans Terminal",
    "where": "Ground Transportation area near arrivals curbside, lower level outside baggage claim",
    "frequency": "every 5 to 10 minutes, around the clock",
    "url": "https://www.metroairport.com/to-from-dtw/rental-cars"
   },
   {
    "terminal": "McNamara Terminal",
    "where": "Shuttle stop in the Ground Transportation Center, lower level near baggage claim",
    "frequency": "every 5 to 10 minutes, around the clock",
    "url": "https://www.metroairport.com/to-from-dtw/rental-cars"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "05:30 AM - 11:59 PM daily",
    "afterHoursReturn": null,
    "url": "https://www.enterprise.com/en/car-rental-locations/us/mi/detroit-metropolitan-airport-203c.html"
   },
   {
    "brand": "Avis",
    "hours": "Open 24 hrs",
    "afterHoursReturn": "24 hour drop off",
    "url": "https://www.avis.com/en/locations/nam/us/mi/detroit/dtw"
   },
   {
    "brand": "Hertz",
    "hours": "Mon-Sun 5:30AM-1:30AM",
    "afterHoursReturn": "Drop off 24h a day",
    "url": "https://www.hertz.com/p/car-rental/united-states/michigan/detroit/detroit-metropolitan-wayne-county-airport!"
   }
  ]
 },
 "san-antonio": {
  "terminals": [
   {
    "terminal": "Terminal A / Terminal B",
    "where": "Rental counters are in the lobby of the Consolidated Car Rental Facility; take the elevator or escalator to the Terminal B mezzanine level and cross the Sky Bridge (pedestrian bridge between Terminal A and Terminal B)",
    "frequency": null,
    "url": "https://www.sanantonio.gov/SAT/Ground-Transportation/Rental-Car"
   }
  ],
  "suppliers": []
 },
 "raleigh-durham": {
  "terminals": [
   {
    "terminal": "Terminal 1",
    "where": "Green Rental Car shuttle stop in Zone 4 outside baggage claim",
    "frequency": null,
    "url": "https://www.rdu.com/rental-cars/"
   },
   {
    "terminal": "Terminal 2",
    "where": "Green Rental Car shuttle stop in Zone 5 outside baggage claim",
    "frequency": null,
    "url": "https://www.rdu.com/rental-cars/"
   }
  ],
  "suppliers": []
 },
 "boston-logan": {
  "terminals": [
   {
    "terminal": "All terminals (A, B, C, E)",
    "where": "Blue On-Airport Shuttle buses (Routes 22, 33, 55) wait curbside on the lower level of each terminal, signed 'Shuttle Bus', to the Rental Car Center at 15 Transportation Way",
    "frequency": "generally every 5 to 6 minutes",
    "url": "https://www.massport.com/logan-airport/getting-to-logan/car-rentals"
   }
  ],
  "suppliers": []
 },
 "newark": {
  "terminals": [
   {
    "terminal": "Terminal A",
    "where": "Rental Car Center is walking distance from Terminal A (Terminal A parking garage, Levels 1-3: Dollar, Hertz, Sixt, Thrifty L1; Alamo, Enterprise, National L2; Avis, Budget, Drivo, Payless L3)",
    "frequency": null,
    "url": "https://www.newarkairport.com/transportation/car-rentals"
   },
   {
    "terminal": "Terminal B / Terminal C",
    "where": "Take the AirTrain to the Terminal A AirTrain station, then follow signs to the Rental Car Center",
    "frequency": null,
    "url": "https://www.newarkairport.com/transportation/car-rentals"
   }
  ],
  "suppliers": []
 },
 "baltimore": {
  "terminals": [
   {
    "terminal": "Terminal (all concourses)",
    "where": "Free courtesy shuttle from the Inner Curb of Arrivals/Lower Level at Doors 1, 11 or 16, to the Rental Car Facility at 7432 New Ridge Rd; delays possible at peak times",
    "frequency": null,
    "url": "https://bwiairport.com/to-from-bwi/transportation/rental-cars/"
   }
  ],
  "suppliers": []
 },
 "orlando": {
  "terminals": [
   {
    "terminal": "Terminal A / Terminal B",
    "where": "Alamo, Enterprise, National counters Level R1; Avis, Budget, Dollar, Hertz, Payless, Thrifty Level R2; Sixt Level P1. Returns vary by terminal (e.g. Avis/Budget/Payless return A: R1, B: R2; Dollar/Hertz/Thrifty return A: R2, B: R1)",
    "frequency": null,
    "url": "https://www.flymco.com/rental-cars/"
   },
   {
    "terminal": "Terminal C",
    "where": "Pick-up and return in Parking C1 (Alamo, Enterprise, National, Sixt) or Parking C2 (Avis, Budget, Dollar, Hertz, Payless, Thrifty)",
    "frequency": null,
    "url": "https://www.flymco.com/rental-cars/"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "7:00 AM to 11:59 PM daily",
    "afterHoursReturn": "After-hours returns available",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/fl/orlando-international-airport-07v1.html"
   }
  ]
 },
 "fort-lauderdale": {
  "terminals": [
   {
    "terminal": "Terminal 1",
    "where": "Follow RCC signs to the Concourse B pedestrian bridge near the Concourse B security checkpoint, Level 2",
    "frequency": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "terminal": "Terminals 2, 3, 4",
    "where": "Free shuttle bus at the passenger pick-up area outside baggage claim, lower level (Arrivals)",
    "frequency": "RCC shuttle runs every 10 minutes, 24 hours a day",
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   }
  ],
  "suppliers": [
   {
    "brand": "Ace",
    "hours": "24/7",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "brand": "Alamo",
    "hours": "5 AM to Midnight",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "brand": "Avis",
    "hours": "24/7",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "brand": "Budget",
    "hours": "24/7",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "brand": "Dollar",
    "hours": "4 AM to 1 AM",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "brand": "Enterprise",
    "hours": "5 AM to Midnight",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "brand": "Fox",
    "hours": "5 AM to 1 AM",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   },
   {
    "brand": "Hertz",
    "hours": "4 AM to 2 AM",
    "afterHoursReturn": null,
    "url": "https://www.broward.org/airport/Passengers/Transportation/rentalcars"
   }
  ]
 },
 "tampa": {
  "terminals": [
   {
    "terminal": "Main Terminal / Airsides",
    "where": "SkyConnect train links Main Terminal, Economy Garage and Rental Car Center (RCC is the second stop after Economy Parking). Airside passengers without luggage walk to the Main Terminal SkyConnect station (between P.F. Chang's and Hard Rock Cafe) and ride from the Boarding Level",
    "frequency": null,
    "url": "https://www.tampaairport.com/about-us/airport-faq"
   }
  ],
  "suppliers": []
 },
 "fort-myers": {
  "terminals": [
   {
    "terminal": "All concourses",
    "where": "Rental Car Service Center is on the ground level of the parking garage: from baggage claim go downstairs, exit and walk across the street. Shuttles only for off-airport companies, lower level at east end of the parking garage",
    "frequency": null,
    "url": "https://www.flylcpa.com/ground-transportation/rental-cars/"
   }
  ],
  "suppliers": []
 },
 "long-beach": {
  "terminals": [
   {
    "terminal": "Historic Terminal",
    "where": "Rental counters inside the Historic Terminal, steps from where passengers exit the concourse; vehicles in the lot directly across from the terminal",
    "frequency": null,
    "url": "https://www.longbeach.gov/lgb/news/long-beach-airports-rental-car-services-move-into-historic-terminal/"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "7:00 AM - 10:00 PM daily",
    "afterHoursReturn": null,
    "url": "https://www.enterprise.com/en/car-rental-locations/us/ca/long-beach-airport-325k.html"
   },
   {
    "brand": "Avis",
    "hours": "7:00 AM to 10:00 PM every day",
    "afterHoursReturn": "24 hour drop off accepted",
    "url": "https://www.avis.com/en/locations/nam/us/ca/long-beach/lgb"
   },
   {
    "brand": "Hertz",
    "hours": "06:30 am - 10:30 pm",
    "afterHoursReturn": null,
    "url": "https://www.hertz.com/us/en/location/unitedstates/california/longbeach/lgbt11"
   },
   {
    "brand": "Budget",
    "hours": "7:00 AM to 10:00 PM",
    "afterHoursReturn": null,
    "url": "https://www.budget.com/en/locations/us/ca/long-beach/lgb"
   },
   {
    "brand": "Alamo",
    "hours": "7:00 AM to 10:00 PM",
    "afterHoursReturn": null,
    "url": "https://www.alamo.com/en/car-rental-locations/us/ca/long-beach-airport-327k.html"
   }
  ]
 },
 "ontario-california": {
  "terminals": [
   {
    "terminal": "Terminals 2 and 4",
    "where": "Free shuttle to the Rental Car Center (3450 East Airport Drive) from the terminal island curb, between the parking lots and the terminal building; at the Rental Car Center the shuttle stop is in front of the building",
    "frequency": "every 5 to 20 minutes, less frequent between 12:30 and 3 a.m.",
    "url": "https://www.flyontario.com/to-from-airport/parking-transport/rental-cars"
   }
  ],
  "suppliers": []
 },
 "oakland": {
  "terminals": [
   {
    "terminal": "Terminals 1 and 2",
    "where": "Rental Car Shuttle from the 3rd curb outside the terminals, Shuttle Stops 3A and 3D, to the Rental Car Center at 7600 Earhart Road",
    "frequency": "typical wait about 10 minutes, occasionally up to 20 (buses staged at both ends 11:30 PM to 4:00 AM)",
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   }
  ],
  "suppliers": [
   {
    "brand": "Hertz",
    "hours": "Sun-Sat 6:00 AM to 1:00 AM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   },
   {
    "brand": "Dollar",
    "hours": "Sun-Sat 6:00 AM to 1:00 AM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   },
   {
    "brand": "Thrifty",
    "hours": "Sun-Sat 6:00 AM to 1:00 AM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   },
   {
    "brand": "Avis",
    "hours": "Sun-Sat 6:00 AM to 11:00 PM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   },
   {
    "brand": "Budget",
    "hours": "Sun-Sat 6:00 AM to 11:00 PM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   },
   {
    "brand": "Enterprise",
    "hours": "Sun-Sat 7:00 AM to 10:30 PM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   },
   {
    "brand": "Alamo",
    "hours": "Sun-Sat 7:00 AM to 10:30 PM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   },
   {
    "brand": "National",
    "hours": "Sun-Sat 7:00 AM to 10:30 PM",
    "afterHoursReturn": null,
    "url": "https://www.iflyoak.com/ground-transportation/car-rentals/"
   }
  ]
 },
 "san-jose": {
  "terminals": [
   {
    "terminal": "Terminal B",
    "where": "Walk across Airport Boulevard at the crosswalks from baggage claim to the Rental Car Center",
    "frequency": null,
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "terminal": "Terminal A",
    "where": "Take any Airport shuttle bus to the Rental Car Center",
    "frequency": null,
    "url": "https://www.flysanjose.com/rental-cars"
   }
  ],
  "suppliers": [
   {
    "brand": "Alamo",
    "hours": "6 a.m.-11 p.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "brand": "Avis",
    "hours": "6 a.m.-12 a.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "brand": "Budget",
    "hours": "6 a.m.-12 a.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "brand": "Dollar",
    "hours": "6 a.m.-12 a.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "brand": "Enterprise",
    "hours": "6 a.m.-11 p.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "brand": "Hertz",
    "hours": "6 a.m.-12 a.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "brand": "National",
    "hours": "6 a.m.-11 p.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   },
   {
    "brand": "Sixt",
    "hours": "7 a.m.-12 a.m.",
    "afterHoursReturn": "Vehicle drop-offs available 24/7, but attendants only during scheduled business hours",
    "url": "https://www.flysanjose.com/rental-cars"
   }
  ]
 },
 "washington-dulles": {
  "terminals": [
   {
    "terminal": "Main Terminal",
    "where": "From the Baggage Claim Level go down the ramp to Door 2 or Door 4; rental shuttles pick up at Curb 2C or Curb 2D (Enterprise/National/Alamo share a bus, Hertz/Dollar/Thrifty share a bus)",
    "frequency": null,
    "url": "https://www.flydulles.com/parking-transportation/rental-cars"
   }
  ],
  "suppliers": [
   {
    "brand": "Hertz",
    "hours": "Mon-Sun 24 hours",
    "afterHoursReturn": null,
    "url": "https://www.hertz.com/us/en/location/unitedstates/virginia/dulles/iadt26"
   }
  ]
 },
 "washington-reagan": {
  "terminals": [
   {
    "terminal": "Terminal 1",
    "where": "Airport Shuttle to the 'Parking 1/Rental Car' stop from the middle curb between Doors 1 and 2; counters on first floor of Parking 1; walking 10-15 minutes. Avis/Budget shuttle: outer curb, north of Door 5",
    "frequency": null,
    "url": "https://www.flyreagan.com/parking-transportation/rental-cars"
   },
   {
    "terminal": "Terminal 2",
    "where": "Airport Shuttle to the 'Parking 1/Rental Car' stop from the first curb near Door 3 and Door 8; counters on first floor of Parking 1; walking 10-15 minutes. Avis/Budget shuttle: first curb at Door 3 and Door 8",
    "frequency": null,
    "url": "https://www.flyreagan.com/parking-transportation/rental-cars"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "Daily 6:00 AM to 11:59 PM",
    "afterHoursReturn": "After-hours returns listed as available",
    "url": "https://www.enterprise.com/en/car-rental-locations/us/va/washington-reagan-national-airport-16v7.html"
   },
   {
    "brand": "Avis",
    "hours": "7:00 AM to 11:00 PM daily",
    "afterHoursReturn": null,
    "url": "https://www.avis.com/en/locations/us/dc/washington/dca"
   },
   {
    "brand": "Hertz",
    "hours": "7:00 AM to 11:00 PM daily",
    "afterHoursReturn": null,
    "url": "https://www.hertz.com/us/en/location/unitedstates/districtofcolumbia/washington/dcat11"
   }
  ]
 },
 "chicago-midway": {
  "terminals": [
   {
    "terminal": "Midway Terminal",
    "where": "Shuttle to the Rental Car Facility at 5150 W. 55th Street from Lower Level Door #2",
    "frequency": "every 15 minutes, 24/7",
    "url": "https://www.flychicago.com/midway/tofrom/rentalcar/pages/default.aspx"
   }
  ],
  "suppliers": []
 },
 "west-palm-beach": {
  "terminals": [
   {
    "terminal": "Main Terminal",
    "where": "Rental reservation desks in Baggage Claim, Level 1",
    "frequency": null,
    "url": "https://flydjt.org/guide/faq/"
   }
  ],
  "suppliers": []
 },
 "dallas-love-field": {
  "terminals": [
   {
    "terminal": "Main Terminal",
    "where": "Each rental company has a counter in the hallway leading to baggage claim; rental car shuttles on the lower level (go down after exiting baggage claim)",
    "frequency": null,
    "url": "https://www.dallas-lovefield.com/passenger-services/ground-transportation/rental-cars"
   }
  ],
  "suppliers": []
 },
 "houston-hobby": {
  "terminals": [
   {
    "terminal": "Terminal (all concourses)",
    "where": "Curb Zone 1 outside Baggage Claim/Arrivals Level, follow Ground Transportation signs to 'Rental Car Shuttles'; return drop-off at Departures Level",
    "frequency": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   }
  ],
  "suppliers": [
   {
    "brand": "Alamo",
    "hours": "Daily, 4:00 a.m. to 12:00 a.m.",
    "afterHoursReturn": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   },
   {
    "brand": "Avis",
    "hours": "Daily, 5:00 a.m. to 12:00 a.m.",
    "afterHoursReturn": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   },
   {
    "brand": "Budget",
    "hours": "Daily, 5:00 a.m. to 12:00 a.m.",
    "afterHoursReturn": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   },
   {
    "brand": "Dollar",
    "hours": "Daily, 5:30 a.m. to 1:30 a.m.",
    "afterHoursReturn": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   },
   {
    "brand": "Enterprise",
    "hours": "Daily, 7:00 a.m. to 10:00 p.m.",
    "afterHoursReturn": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   },
   {
    "brand": "Hertz",
    "hours": "Daily, 4:00 a.m. to 1:00 a.m.",
    "afterHoursReturn": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   },
   {
    "brand": "Sixt",
    "hours": "Daily, 5:00 a.m. to 12:00 a.m.",
    "afterHoursReturn": null,
    "url": "https://fly2houston.com/hou/ground-transportation/app-rental-cars/"
   }
  ]
 },
 "nashville": {
  "terminals": [
   {
    "terminal": "Main Terminal",
    "where": "Counters on Level 1 of the Main Terminal (escalators down from Baggage Claim); exit Level 1, cross Terminal Drive to Terminal Garage 1, turn left at Level 1 following Rental Cars signs to the rental car facility",
    "frequency": null,
    "url": "https://flynashville.com/ground-transportation"
   }
  ],
  "suppliers": [
   {
    "brand": "Enterprise",
    "hours": "6:00 AM to 11:59 PM daily",
    "afterHoursReturn": null,
    "url": "https://www.enterprise.com/en/car-rental-locations/us/tn/nashville-international-airport-56e0.html"
   },
   {
    "brand": "Avis",
    "hours": "6:00 AM to 2:00 AM weekdays, 6:00 AM to 1:00 AM weekends",
    "afterHoursReturn": "24-hour drop-off",
    "url": "https://www.avis.com/en/locations/nam/us/tn/nashville/bna"
   }
  ]
 }
};
