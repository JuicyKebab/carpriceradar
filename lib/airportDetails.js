// Researched, source-backed enrichment per airport (suppliers on site, the
// surcharges that inflate on-airport rates, seasonality, a money-saving tip).
// Kept separate from the core airport list. Any field may be an empty string.
export const AIRPORT_DETAILS = {
  "phoenix-sky-harbor": {
    "suppliers": "Hertz, Avis, Budget, Enterprise, Alamo, National, Dollar, Thrifty, Sixt and Fox all operate from the consolidated Rental Car Center on Sky Harbor Circle South, linked to the terminals by the free PHX Sky Train.",
    "airportFee": "Phoenix sets a $6 customer facility charge per rental day plus an 11.11% airport concession recovery fee on every on-airport contract, on top of state and local taxes.",
    "peakSeason": "Demand and prices peak from January through March during snowbird season and Cactus League spring training, and are lowest in the hot summer months.",
    "moneyTip": "Booking an off-airport location in Tempe, Mesa or along 7th Avenue instead of the Rental Car Center can save roughly $80 to $200 on a week-long rental by skipping the airport surcharges.",
    "furtherReading": { "href": "https://snaphappytravel.com/renting-a-car-in-phoenix-arizona/", "label": "Renting a car in Phoenix, Arizona", "note": "Snap Happy Travel's practical tips on driving and renting around Phoenix." }
  },
  "honolulu": {
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt and Thrifty all operate from the five-story Consolidated Rent-A-Car facility connected to Terminal 2, which opened in December 2021.",
    "airportFee": "HNL rentals carry a $4.50 per day customer facility charge that funded the Conrac building, plus an airport concession recovery fee on the base rate. Rental company terms list 11.11% at Hawaii's neighbor-island airports; check the exact HNL figure in your quote.",
    "peakSeason": "Rental demand peaks in summer and over the Christmas and New Year holidays, while January and the spring and autumn shoulder months usually bring better availability and lower rates.",
    "moneyTip": "Renting from an off-airport Honolulu or Waikiki location instead of the airport counter skips the facility charge and concession fee, which can save upwards of $100 on a week-long rental."
  },
  "seattle-tacoma": {
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Sixt, Thrifty and Fox all operate from the off-site Rental Car Facility, a five-minute ride from the terminal on a free 24-hour shuttle.",
    "airportFee": "The Port of Seattle tariff adds a facility charge of roughly $3.55 per day plus an $8 per-transaction fee, on top of an 11.11% concession recovery fee and Washington state and King County taxes.",
    "peakSeason": "Demand and rates climb from April through October alongside the Alaska cruise season, peaking June through August, while winter months outside the holidays are cheapest.",
    "moneyTip": "Fill up at a gas station on International Boulevard, such as the Chevron or 76 just north of the Rental Car Facility, rather than paying the rental company's refueling surcharge."
  },
  "san-francisco": {
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, National, Sixt and Thrifty operate from the 4th floor of SFO's Rental Car Center, while Hertz and Fox operate from the 1st floor of the same building.",
    "airportFee": "SFO applies a flat customer facility charge of about $10 per rental contract plus an 11.11% concession recovery fee and California state and local taxes on top of the base rate.",
    "peakSeason": "Demand and prices peak from June through August, especially July, while January and February bring rates often 30 to 40% below peak season.",
    "moneyTip": "Fuel up at the Valero on S. Airport Blvd in South San Francisco, or the nearby Costco station with a membership, before returning the car rather than at the pricier stations by the return lanes."
  },
  "las-vegas-harry-reid": {
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Sixt, Thrifty, Fox and ACE all operate from the consolidated Rent-A-Car Center, about three miles from the Harry Reid terminal.",
    "airportFee": "On-airport rentals add roughly a 10% concession recovery fee plus a customer facility charge of about $5.50 per day with no cap, on top of the base rate quoted at booking.",
    "peakSeason": "Prices spike during major conventions like CES and SEMA, the Formula 1 weekend and New Year's Eve, while January and the shoulder months (February to May, September to October) run noticeably cheaper.",
    "moneyTip": "Picking up from an off-Strip neighborhood location instead of the airport counter or a hotel desk avoids both the airport facility fees and hotel concession surcharges, which can run as high as 32% at some Strip resorts."
  },
  "denver": {
    "suppliers": "Hertz, Enterprise, Avis, Budget, National, Alamo, Dollar, Thrifty, Sixt and Payless operate on-airport at DEN, which is building a new consolidated rental car facility.",
    "airportFee": "DEN collects a daily customer facility charge on every on-airport rental ($6 per rental day under Denver's Part 125 ordinance, raised from $2.15 in 2023) plus a concession recovery fee owed to the city and county of Denver.",
    "peakSeason": "Demand and prices peak during ski season (December to March) and summer national-park season (June to August); the April-May and September-October shoulder months offer the best rates.",
    "moneyTip": "Taking the A-Line train from DEN to Union Station and renting from a downtown Denver branch instead of the airport counter skips the facility charge and concession fee entirely."
  },
  // concession 14.29% for JFK and LGA: Tax Foundation (April 2026, quoted rates), same source as Newark
  "new-york-jfk": {
    // suppliers src: https://www.jfkairport.com/transportation/car-rentals
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless and Sixt all operate from JFK's rental car center at Federal Circle, reached by the free AirTrain from any terminal.",
    // CFC src: https://dwuconsulting.com/info/data/cfc (Port Authority's JFK airport schedule prints no customer facility charge)
    "airportFee": "JFK is one of the few major US airports with no customer facility charge (none is printed in the Port Authority's JFK schedule of charges), but renters still pay a concession recovery fee plus New York State and City sales tax on top of the base rate.",
    "peakSeason": "Rates run highest in summer (June to August) and around major holidays like July 4th and Labor Day, while January and shoulder months such as September are consistently cheapest.",
    "moneyTip": "Since JFK charges no facility fee, timing is the bigger lever: picking up midweek (Tuesday or Wednesday) rather than a Thursday or weekend start avoids the steepest surge pricing at Federal Circle.",
    // tolls src: https://www.mta.info/tolls (cashless) + https://www.mta.info/fares-tolls/tolls/congestion-relief-zone/about ($9 peak / $2.25 overnight, once per day)
    "tolls": "New York crossings are cashless: pay with your own E-ZPass or the pricier Tolls by Mail. Driving into Manhattan at or below 60th Street adds the MTA congestion toll, $9 for a car with E-ZPass in the 5am-9pm weekday peak (9am-9pm weekends) and $2.25 overnight, charged once per day. Rental-company E-ZPass programs add their own daily admin fee."
  },
  "new-york-lga": {
    // suppliers + off-airport shuttle src: https://www.laguardiaairport.com/transportation/car-rentals
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt and Thrifty serve LaGuardia from an off-airport rental car center reached by each company's free complimentary shuttle from the terminals.",
    // CFC src: https://dwuconsulting.com/info/data/cfc (Port Authority's LaGuardia schedule prints no customer facility charge)
    "airportFee": "LaGuardia charges no customer facility charge (none is printed in the Port Authority's LaGuardia schedule of charges); renters still pay New York State and City sales tax plus the concession recovery fee the brands build into the rate.",
    "peakSeason": "Demand and rates run highest in summer and around the Thanksgiving-to-New-Year holidays, when New York-area air traffic peaks; January and the late-winter shoulder are typically cheapest.",
    "moneyTip": "Because pickup means an off-airport shuttle either way, it is worth comparing the LaGuardia rate against a Manhattan city branch (Avis and Enterprise both have several), which can skip the airport concession the brands pass on.",
    // tolls src: https://www.mta.info/tolls + https://www.mta.info/fares-tolls/tolls/congestion-relief-zone/about
    "tolls": "LaGuardia reaches the city over MTA crossings such as the RFK (Triborough) Bridge and the Queens-Midtown Tunnel, all cashless (E-ZPass or the pricier Tolls by Mail). Manhattan at or below 60th Street adds the MTA congestion toll, $9 for a car with E-ZPass at peak and $2.25 overnight, charged once per day."
  },
  "miami": {
    "suppliers": "More than a dozen brands, including Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Thrifty, Payless, Sixt and ACE, operate from MIA's consolidated Rental Car Center, reached by the MIA Mover train.",
    "airportFee": "MIA adds a customer facility charge of around $5.35 per day with no cap plus an airport concession recovery fee, both mandatory Miami-Dade County surcharges that stack on top of the quoted rate.",
    "peakSeason": "Prices peak during Florida's snowbird season from December through April, with December the most expensive month, while September through early November is consistently cheapest.",
    "moneyTip": "Booking well ahead for the December-April snowbird season, and comparing MIA rates against off-airport or Fort Lauderdale (FLL) pickups, can meaningfully cut cost during peak winter demand."
  },
  "london-heathrow": {
    "suppliers": "Hertz, Avis, Enterprise, Europcar, Budget and Sixt all operate desks at Heathrow, with free shuttle buses to off-site rental centers near the Northern Perimeter Road.",
    "airportFee": "UK airport rentals typically add a concession recovery fee plus a location charge of roughly £8 to £15 per day, on top of 20% VAT, a structure distinct from the flat daily surcharges common at US or Gulf airports.",
    "peakSeason": "Demand and prices peak from June through September and again around Christmas and New Year, while January and February are typically the cheapest and quietest months to rent.",
    "moneyTip": "Hiring from a car rental branch in central London rather than the airport desk avoids the concession recovery fee and premium location surcharge added to all Heathrow agreements."
  },
  "dubai": {
    "suppliers": "Hertz, National, Europcar and Dollar are listed as official Dubai Airports concession partners, alongside Avis, Thrifty, Sixt, Budget and Alamo counters across the terminals.",
    "airportFee": "Dubai Airport rentals carry a separate airport surcharge that varies by company (Avis UAE lists AED 50 per terminal), and some companies add an out-of-hours fee for late-night pickups or drop-offs.",
    "peakSeason": "Rental demand and rates peak during the mild winter tourist season from November to March, while the hot April to October off-season sees lower demand and wider vehicle availability.",
    "moneyTip": "Some local UAE firms include a Salik toll tag with no admin fee, while international brands can add AED 5 to 10 per toll crossing, so asking about the toll structure before booking can cut airport-to-city costs."
  },
  "faro": {
    "suppliers": "Avis, Hertz, Europcar, Enterprise, Sixt, Budget, Alamo and National have desks in the arrivals hall, while local firms such as Guerin and Auto Jardim operate from the separate P4 Car Rental Center a short walk from the terminal.",
    "airportFee": "Faro's in-terminal desks add a location surcharge estimated at roughly 15 to 25% versus off-airport rates, and local operators list young-driver, senior-driver and out-of-hours fees for pickups between 8pm and 8am.",
    "peakSeason": "July and August are the busiest and most expensive months as Algarve tourism peaks, while late November through early March is the quietest and cheapest period.",
    "moneyTip": "Walking the short signposted route from the terminal to the P4 Car Rental Center to book with a local Portuguese supplier like Guerin or Auto Jardim is generally cheaper than the international desks inside arrivals."
  },
  "atlanta": {
    "suppliers": "Alamo, Enterprise, National, Avis, Budget, Hertz, Dollar, Thrifty, Sixt and Payless all operate from ATL's consolidated Rental Car Center, reached from the terminals by the free SkyTrain.",
    "airportFee": "On-airport rentals at ATL carry an 11.11% concession recovery fee plus a customer facility charge of about $8.50 per day, on top of combined Georgia state and local rental taxes of roughly 8.9%.",
    "peakSeason": "Prices and demand are highest in summer (June to August), around Thanksgiving and Christmas, and during major conventions or sporting events, while January is typically the cheapest month.",
    "moneyTip": "Comparing the ATL Rental Car Center rate against a nearby off-airport branch in College Park, Midtown or Downtown can avoid the concession fee and facility charge, though the rideshare or MARTA cost to reach it should be weighed against the savings."
  },
  "fort-myers": {
    "suppliers": "RSW's single consolidated Rental Car Center on airport property houses Alamo, Avis, Budget, Dollar, Enterprise, Europcar, Fox, Hertz, National, Payless, Sixt and Thrifty.",
    "airportFee": "On-airport rentals add a customer facility charge of about $5 per day set under Lee County's airport ordinance, plus a concession recovery fee of roughly 11 to 12% of the rental cost.",
    "peakSeason": "Demand and rates peak from January through March during Florida's snowbird season; the slowest, cheapest months are the hot off-season from June through September.",
    "moneyTip": "Every major brand sits in RSW's single Rental Car Center, so comparing them takes one stop. Book 4 to 6 weeks ahead, since snowbird-season demand tightens inventory fast."
  },
  "raleigh-durham": {
    "suppliers": "RDU's on-airport counters include Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Advantage and E-Z Rent-A-Car, reached by terminal shuttle while a consolidated facility is being designed.",
    "airportFee": "RDU adds a customer facility charge of $5 per day with no cap, on top of a concession recovery fee of roughly 10 to 11% charged by on-airport brands.",
    "peakSeason": "Busiest in summer (June through August, especially around July 4th) and the Thanksgiving-to-New-Year stretch; January and February see the lowest passenger volumes.",
    "moneyTip": "Off-airport counters around Raleigh-Durham skip RDU's facility charge and concession fee, often beating on-airport quotes by 10 to 15%, at the cost of extra shuttle or transit time."
  },
  "sacramento": {
    "suppliers": "SMF's on-airport counters include Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Thrifty and Zipcar, reached via a 24-hour shuttle from both terminals.",
    "airportFee": "Sacramento charges a customer facility charge of $9 per day capped at 5 days ($45 maximum), plus an 11.11% concession recovery fee on the base rate, per Tax Foundation data.",
    "peakSeason": "July is SMF's busiest month and summer is peak season, pushing rental demand highest; winter outside the holiday weeks is the quietest and cheapest time to rent.",
    "moneyTip": "Picking up at a non-airport Sacramento location skips the roughly 11% airport concession fee, though you must arrange your own transport there."
  },
  "austin": {
    "suppliers": "Austin-Bergstrom's on-site Rental Car Center hosts Advantage, Alamo, Avis, Budget, Dollar, Enterprise, E-Z Rent-A-Car, Fox, Hertz, National, Payless and Thrifty.",
    "airportFee": "AUS charges a customer facility charge of $6.75 per rental day with no cap, plus brands typically add a concession recovery fee of around 11% for their city lease.",
    "peakSeason": "Demand and prices peak in March during SXSW and again in October during Austin City Limits, with quieter, cheaper shoulder periods in spring and late fall.",
    "moneyTip": "Book weeks ahead of SXSW or ACL, or pick up from an off-airport Austin location, since the facility charge and concession fee only apply to the on-site Rental Car Center."
  },
  "salt-lake-city": {
    "suppliers": "SLC's on-airport Gateway Center facility hosts Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt and Thrifty.",
    "airportFee": "SLC applies a customer facility charge of $8 per rental day up to a 12-day cap, and brands generally add a concession recovery fee of roughly 10% tied to their airport agreement.",
    "peakSeason": "Demand and rates run highest from mid-December through mid-March during ski season, especially around holidays, while November tends to be the cheapest month to book.",
    "moneyTip": "Picking up from a suburb like Murray or Sandy avoids the Gateway Center's facility charge and concession fee, which matters most during the winter ski rush."
  },
  "portland": {
    "suppliers": "PDX's consolidated Rental Car Center on NE Airport Way hosts Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt, Thrifty and Zipcar.",
    "airportFee": "PDX charges a customer facility charge of $6 per rental day up to a 10-day cap, and the Port of Portland collects a concession recovery fee of about 10% that brands pass on.",
    "peakSeason": "Summer, June through August, is Portland's busiest and priciest travel season; winter outside the holidays is the quietest and cheapest time to rent.",
    "moneyTip": "Oregon has no state sales tax, but that does not cover PDX's airport-only facility charge and concession fee, so renting off airport property skips both."
  },
  "houston-intercontinental": {
    "suppliers": "IAH's consolidated Rental Car Center on Will Clayton Parkway houses Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Thrifty, Sixt and Zipcar, reached by a 24/7 shuttle.",
    "airportFee": "Texas airport rentals add a concession recovery fee of around 10 to 11%, plus at IAH a customer facility charge commonly quoted at about $3 per rental day.",
    "peakSeason": "Spring (March through May) brings the highest demand and rates thanks to mild weather and events, while January and the fall shoulder months are quietest.",
    "moneyTip": "Compare an off-airport Houston pickup against the IAH counter, since off-airport rentals avoid the per-day facility charge and concession fee added only at the airport."
  },
  "cancun": {
    "suppliers": "Major brands including Alamo, Avis, Budget, Dollar, Europcar, Hertz, National and Thrifty operate counters in Terminal 3, Cancun International's main international terminal.",
    "airportFee": "Mexican law requires third-party liability insurance in the rate, but Cancun counters frequently claim it is not included and pressure renters into buying it on the spot, sometimes with other add-ons.",
    "peakSeason": "Mid-December through March and spring break is busiest and priciest, while June through October is quietest, with resort rates commonly 40 to 60% below peak.",
    "moneyTip": "Book and pay for full-coverage insurance online in advance, or confirm in writing what your rate includes, so the counter cannot pressure you into an unexpected insurance upsell."
  },
  "fort-lauderdale": {
    "suppliers": "The FLL Rental Car Center next to Terminal 1 hosts Ace, Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless, Sixt and Thrifty, with free shuttles from all terminals.",
    "airportFee": "FLL rentals carry a concession recoupment fee of about 10%, a rental car facility charge of roughly $3.95 per day, a Florida surcharge of about $2 per day, plus a small vehicle license fee, on top of 6% state tax.",
    "peakSeason": "December through April is peak as snowbirds and spring breakers push rates highest, with March busiest, while August through October (hurricane season) is consistently cheapest.",
    "moneyTip": "Book the August-to-October shoulder season, or compare a non-airport Fort Lauderdale location, to avoid the stacked facility, concession and Florida surcharge fees at the airport."
  },
  "los-angeles-lax": {
    "suppliers": "LAX's Rental Car Center (open since 2026, linked by the SkyLink people mover) hosts Avis, Budget, Payless, Zipcar, Enterprise, Alamo, National, Europcar, Fox, Hertz, Dollar, Thrifty and Sixt.",
    "airportFee": "LAX adds an 11.11% concession recovery fee plus a customer facility charge of about $9 per day (capped at 5 days), which funds the consolidated Rental Car Center and SkyLink.",
    "peakSeason": "Demand and prices peak in July and August; January and February are the slowest and cheapest months to rent.",
    "moneyTip": "Return the car with a full tank from a gas station outside the airport, since fueling at or near the Rental Car Center costs noticeably more."
  },
  "san-diego": {
    "suppliers": "All pickups at San Diego International happen at the Rental Car Center on Harbor Island, served by Alamo, Avis, Enterprise, Fox, Hertz, National, Payless, Sixt, Thrifty and Zipcar.",
    "airportFee": "San Diego charges an 11.11% concession recovery fee on the base rate (Tax Foundation data) plus a customer facility charge of $12 per day (up to a 5-day maximum, raised from $9 in February 2026) that funds the Rental Car Center.",
    "peakSeason": "Prices and demand are highest in June, with January and March typically the cheapest and least busy months to rent.",
    "moneyTip": "Renting from a company location a mile or two off the airport, such as near the Pacific Highway corridor, can avoid the concession fee and still include a free shuttle."
  },
  "santa-ana-sna": {
    "suppliers": "John Wayne Airport's on-site counters, on the Arrival Level between Terminals A and B, include Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Sixt and Thrifty.",
    "airportFee": "SNA applies an 11% airport concession fee plus a customer facility charge, both added to the base rate for any car picked up on airport property.",
    "peakSeason": "Summer (July and August) and the December holidays bring the highest demand and prices; January and February are the slowest, cheapest months.",
    "moneyTip": "Off-airport agencies a short shuttle ride away skip the on-site concession fee that counters inside the terminal must charge."
  },
  "chicago-ohare": {
    "suppliers": "O'Hare's Multi-Modal Facility consolidates 13 rental brands, including Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless, Sixt and Thrifty, plus off-site ACE and Routes.",
    "airportFee": "Chicago adds a 10% concession recovery fee plus a customer facility charge of roughly $8 per day with no multi-day cap, on top of Illinois and Cook County rental taxes.",
    "peakSeason": "June through August is the busiest and most expensive stretch; January and February see the lowest demand and cheapest rates.",
    "moneyTip": "Taking the CTA Blue Line into downtown Chicago and renting from a city location instead of the O'Hare facility avoids the concession fee and facility charge entirely."
  },
  "dallas-fort-worth": {
    "suppliers": "DFW's single Rental Car Center houses Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless, Sixt and Thrifty, reached by a free shared shuttle from both terminals.",
    "airportFee": "Texas fees at DFW include a 10% concession recovery fee and roughly a $7.50 per day customer facility charge, on top of Texas's 6.25% motor vehicle rental tax.",
    "peakSeason": "Demand and prices peak around Thanksgiving and spring break in March; the quietest stretch is typically mid-winter in January.",
    "moneyTip": "Renting at an off-airport branch in nearby Irving or Grapevine, reached by a short rideshare, skips DFW's concession fee and facility charge entirely."
  },
  "minneapolis-saint-paul": {
    "suppliers": "MSP's 12 rental providers, including Alamo, Avis, Budget, Enterprise, Hertz and National, operate from counters at both Terminal 1 and Terminal 2.",
    "airportFee": "MSP charges an 11.11% concession recovery fee plus a $5.90 per day rental auto facility charge, on top of Minnesota's 9.2% rental car tax and 5% registration fee.",
    "peakSeason": "Travel peaks around Thanksgiving, October's MEA fall-break week, and spring break in March; the calmest period is typically January after the holidays.",
    "moneyTip": "The light rail connects MSP to downtown Minneapolis and Mall of America in about 20 minutes, where off-airport rentals skip the concession fee and facility charge."
  },
  "detroit-metro": {
    "suppliers": "DTW's consolidated Rental Car Campus on Lucas Drive, reached by free shuttle from both terminals, hosts Alamo, Avis, Budget, Enterprise, Hertz, National, Dollar, Thrifty and Payless.",
    "airportFee": "DTW adds an 11% concession recovery fee and roughly a $6 per day customer facility charge on top of Michigan's 6% state use tax on the rental.",
    "peakSeason": "The Thanksgiving-through-New-Year stretch is DTW's busiest and most expensive period; January and February are typically quietest.",
    "moneyTip": "Refuel off-airport in nearby Romulus or Taylor before returning the car, since on-airport counters charge a premium for prepaid or missing fuel."
  },
  "san-antonio": {
    "suppliers": "SAT's Consolidated Rental Car Facility, across the sky bridge from Terminal B, hosts about ten brands including Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt and Thrifty.",
    "airportFee": "SAT rentals carry a customer facility charge and a concession recovery fee that fund the rental car facility; the current per-day amount is not published, so confirm it at pickup.",
    "peakSeason": "SAT's busiest, priciest stretches are spring break in March and midsummer, when the airport sets record passenger counts; demand is lowest in deep winter.",
    "moneyTip": "VIA Metropolitan Transit's airport bus is a cheap way to reach off-airport rental branches, letting you skip SAT's facility and concession fees on a longer rental."
  },
  "boston-logan": {
    "suppliers": "Logan's on-airport Rental Car Center at 15 Transportation Way hosts Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt and Thrifty.",
    "airportFee": "Massachusetts applies a $6 per day customer facility charge to Logan rentals, plus a concession recovery fee (commonly cited around 10 to 11%) to cover the airport lease.",
    "peakSeason": "Demand and prices peak during fall foliage (late September through October) and in summer; January and February are typically the slowest, cheapest months.",
    "moneyTip": "Massachusetts has no cash tolls, so bring your own E-ZPass and ask the counter to disable theirs, avoiding the roughly $6.95 per day toll convenience fee."
  },
  "newark": {
    // suppliers src: https://www.newarkairport.com/transportation/car-rentals (11 brands, RCC in the Terminal A parking garage)
    "suppliers": "Newark's consolidated Rental Car Center on Levels 1-3 of the Terminal A parking garage houses Alamo, Avis, Budget, Dollar, Drivo, Enterprise, Hertz, National, Payless, Sixt and Thrifty.",
    // CFC src: https://dwuconsulting.com/info/data/cfc ($8.04/day at EWR)
    "airportFee": "EWR adds an $8.04 per day customer facility charge to every rental, on top of the concession recovery fee that covers the rental firms' Port Authority lease.",
    "peakSeason": "Prices run highest in summer and around Thanksgiving and the winter holidays, when New York-area air traffic peaks; January and February are typically cheapest.",
    "moneyTip": "Bring your own E-ZPass or use pay-by-plate billing instead of the rental company's toll transponder, which carries a daily administrative fee on top of the toll.",
    // tolls src: https://www.panynj.gov/bridges-tunnels/en/cashless-tolling---b-t.html + https://www.mta.info/fares-tolls/tolls/congestion-relief-zone/about
    "tolls": "Reaching Manhattan from Newark means a Port Authority Hudson crossing, the Lincoln Tunnel, Holland Tunnel or George Washington Bridge, all cashless (E-ZPass or Tolls by Mail), and the New Jersey Turnpike and Garden State Parkway are cashless E-ZPass too. Manhattan at or below 60th Street then adds the MTA congestion toll, $9 for a car with E-ZPass at peak and $2.25 overnight, charged once per day."
  },
  "philadelphia": {
    "suppliers": "PHL's rental facility lists Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Sixt and, unusually for a major airport, Turo as a pickup option.",
    "airportFee": "PHL charges an $8 per day customer facility charge, and rental firms have historically added roughly a 10% airport access fee on top of the base rate.",
    "peakSeason": "Rates run highest in summer and around Thanksgiving and Christmas; January and February are typically the quietest, cheapest window.",
    "moneyTip": "Since Turo is an official PHL pickup option alongside the major brands, compare a peer-to-peer Turo listing against the counters, as it can undercut standard rates and fees."
  },
  "baltimore": {
    "suppliers": "BWI Marshall's rental facility on New Ridge Road hosts Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, NextCar, Sixt and Thrifty.",
    "airportFee": "BWI applies a $5.75 per day customer facility charge, plus a concession recovery fee rental companies add (commonly cited around 10 to 11.5% at the airport).",
    "peakSeason": "Demand and prices run highest in summer and can spike around Preakness weekend in May; January and February are generally the slowest, cheapest months.",
    "moneyTip": "Compare NextCar, the smaller independent based right at BWI's rental facility, against the major brands, since airport-based independents sometimes undercut counter rates."
  },
  "orlando": {
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt and Thrifty all operate on-site rental counters at Orlando International Airport.",
    "airportFee": "MCO's customer facility charge rose to $9 per day (capped at 7 days) in late 2024, among the highest in the US, plus a concession recovery fee of roughly 11% of the rental cost.",
    "peakSeason": "Prices peak in December and around spring break in March and April, and are lowest in September and January.",
    "moneyTip": "Compare quotes across all the on-site brand counters rather than booking the first result, since the same car on the same dates can vary 30 to 40% between brands at MCO."
  },
  "tampa": {
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless, Sixt and Thrifty operate from TPA's Rental Car Center, reached via the SkyConnect train.",
    "airportFee": "TPA charges a customer facility charge of about $5.95 per day with no cap, plus a concession recovery fee of about 11.11% of the rental cost.",
    "peakSeason": "Prices peak from December through April during snowbird season, especially March, and are lowest from June through October, with September typically cheapest.",
    "moneyTip": "Off-airport agencies near TPA that run a free courtesy shuttle skip the Rental Car Center facility fee and often undercut the on-airport counters for the same car."
  },
  "keflavik": {
    "suppliers": "Hertz, Avis, Budget and Europcar have counters inside the KEF terminal, while Sixt, Blue Car Rental, Lava Car Rental and other local firms operate just off-site with a free shuttle.",
    "airportFee": "Iceland has no US-style facility charge, but counters commonly upsell optional sand-and-ash protection and gravel protection on top of the base rate, each a few thousand ISK per day.",
    "peakSeason": "Demand and prices peak in summer (June through August) and are lowest in the winter off-season from November through March.",
    "moneyTip": "Book gravel and sand-and-ash protection online in advance rather than at the counter, and check whether your credit card already covers rental excess before adding paid cover."
  },
  "dublin": {
    "suppliers": "Hertz, Avis, Budget, Enterprise, Sixt and Europcar all operate directly at Dublin Airport, with National, Alamo, Dollar and Thrifty running as sister brands under those groups.",
    "airportFee": "Dublin rentals carry a large damage excess (often 1,600 to 3,000 euros by car class), a young-driver surcharge for under-25s, an airport location surcharge, and a big credit-card hold to cover the excess.",
    "peakSeason": "Prices and demand peak from June through August, with July the busiest, and are lowest in the winter months outside the May-to-September window.",
    "moneyTip": "Pre-book a standalone excess insurance policy online before travel instead of buying the counter's cover, which can cost several times more per day for the same protection."
  },
  "edinburgh": {
    "suppliers": "Edinburgh Airport's on-site car rental centre hosts Alamo, Avis, Budget, Enterprise, Europcar, Hertz, National and Sixt, with Arnold Clark and Green Motion reachable by shuttle.",
    "airportFee": "UK car hire includes 20% VAT, and airport pickups carry a premium location surcharge on top (several brands list a daily airport surcharge), making a city-centre pickup cheaper.",
    "peakSeason": "Demand and prices peak in July and August, while January is the cheapest month to rent.",
    "moneyTip": "Take the tram or bus into Edinburgh city centre and rent from a city branch instead, since airport desks carry a premium location surcharge that city offices avoid."
  },
  "manchester": {
    "suppliers": "Manchester Airport's Car Rental Village, by the long-stay car park, hosts Alamo, Avis, Budget, Enterprise, Europcar, Hertz, National and Sixt.",
    "airportFee": "UK rates include 20% VAT, and airport-location rentals add a premium surcharge versus off-airport branches, which can run noticeably cheaper per day.",
    "peakSeason": "Prices and demand are highest in July and August, while January is the cheapest month to book.",
    "moneyTip": "Compare an off-airport branch reached by a free terminal shuttle against the on-airport desks, since off-site rentals can run meaningfully cheaper per day."
  },
  "auckland": {
    "suppliers": "Auckland Airport's Transport Hub and Car Park buildings host Avis, Budget, Europcar, Hertz, Enterprise, Thrifty and Ezi Car Rental, with Omega reachable by free shuttle.",
    "airportFee": "New Zealand quotes include GST, but airport pickups carry a separate airport concession fee charged on pickup that recovers the fee rental firms pay the airport operator.",
    "peakSeason": "Summer (December through February) is peak season with the highest prices and lowest availability, while winter (June through August) has the lowest prices.",
    "moneyTip": "Use a shuttle-served off-airport operator like Omega or Ezi Car Rental, which run free shuttles to nearby depots and typically price below the on-airport desks."
  },
  "paris-cdg": {
    "suppliers": "CDG's Terminal 1 and Terminal 2 arrival halls host Europcar, Hertz, Avis, Budget, Sixt, Enterprise, National, Alamo and Dollar desks.",
    "airportFee": "French rates include roughly 20% VAT, but CDG pickups add an airport premium-location surcharge on top of the base rate, plus a young-driver surcharge for drivers under 25 that varies by company.",
    "peakSeason": "July and August are the most expensive months due to peak tourist demand, while January and February are the cheapest.",
    "moneyTip": "Take the RER train into central Paris and pick up from a city agency instead of at CDG, since city pickups commonly run well below airport rates."
  },
  "malaga": {
    "suppliers": "Aena lists airport desks for Avis, Europcar, Proa Rent a Car, Goldcar, Hertz, Record Go, Sixt and OK Rent a Car. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "Spain includes 21% VAT in quoted rates. Airport desks usually carry a location surcharge versus off-airport branches, and refueling yourself is cheaper than a prepaid full-to-empty tank.",
    "peakSeason": "Demand and prices peak in July and August on the Costa del Sol and are lowest outside the summer months.",
    "moneyTip": "Pick a terminal-based desk such as Avis, Sixt or OK Mobility to skip the shuttle, and always refuel the car yourself before return instead of prepaying a full tank."
  },
  "alicante": {
    "suppliers": "Aena lists airport desks for Avis, Centauro, Europcar, Goldcar-InterRent, Hertz-Firefly, Ok Mobility, Record Go and Sixt. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "Rates include Spanish VAT. Airport desks typically carry a concession fee that off-airport branches avoid, and the fuel policy and any young-driver surcharge add to the headline price.",
    "peakSeason": "Prices and demand on the Costa Blanca are highest in July and August and lowest from January through March.",
    "moneyTip": "Compare an off-airport pickup against the terminal desks, since off-site branches often skip the airport concession fee built into in-terminal rates."
  },
  "palma-mallorca": {
    "suppliers": "Aena lists airport desks for Avis-Budget, Europcar, Goldcar, Hertz, OK Mobility, Record Go and Sixt. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "Spanish VAT is included in listed prices. Airport branches add a location surcharge versus town pickups, and under-25 drivers face a young-driver fee that varies by company.",
    "peakSeason": "Demand and prices on Mallorca peak from June through August, especially August, and drop sharply outside the summer season.",
    "moneyTip": "Book well ahead for July and August, since island inventory genuinely runs short and prices can double versus booking months earlier."
  },
  "tenerife-south": {
    "suppliers": "Aena lists airport desks for AutoReisen, Cicar, Europcar, Goldcar, Hertz, Record Go and TopCar. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "Spanish VAT is included in rates. Some brands charge a refueling fee plus the fuel-price difference if the car is not returned at the same level, so a full-to-full policy avoids that, and young-driver surcharges apply under 25.",
    "peakSeason": "Tenerife's peak is reversed from the mainland: demand and prices are highest in winter (December to February) for winter sun, and lowest around May, June and September.",
    "moneyTip": "Try a Canary Islands specialist like Cicar alongside the international brands, and choose a full-to-full fuel policy to avoid overpaying for a prepaid tank."
  },
  "gran-canaria": {
    "suppliers": "Aena lists airport desks for Avis, Cicar, Europcar, Goldcar, Hertz, OK Mobility, Sixt and TopCar. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "Rates include Spanish VAT. Drivers aged 21 to 24 are charged a young-driver surcharge by most agencies, and nearly all require a full-to-full fuel return to avoid a refueling fee.",
    "peakSeason": "Demand and prices peak in December around Christmas and New Year, and again in July and August; the quietest, cheapest months fall outside those windows.",
    "moneyTip": "Book with an off-airport operator like Record Go instead of an in-terminal desk, since off-site counters skip the premium in-airport location surcharge."
  },
  "barcelona": {
    "suppliers": "Aena lists airport desks for Avis, Enterprise Rent-A-Car, Europcar, Goldcar, Hertz-Thrifty, OK Mobility, Sixt, Record Go and Firefly. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "Spanish VAT is included in quoted rates. Some brands apply a surcharge for their premium in-terminal location, and drivers under 25 face a young-driver fee set by several suppliers.",
    "peakSeason": "July and August bring the highest demand and prices, while winter months see the lowest rates.",
    "moneyTip": "Compare an off-airport pickup reachable by the Aerobus or train against the in-terminal desks, since off-site locations commonly avoid the airport facility surcharge."
  },
  "madrid": {
    "suppliers": "Aena lists airport desks for Sixt, Avis, Europcar-InterRent, Hertz-Firefly, Goldcar-InterRent, Enterprise Rent a Car and OK Mobility. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "VAT is included in listed rates. Most suppliers use a full-to-full fuel policy; returning the car without a full tank triggers a refueling charge plus a flat service fee, and under-25 drivers pay a young-driver surcharge.",
    "peakSeason": "July and August see the highest demand and prices, with December also elevated; the cheapest period runs from January through March.",
    "moneyTip": "Return the car with a full tank yourself rather than skip refueling, since the flat refueling service fee for a partial tank outweighs topping up at a pump near drop-off."
  },
  "lisbon": {
    "suppliers": "Hertz, Avis, Europcar, Sixt, Enterprise, Budget, Alamo, National and Goldcar operate at Humberto Delgado Airport, alongside Portuguese operators Guerin and Auto Jardim with arrivals-hall desks.",
    "airportFee": "Portugal's 23% VAT is included in quoted rates. Airport pickups carry a location surcharge versus city branches, plus young-driver fees for under-25s and out-of-hours fees outside desk hours.",
    "peakSeason": "Demand and prices are highest in July and August and lowest in January and February.",
    "moneyTip": "Book a city-centre or off-airport branch instead of the terminal desk to skip the airport location surcharge entirely."
  },
  "porto": {
    "suppliers": "Hertz, Avis, Europcar, Sixt, Enterprise, Budget, Alamo, Goldcar, Thrifty, OK Mobility and SurPrice operate at Francisco Sa Carneiro Airport, alongside Portuguese operators Guerin and Auto Jardim in the arrivals hall.",
    "airportFee": "Portugal's 23% VAT is included in quoted rates. Airport rentals carry a location surcharge versus city-centre pickup, plus young-driver surcharges for under-25s and out-of-hours collection fees.",
    "peakSeason": "Demand and prices are highest in July and August and lowest in January and February.",
    "moneyTip": "Pick up near Campanha train station or another city office instead of the airport counter to avoid the airport location surcharge."
  },
  "rome-fiumicino": {
    "suppliers": "Hertz, Avis, Europcar, Sixt and Enterprise are among the brands with desks at Fiumicino, most in the Rent a Car area connected to the terminals by covered walkways.",
    "moneyTip": "Stay out of Rome's ZTL: a single camera-detected entry in a hire car usually comes back months later as a fine plus the rental company's admin fee, so park outside the historic centre."
  },
  "venice-marco-polo": {
    "suppliers": "Hertz, Avis, Europcar and Enterprise are among the brands with desks in the P1 car park rental centre at Marco Polo.",
    "moneyTip": "You do not need a car inside Venice, so rent only for the days you leave the lagoon and pick up at the airport on the way out."
  },
  "florence-peretola": {
    "suppliers": "Avis, Budget, Europcar and Hertz are among the brands with offices in the rental building near Florence Airport, reached by shuttle.",
    "moneyTip": "Florence's ZTL is strictly camera-enforced, so collect the car on your way out of the city and park outside the historic centre."
  },

  // --- Wave 3: multi-airport metro siblings (US). Sourced this session; see
  // inline // src. CFC/concession amounts that no official page published are
  // omitted, not guessed.
  "hollywood-burbank": {
    // src: https://www.hollywoodburbankairport.com/ground-transportation/rental-cars/
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless and Thrifty all operate from the consolidated Regional Intermodal Transportation Center (RITC), with counters on the second floor.",
    // airportFee omitted: no CFC/concession amount is published on the airport's rental page.
    "peakSeason": "As a Los Angeles-basin airport, demand and rates run highest in summer and over the winter holidays, with the late-winter weeks typically cheapest.",
    "moneyTip": "Everything is in one building (the RITC), so comparing brands and returning the car is quick; refuel off-airport to skip the counter's refueling surcharge."
  },
  "long-beach": {
    // src: https://www.longbeach.gov/lgb/news/long-beach-airports-rental-car-services-move-into-historic-terminal/
    "suppliers": "Avis, Budget, Enterprise, National, Alamo, Hertz, Dollar and Thrifty operate from Long Beach Airport, with counters that moved into the Historic Terminal in December 2025 (Dollar and Thrifty are newly added brands).",
    // airportFee omitted: no CFC/concession amount is published for LGB.
    "peakSeason": "Summer and the December holidays bring the highest demand and prices in the LA basin; January and February are the slowest, cheapest weeks.",
    "moneyTip": "LGB's counters and lot sit across from the terminal with no shuttle, one of the fastest pickups in the LA basin, so it can beat LAX on time even when the rate is similar."
  },
  "oakland": {
    // src: https://www.iflyoak.com/ground-transportation/car-rentals/
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless and Thrifty operate from the off-terminal Rental Car Center at 7600 Earhart Road, reached by the complimentary Rental Car Shuttle.",
    // airportFee omitted: the airport's rental page states no CFC/concession amount.
    "peakSeason": "Demand and prices across the Bay Area peak from June through August; winter outside the holidays is the quietest, cheapest window.",
    "moneyTip": "Compare an Oakland pickup against SFO across the bay, since OAK rates can undercut SFO for the same Bay Area trip, and refuel off-airport before returning."
  },
  "san-jose": {
    // src: https://www.flysanjose.com/rental-cars
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless, Sixt and Thrifty all operate from the single Rental Car Center across from Terminal B at 1639 Airport Blvd.",
    // CFC src: City of San Jose Resolution 79855 (flysanjose.com); PDF body not machine-readable this session, amount taken from the official document title/URL and corroborated by the airport's published CFC reports.
    "airportFee": "San Jose levies a customer facility charge set at about $9 per contract day under the city's 2021 resolution, on top of an 11.11% concession recovery fee (Tax Foundation data) and California sales tax.",
    "peakSeason": "July is the Bay Area's busiest month and summer is peak season; winter outside the holidays is the cheapest time to rent.",
    "moneyTip": "Terminal B passengers can walk straight to the Rental Car Center across Airport Boulevard, skipping the shuttle, and comparing SJC against SFO or OAK can pay off for a South Bay trip."
  },
  "washington-dulles": {
    // src: https://www.flydulles.com/parking-transportation/rental-cars
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Sixt and Thrifty operate at Dulles, reached by each company's free shuttle from the Baggage Claim level (some brands share a shuttle).",
    // airportFee: MWAA's Dulles rental page publishes no CFC amount; stated as such rather than guessed.
    "airportFee": "The MWAA rental-car page for Dulles does not publish a customer facility charge or concession fee amount; renters still pay Virginia sales tax plus the concession recovery fee the brands build into the rate.",
    "peakSeason": "Demand and rates run highest in spring (cherry-blossom season) and summer, and around the autumn conference stretch; January and February are typically cheapest.",
    "moneyTip": "Because every Dulles brand means a shuttle ride either way, compare the Dulles rate against Reagan National (DCA), where the counters are a short walk from the terminal."
  },
  "washington-reagan": {
    // src: https://www.flyreagan.com/parking-transportation/rental-cars
    "suppliers": "On-airport brands Alamo, Dollar, Enterprise, Hertz, National, Thrifty and Sixt operate from the first floor of Parking Garage 1, while Avis and Budget run off-airport with their own shuttles.",
    // airportFee: flyreagan's rental page publishes no CFC amount; stated as such rather than guessed.
    "airportFee": "The MWAA rental-car page for Reagan National does not publish a customer facility charge or concession fee amount; renters still pay Virginia sales tax plus the concession recovery fee the brands build into the rate.",
    "peakSeason": "Spring cherry-blossom season and summer bring the highest demand and prices; January and February are typically the slowest, cheapest months.",
    "moneyTip": "The on-airport counters in Garage 1 are a 10-15 minute walk from the terminals, so you can skip the shuttle; take Metro into the city and rent downtown to avoid the airport concession on a longer trip."
  },
  "chicago-midway": {
    // src: https://www.flychicago.com/midway/tofrom/rentalcar/pages/default.aspx
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National and Corporate Rent A Car operate from the off-airport Midway Rental Car Facility at 5150 W. 55th Street, reached by a free 24/7 shuttle.",
    // airportFee omitted amount: no CFC/concession figure is published on the official Midway rental page.
    "airportFee": "The official Midway rental-car page does not publish a customer facility charge or concession fee amount; expect Illinois and Cook County rental taxes plus the concession the brands build into the rate.",
    "peakSeason": "June through August is the busiest and most expensive stretch; January and February see the lowest demand and cheapest rates.",
    "moneyTip": "Taking the CTA Orange Line downtown and renting from a city location instead of the Midway facility avoids the shuttle trip and the concession the airport brands pass on."
  },
  "west-palm-beach": {
    // suppliers OMITTED: the airport's own (JS-rendered) car-rental page did not expose a brand list to verify this session.
    // CFC/TFC src: https://cbs12.com/news/local/flying-into-pbi-renting-a-car-will-cost-a-little-more-starting-today (effective 1 May 2026)
    "airportFee": "As of 1 May 2026 the airport charges a customer facility charge of $6 per rental day on on-airport rentals and a $5 per day transportation facility charge on off-airport rentals, both to fund a planned consolidated rental car facility, on top of Florida sales tax and the concession fee the brands add.",
    "peakSeason": "Prices peak during South Florida's snowbird season from December through April and are lowest in the late-summer and early-autumn hurricane season.",
    "moneyTip": "Because the $6/day on-airport facility charge and the $5/day off-airport charge differ, compare the all-in daily total (base rate plus facility charge) rather than the headline price, and bring or activate SunPass to dodge toll-by-plate markups."
  },
  "dallas-love-field": {
    // src: https://www.dallas-lovefield.com/passenger-services/ground-transportation/rental-cars
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless and Thrifty have counters in the hallway leading to baggage claim, with vehicle shuttles on the transportation lower level.",
    // airportFee omitted amount: no CFC/concession figure is published on the airport's own rental page.
    "airportFee": "Love Field's own rental-car page does not publish a customer facility charge or concession fee amount; expect Texas's 6.25% motor vehicle rental tax plus the concession the brands build into the rate.",
    "peakSeason": "Demand and prices peak around spring break in March and the winter holidays; mid-winter in January is typically the quietest stretch.",
    "moneyTip": "Counters and shuttle pickup are at the same terminal, so there is no off-airport transfer time at DAL; renting at an off-airport Dallas branch can still skip the airport concession on a longer trip."
  },
  "houston-hobby": {
    // src: https://www.fly2houston.com/hou/ground-transportation/app-rental-cars/
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt and Thrifty operate from the off-airport rental car facilities, reached by a free courtesy shuttle from Curb Zone 1 outside baggage claim.",
    // CFC src: https://dwuconsulting.com/airports/HOU ($4.00/day) — an airport-finance data source, not the airport's own page.
    "airportFee": "Hobby rentals carry a customer facility charge of about $4.00 per rental day (per an airport-finance data source rather than the airport's own page), on top of the concession recovery fee the brands build in and Texas's 6.25% motor vehicle rental tax.",
    "peakSeason": "Spring brings the highest demand and rates with mild weather and events; January and the fall shoulder months are quietest.",
    "moneyTip": "Because the rental center is off-airport by shuttle, add return-trip time; I-45 and US-59 reach downtown Houston from Hobby toll-free, so you can avoid the cashless tollways entirely on that leg."
  },

  // --- Wave 4: multi-airport metro siblings (UK/EU). Sourced this session; see
  // inline // src. No specific airport concession/location-surcharge figure is
  // published on any of these official pages, so each airportFee states the
  // verifiable tax rate (UK 20% VAT, FR 20% TVA, ES 21% IVA, IT 22% IVA) and the
  // existence of a premium location surcharge WITHOUT inventing a number.
  "london-gatwick": {
    // src: https://www.enterprise.co.uk/en/car-hire-locations/uk/london-gatwick-airport-u130.html (Enterprise/Alamo/National at the South Terminal Car Rental Centre). Gatwick's own car-hire page returned HTTP 403, so the full brand list could not be verified.
    "suppliers": "Enterprise and its sister brands Alamo and National are confirmed at the Car Rental Centre outside the South Terminal via Enterprise's own location page. Other brands may also operate there; check the supplier list when you compare.",
    "airportFee": "UK car-hire quotes include 20% VAT, and airport pickups add a premium location surcharge versus a city-centre branch; no specific Gatwick surcharge figure is published, so none is stated here.",
    "peakSeason": "Demand and prices peak from June through September and again around Christmas and New Year, while January and February are typically the cheapest, quietest months.",
    "moneyTip": "Every brand collects from the South Terminal Car Rental Centre, so North Terminal arrivals should factor in the free monorail transfer; hiring from a central London branch instead avoids the airport's premium location surcharge."
  },
  "london-stansted": {
    // src: https://www.stanstedairport.com/at-the-airport/car-rental/
    "suppliers": "Alamo, Avis, Budget, Enterprise, Europcar, Hertz, National and Sixt operate from the off-terminal Car Rental Village on Coopers End Road, reached by a free transfer bus from the terminal forecourt.",
    "airportFee": "UK car-hire quotes include 20% VAT, and the airport pickup adds a premium location surcharge versus a city branch; no specific Stansted figure is published, so none is stated here.",
    "peakSeason": "Demand and prices peak from June through September and around the Christmas and New Year break, while January and February are the quietest, cheapest months.",
    "moneyTip": "Build in the free transfer-bus trip to the Car Rental Village both ways; if you are heading into London, a city-centre branch avoids both the airport surcharge and the drive back out to Stansted."
  },
  "london-luton": {
    // suppliers OMITTED: https://www.london-luton.co.uk/to-and-from-lla/car refers to "approved suppliers" but names no brands, so none are listed here.
    "airportFee": "UK car-hire quotes include 20% VAT, and the off-terminal Car Hire Centre pickup adds a premium location surcharge versus a city branch; no specific Luton figure is published, so none is stated here.",
    "peakSeason": "Demand and prices peak from June through September and around Christmas and New Year, while January and February are the quietest, cheapest months.",
    "moneyTip": "The Car Hire Centre is off-terminal, so budget for the free shuttle from Bus Bay C both ways; a central London pickup avoids the airport's premium location surcharge if your trip starts in the city."
  },
  "london-city": {
    // src: https://www.avis.co.uk/drive-avis/car-hire-locations/europe/united-kingdom/england/london/london-city-airport (Avis + sister brand Budget). London City's own car-hire page returned HTTP 403, so other brands could not be verified.
    "suppliers": "Avis and its sister brand Budget are confirmed just outside the terminal via Avis's own location page. Other brands may also operate there; check the supplier list when you compare.",
    "airportFee": "UK car-hire quotes include 20% VAT. London City sits inside the London-wide ULEZ, so a non-compliant car is also charged £12.50 a day from pickup. No specific airport location-surcharge figure is published, so none is stated.",
    "peakSeason": "As a business-focused airport, demand and rates run highest on weekdays and in the autumn conference season; weekends and mid-summer are usually quieter.",
    "moneyTip": "London City has the fewest car-hire brands of the London airports and sits inside the ULEZ; for a wider choice or a specific car class, compare it against Gatwick or Stansted."
  },
  "london-southend": {
    // src: https://londonsouthendairport.com/getting-to-and-from/car-hire/ (Green Motion is the only brand the airport's own page names)
    "suppliers": "Green Motion is the car-hire operator named on London Southend's own car-rental page, with a desk inside the Arrivals Hall; other brands sometimes advertised by aggregators are not listed by the airport and are omitted here.",
    "airportFee": "UK car-hire quotes include 20% VAT, and the airport pickup adds a premium location surcharge versus a city branch; no specific Southend figure is published, so none is stated here.",
    "peakSeason": "Demand and prices peak in the summer leisure season from June through September, while winter outside the holidays is the quietest, cheapest time.",
    "moneyTip": "Southend has the fewest car-hire brands and the longest drive into London of the London airports (about 60 km); for more choice or a London-centred trip, compare Stansted or a central London branch."
  },
  "paris-orly": {
    // suppliers OMITTED (full list): parisaeroport.fr is bot-blocked; only Enterprise confirmed via its own page (https://www.enterprise.fr/en/car-hire-locations/fr/paris-orly-airport-f5ac.html, Orly 3 building).
    "suppliers": "Enterprise is confirmed on-site via its own location page, collecting from the Orly 3 building. Other brands may also operate there; check the supplier list when you compare.",
    "airportFee": "French car-hire quotes include 20% VAT (TVA); airport pickups add a premium location surcharge, and drivers under 25 face a young-driver surcharge, with amounts varying by supplier. No specific Orly figure is published, so none is stated.",
    "peakSeason": "July and August are the busiest and most expensive months due to peak tourist demand, while January and February are the cheapest.",
    "moneyTip": "Take the RER or Orlyval into central Paris and hire from a city agency instead of Orly, since city pickups commonly run below airport rates and skip the premium location surcharge."
  },
  "paris-beauvais": {
    // src: https://www.aeroportparisbeauvais.com/en/access-parking/car-rental
    "suppliers": "Sixt, Hertz (with Thrifty), Europcar and Goldcar operate from the airport's single dedicated car-rental hall.",
    "airportFee": "French car-hire quotes include 20% VAT (TVA); airport pickups add a premium location surcharge, and under-25 drivers face a young-driver surcharge, with amounts varying by supplier. No specific Beauvais figure is published, so none is stated.",
    "peakSeason": "July and August bring the highest demand and prices, while January and February are the cheapest months.",
    "moneyTip": "Beauvais is a low-cost airport about 69 km from Paris, so factor in the A16 toll and the long drive; if your trip is Paris-centred, compare the all-in cost against Orly or a central Paris branch."
  },
  "girona": {
    // src: https://www.aena.es/en/girona-costa-brava/airport-services/car-hire.html
    "suppliers": "Hertz, Goldcar/InterRent, Thrifty and Gobycar are the brands Aena lists at Girona-Costa Brava.",
    "airportFee": "Spanish car-hire quotes include 21% VAT (IVA); airport pickups add a location surcharge, under-25 drivers face a young-driver fee, and most suppliers use a full-to-full fuel policy. No specific Girona figure is published, so none is stated.",
    "peakSeason": "Demand and prices peak in July and August as Costa Brava tourism peaks, and are lowest in the winter months.",
    "moneyTip": "Girona is marketed as a Barcelona airport but is about 74 km away; if Barcelona is your destination, compare the all-in cost against El Prat (BCN). The AP-7 down the coast is now toll-free."
  },
  "reus": {
    // src: https://www.aena.es/en/reus/airport-services/car-hire.html (only Sixt and Goldcar confirmed on Floor 0; other brands not on Aena's page, so omitted)
    "suppliers": "Aena lists airport desks for Sixt and Goldcar. Other brands sold by booking sites may be based off the airport with a shuttle, so check where your booking says to collect.",
    "airportFee": "Spanish car-hire quotes include 21% VAT (IVA); airport pickups add a location surcharge, under-25 drivers face a young-driver fee, and most suppliers use a full-to-full fuel policy. No specific Reus figure is published, so none is stated.",
    "peakSeason": "Reus is busiest in summer with Costa Daurada beach traffic to Salou, and quietest in winter.",
    "moneyTip": "Reus is closest to Salou, PortAventura and Tarragona; for Barcelona (about 103 km northeast) compare against El Prat. The AP-7 around Tarragona is now toll-free."
  },
  "rome-ciampino": {
    // src: https://www.adr.it/web/aeroporti-di-roma-en/pax-cia-car-rental
    "suppliers": "Autovia, Avis-Budget, Drivalia, Europcar, Hertz (with Thrifty and Dollar), Locauto (with Enterprise, National and Alamo), Sicily by Car-Auto Europa and Sixt operate from Ciampino's P6, P8 and P12 car parks, each linked to the terminal by a free shuttle.",
    "airportFee": "Italian car-hire quotes include 22% VAT (IVA); airport pickups add a premium location surcharge, and under-25 drivers face a young-driver surcharge, with amounts varying by supplier. No specific Ciampino figure is published, so none is stated.",
    "peakSeason": "Demand and prices peak from spring through summer and around the winter holidays, while January and February outside the holidays are cheapest.",
    "moneyTip": "Stay out of Rome's ZTL: a single camera-detected entry in a hire car usually comes back months later as a fine plus the rental company's admin fee, so park outside the historic centre. The P6/P8/P12 car parks mean a short shuttle both ways."
  },
  "nashville": {
    "suppliers": "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Sixt, and Thrifty all operate on-site at BNA's terminal-level rental counters.",
    "airportFee": "The Metropolitan Nashville Airport Authority charges a customer facility charge of $10 per rental day, per its FY2026 rates and charges schedule. The charge was raised from $4.50 in November 2024 to help fund a new consolidated rental car facility. WSMV reported a four-day Thanksgiving rental at $476 at the airport against $249 downtown.",
    "peakSeason": "Demand and prices typically peak around CMA Fest in June and through the spring-to-fall bachelorette-party tourism season, plus major conventions. The quietest, cheapest window is usually deep winter, January and February.",
    "moneyTip": "Comparing the on-airport counter rate against an off-airport Nashville-area branch a few miles from BNA is usually worthwhile, since off-airport locations don't pass through the Metropolitan Nashville Airport Authority's $10-per-day customer facility charge."
  }
};

// Structured fee values, transcribed verbatim from the source-backed `airportFee`
// prose above (same session sources). ONLY single, unambiguous numbers are
// captured — where the prose gives a range ("10 to 11%") or no amount, the field
// is omitted (never averaged or guessed), so the fee table surfaces real figures
// and silently drops rows it cannot state honestly. Fields (all optional):
//   concessionPct   – single % airport concession/recovery fee on the base rate
//   cfcPerDay       – customer facility charge, $ per rental day
//   cfcPerContract  – customer facility charge billed once per rental, not per day
//   cfcCapDays      – day cap on the CFC, when the prose states one
//   cfcNone: true   – airport explicitly publishes NO facility charge
//   vatPct          – VAT/IVA/TVA/GST already included in the quoted EU/UK rate
//   taxNote         – short qualitative note on other taxes (no invented numbers)
export const AIRPORT_FEES = {
  // "customer facility charge of $10 per rental day" (MNAA FY2026 rates and charges); concession fee not confirmed, omitted
  "nashville": { cfcPerDay: 10 },
  // "$6 customer facility charge per rental day plus an 11.11% airport concession recovery fee ... on top of state and local taxes"
  "phoenix-sky-harbor": { concessionPct: 11.11, cfcPerDay: 6, taxNote: "plus Arizona state and local taxes" },
  // "$4.50 per day customer facility charge" (HDOT); concession % not confirmed for HNL by a primary source, omitted
  "honolulu": { cfcPerDay: 4.5 },
  // "facility charge of roughly $3.55 per day ... 11.11% concession recovery fee and Washington state and King County taxes"
  "seattle-tacoma": { concessionPct: 11.11, cfcPerDay: 3.55, taxNote: "plus an $8 per-transaction fee and Washington state + King County taxes" },
  // "customer facility charge of about $10 per rental contract plus an 11.11% concession recovery fee and California state and local taxes"
  "san-francisco": { concessionPct: 11.11, cfcPerContract: 10, taxNote: "plus California state and local taxes" },
  // "roughly a 10% concession recovery fee plus a customer facility charge of about $5.50 per day with no cap"
  "las-vegas-harry-reid": { concessionPct: 10, cfcPerDay: 5.5 },
  // DEN Part 125 ordinance: CFC $6.00 per rental transaction day (flydenver.com, Sept 2023). Concession % not confirmed from a primary source, so left out.
  "denver": { cfcPerDay: 6, taxNote: "plus a concession recovery fee; the rate is not included here" },
  // "DEN is one of the few ... JFK ... no customer facility charge"
  "new-york-jfk": { concessionPct: 14.29, cfcNone: true, taxNote: "plus other airport fees and New York State and City sales tax" },
  "new-york-lga": { concessionPct: 14.29, cfcNone: true, taxNote: "plus other airport fees and New York State and City sales tax" },
  // "customer facility charge of around $5.35 per day with no cap plus an airport concession recovery fee"
  "miami": { cfcPerDay: 5.35, taxNote: "plus an airport concession recovery fee (Miami-Dade County)" },
  // "11.11% concession recovery fee plus a customer facility charge of about $8.50 per day ... combined Georgia state and local rental taxes of roughly 8.9%"
  "atlanta": { concessionPct: 11.11, cfcPerDay: 8.5, taxNote: "plus Georgia state and local rental taxes of roughly 8.9%" },
  // "customer facility charge of about $5 per day ... concession recovery fee of roughly 11 to 12%" → concession is a range, omit
  "fort-myers": { cfcPerDay: 5 },
  // "customer facility charge of $5 per day with no cap ... concession recovery fee of roughly 10 to 11%" → concession range, omit
  "raleigh-durham": { cfcPerDay: 5 },
  // "customer facility charge of $9 per day capped at 5 days ($45 maximum) ... roughly 8 to 11% range" → concession range, omit
  // concession 11.11%: Tax Foundation data behind its April 2026 rental car study (confirmed by Adam Hoffer, Tax Foundation, by email 10 Dec 2026), same rate as SFO and LAX
  "sacramento": { concessionPct: 11.11, cfcPerDay: 9, cfcCapDays: 5 },
  // "customer facility charge of $6.75 per rental day with no cap ... concession recovery fee of around 11%"
  "austin": { concessionPct: 11, cfcPerDay: 6.75 },
  // CFC $8.00 per transaction day, max 12 days per contract: Salt Lake City Consolidated Fee Schedule (slcairport.com, read 11 Dec 2026). Was $5 before.
  "salt-lake-city": { concessionPct: 10, cfcPerDay: 8, cfcCapDays: 12 },
  // "customer facility charge of $6 per rental day up to a 10-day cap ... concession recovery fee of about 10%"
  "portland": { concessionPct: 10, cfcPerDay: 6, cfcCapDays: 10 },
  // "concession recovery fee of around 10 to 11% ... customer facility charge commonly quoted at about $3 per rental day" → concession range, omit
  "houston-intercontinental": { cfcPerDay: 3 },
  // "concession recoupment fee of about 10%, a rental car facility charge of roughly $3.95 per day ... Florida surcharge of about $2 per day ... 6% state tax"
  "fort-lauderdale": { concessionPct: 10, cfcPerDay: 3.95, taxNote: "plus a ~$2/day Florida surcharge, a small vehicle licence fee and 6% state tax" },
  // "11.11% concession recovery fee plus a customer facility charge of about $9 per day (capped at 5 days)"
  // CFC $9: LAWA published schedule (effective 1 Sep 2019) and a LAWA-commissioned report. California raised the allowed cap to $12 (AB 1150, signed 1 Oct 2025) and one supplier quote shows $12; not confirmed that LAX applies it.
  "los-angeles-lax": { concessionPct: 11.11, cfcPerDay: 9, cfcCapDays: 5, taxNote: "uses the $9 per day charge on the airport's published schedule; an airport report from December 2025 sets out a rise to $12 per day in 2026 and a supplier quote shows $12, but we could not confirm the start date" },
  // "concession recovery fee of roughly 9 to 13% ... customer facility charge of $9 per day (up to a 5-day maximum)" → concession range, omit
  // concession 11.11%: Tax Foundation data behind its April 2026 rental car study (confirmed by Adam Hoffer, Tax Foundation, by email 10 Dec 2026), same rate as SFO and LAX
  // CFC $12 per transaction day, max five days, effective 4 Feb 2026 (board item 12, 4 Dec 2025, Resolution 2025-0087; san.org S&P release: board raised the CFC from $9 to $12 in Dec 2025). Was $9 since 1 Jan 2017 (CFC Compliance Report, 30 Jun 2025).
  "san-diego": { concessionPct: 11.11, cfcPerDay: 12, cfcCapDays: 5 },
  // "11% airport concession fee plus a customer facility charge" → CFC amount not stated, omit
  "santa-ana-sna": { concessionPct: 11 },
  // "10% concession recovery fee plus a customer facility charge of roughly $8 per day with no multi-day cap"
  "chicago-ohare": { concessionPct: 10, cfcPerDay: 8, taxNote: "plus Illinois and Cook County rental taxes" },
  // "10% concession recovery fee and roughly a $7.50 per day customer facility charge ... Texas's 6.25% motor vehicle rental tax"
  "dallas-fort-worth": { concessionPct: 10, cfcPerDay: 7.5, taxNote: "plus Texas's 6.25% motor vehicle rental tax" },
  // "11.11% concession recovery fee plus a $5.90 per day rental auto facility charge ... Minnesota's 9.2% rental car tax and 5% registration fee"
  "minneapolis-saint-paul": { concessionPct: 11.11, cfcPerDay: 5.9, taxNote: "plus Minnesota's 9.2% rental car tax and 5% registration fee" },
  // "11% concession recovery fee and roughly a $6 per day customer facility charge ... Michigan's 6% state use tax"
  "detroit-metro": { concessionPct: 11, cfcPerDay: 6, taxNote: "plus Michigan's 6% state use tax" },
  // "$6 per day customer facility charge ... concession recovery fee (commonly cited around 10 to 11%)" → concession range, omit
  "boston-logan": { cfcPerDay: 6 },
  // "$8.04 per day customer facility charge ... plus the concession recovery fee"
  // concession 14.29%: Tax Foundation, "rental car taxes and fees" (April 2026, from quoted rates on a $250 / 5-day rental); the Port Authority schedule of charges does not publish a rental concession rate
  "newark": { concessionPct: 14.29, cfcPerDay: 8.04, taxNote: "plus other airport fees and state and local taxes" },
  // "$8 per day customer facility charge ... roughly a 10% airport access fee" → access fee, not a concession fee; keep CFC only
  "philadelphia": { cfcPerDay: 8, taxNote: "plus a ~10% airport access fee added by the rental firms" },
  // "$5.75 per day customer facility charge, plus a concession recovery fee ... around 10 to 11.5%" → concession range, omit
  "baltimore": { cfcPerDay: 5.75 },
  // "customer facility charge rose to $9 per day (capped at 7 days) ... concession recovery fee of roughly 11%"
  "orlando": { concessionPct: 11, cfcPerDay: 9, cfcCapDays: 7 },
  // "customer facility charge of about $5.95 per day with no cap, plus a concession recovery fee of about 11.11%"
  "tampa": { concessionPct: 11.11, cfcPerDay: 5.95 },
  // "customer facility charge set at about $9 per contract day ... concession recovery fee ... and California sales tax"
  // concession 11.11%: Tax Foundation data behind its April 2026 rental car study (confirmed by Adam Hoffer, Tax Foundation, by email 10 Dec 2026), same rate as SFO and LAX
  // CFC $9 per contract day, maximum five days, since 1 April 2021: SJC FY2025 Annual CFC Report (13 Nov 2025, Govt Code 50474.3)
  "san-jose": { concessionPct: 11.11, cfcPerDay: 9, cfcCapDays: 5, taxNote: "plus California state and local taxes" },
  // "customer facility charge of about $4.00 per rental day ... concession recovery fee ... Texas's 6.25% motor vehicle rental tax"
  "houston-hobby": { cfcPerDay: 4, taxNote: "plus the concession recovery fee and Texas's 6.25% motor vehicle rental tax" },
  // "customer facility charge of $6 per rental day on on-airport rentals (and a $5/day transportation facility charge off-airport) ... Florida sales tax"
  "west-palm-beach": { cfcPerDay: 6, taxNote: "on-airport (off-airport pickups pay a $5/day transportation facility charge instead), plus Florida sales tax and the concession fee" },

  // --- EU / UK: VAT is the one clean number the sources state. The premium
  // airport location surcharge is real but no figure is published, so it stays
  // in the prose row, not here.
  "london-heathrow": { vatPct: 20, taxNote: "VAT is included in the quoted rate; a premium airport location surcharge applies but no figure is published" },
  "edinburgh": { vatPct: 20, taxNote: "VAT is included in the quoted rate; a premium airport location surcharge applies but no figure is published" },
  "manchester": { vatPct: 20, taxNote: "VAT is included in the quoted rate; a premium airport location surcharge applies but no figure is published" },
  "london-gatwick": { vatPct: 20, taxNote: "VAT is included in the quoted rate; a premium airport location surcharge applies but no figure is published" },
  "london-stansted": { vatPct: 20, taxNote: "VAT is included in the quoted rate; a premium airport location surcharge applies but no figure is published" },
  "london-luton": { vatPct: 20, taxNote: "VAT is included in the quoted rate; a premium airport location surcharge applies but no figure is published" },
  "london-city": { vatPct: 20, taxNote: "VAT is included in the quoted rate; inside the London ULEZ a non-compliant car is charged £12.50/day from pickup" },
  "london-southend": { vatPct: 20, taxNote: "VAT is included in the quoted rate; a premium airport location surcharge applies but no figure is published" },
  "paris-cdg": { vatPct: 20, taxNote: "TVA is included in the quoted rate; an airport location surcharge and an under-25 young-driver surcharge apply, amounts varying by supplier" },
  "paris-orly": { vatPct: 20, taxNote: "TVA is included in the quoted rate; an airport location surcharge and an under-25 young-driver surcharge apply, amounts varying by supplier" },
  "paris-beauvais": { vatPct: 20, taxNote: "TVA is included in the quoted rate; an airport location surcharge and an under-25 young-driver surcharge apply, amounts varying by supplier" },
  "malaga": { vatPct: 21, taxNote: "IVA is included in the quoted rate; an airport location surcharge applies but no figure is published" },
  "alicante": { vatPct: 21, taxNote: "IVA is included in the quoted rate; an airport concession fee applies but no figure is published" },
  "palma-mallorca": { vatPct: 21, taxNote: "IVA is included in the quoted rate; an airport location surcharge applies but no figure is published" },
  "tenerife-south": { vatPct: 21, taxNote: "IVA is included in the quoted rate" },
  "gran-canaria": { vatPct: 21, taxNote: "IVA is included in the quoted rate; an in-airport location surcharge applies but no figure is published" },
  "barcelona": { vatPct: 21, taxNote: "IVA is included in the quoted rate; an airport facility surcharge applies but no figure is published" },
  "madrid": { vatPct: 21, taxNote: "IVA is included in the quoted rate" },
  "girona": { vatPct: 21, taxNote: "IVA is included in the quoted rate; an airport location surcharge applies but no figure is published" },
  "reus": { vatPct: 21, taxNote: "IVA is included in the quoted rate; an airport location surcharge applies but no figure is published" },
  "lisbon": { vatPct: 23, taxNote: "VAT is included in the quoted rate; an airport location surcharge applies but no figure is published" },
  "porto": { vatPct: 23, taxNote: "VAT is included in the quoted rate; an airport location surcharge applies but no figure is published" },
  "rome-ciampino": { vatPct: 22, taxNote: "IVA is included in the quoted rate; an airport location surcharge applies but no figure is published" },
};
