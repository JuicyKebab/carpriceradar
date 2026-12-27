// German texts for the airports in the German section (/de). Translated from the
// checked English data (lib/airports.js, lib/rentalPickup.js, lib/rentalDepth.js,
// lib/airportDetails.js); fee numbers are NOT repeated here, they come from
// AIRPORT_FEES so both languages always show the same figures. Unchecked figures
// in the English tips (percent savings, dollar ranges) are left out on purpose.
//
// Airport choice: NTTO Market Profile Germany (ports of entry 2019: New York,
// Newark, Miami, San Francisco, Los Angeles lead) plus the regions German
// visitors visit most (Florida, California, Las Vegas and the Southwest).
// When an English fact changes, change it here too.

export const DE_SLUGS = [
  "new-york-jfk",
  "newark",
  "miami",
  "los-angeles-lax",
  "san-francisco",
  "las-vegas-harry-reid",
  "orlando",
  "fort-myers",
  "tampa",
  "fort-lauderdale",
  "san-diego",
  "phoenix-sky-harbor",
  // Added Dec 2026: German-language searches already land on the English pages
  // of these four (Search Console, country Germany), and Hawaii has German demand.
  "seattle-tacoma",
  "honolulu",
  "philadelphia",
  "houston-intercontinental",
];

const H24 = "täglich rund um die Uhr";

export const AIRPORTS_DE = {
  "new-york-jfk": {
    city: "New York",
    name: "John F. Kennedy International Airport",
    pickup: "Mietwagenzentrum am Federal Circle, erreichbar mit dem AirTrain",
    center:
      "Alle Anbieter sitzen im Mietwagenzentrum am Federal Circle. Dorthin fahren Sie mit dem AirTrain von jedem Terminal; die Fahrt zwischen den Terminals und dem Federal Circle ist kostenlos. Vom Terminal bis zum Schalter dauert es 15 bis 20 Minuten.",
    terminals: [
      {
        terminal: "Alle Terminals (1, 4, 5, 7, 8)",
        where: "Mit dem AirTrain von jedem Terminal zum Federal Circle; die Fahrt zwischen Terminals und Federal Circle kostet nichts",
        frequency: "AirTrain alle 5 bis 15 Minuten",
      },
    ],
    hours: [{ brand: "Avis", hours: H24 }],
    taxNote: "dazu weitere Flughafengebühren sowie die Umsatzsteuer von Bundesstaat und Stadt New York",
    driving:
      "In New York City selbst Auto zu fahren ist mühsam, und Parken ist teuer. Die meisten Mieter am JFK fahren ohnehin weiter nach Long Island, in den Norden des Bundesstaats oder nach Neuengland. Brücken und Tunnel in New York sind bargeldlos: Sie zahlen per E-ZPass oder über das teurere Tolls by Mail. Wer in Manhattan bis zur 60th Street und südlich davon fährt, zahlt zusätzlich die Staugebühr der MTA: 9 $ pro Tag für ein Auto mit E-ZPass zur Hauptzeit (werktags 5 bis 21 Uhr, am Wochenende 9 bis 21 Uhr), nachts 2,25 $. Die E-ZPass-Programme der Vermieter kosten zusätzlich eine eigene Tagesgebühr.",
    season:
      "Am teuersten ist es im Sommer (Juni bis August) und rund um Feiertage wie den 4. Juli und Labor Day. Am günstigsten sind der Januar und Nebensaison-Monate wie der September.",
    tip: "Am JFK fällt keine Facility Charge an, deshalb zählt vor allem der Zeitpunkt: Eine Abholung unter der Woche kann günstiger sein als ein Start am Donnerstag oder am Wochenende.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless und Sixt",
  },
  newark: {
    city: "Newark",
    name: "Newark Liberty International Airport",
    pickup: "Rental Car Center auf den Ebenen 1 bis 3 im Parkhaus von Terminal A",
    center:
      "Alle Anbieter sitzen im Rental Car Center auf den Ebenen 1 bis 3 des Parkhauses von Terminal A. Von Terminal A gehen Sie zu Fuß, ohne Shuttle oder AirTrain. Von den Terminals B und C fahren Sie mit dem kostenlosen AirTrain zur Station Terminal A und folgen dort den Schildern zum Rental Car Center.",
    terminals: [
      {
        terminal: "Terminal A",
        where: "Das Rental Car Center ist zu Fuß erreichbar, im Parkhaus von Terminal A. Ebene 1: Dollar, Hertz, Sixt, Thrifty. Ebene 2: Alamo, Enterprise, National. Ebene 3: Avis, Budget, Drivo, Payless",
        frequency: null,
      },
      {
        terminal: "Terminal B / Terminal C",
        where: "Mit dem AirTrain zur Station Terminal A, dann den Schildern zum Rental Car Center folgen",
        frequency: null,
      },
    ],
    hours: [],
    taxNote: "dazu weitere Flughafengebühren sowie Steuern von Bundesstaat und Kommune",
    driving:
      "New Jersey Turnpike und Garden State Parkway sind bargeldlos und laufen über E-ZPass. Ohne Transponder wird nach Kennzeichen abgerechnet, zu einem höheren Tarif. Die Mautprogramme der Vermieter, etwa Hertz PlatePass oder Avis e-Toll, berechnen zudem eine tägliche Gebühr, auch an Tagen ohne Mautstraße. Der Flughafen liegt direkt an der Turnpike-Ausfahrt 14/13A. Nach Manhattan geht es durch den Lincoln Tunnel, den Holland Tunnel oder über die George Washington Bridge, alle bargeldlos; nachmittags staut es sich dort oft über Kilometer. In Manhattan ab der 60th Street südwärts kommt die Staugebühr der MTA hinzu: 9 $ pro Tag mit E-ZPass zur Hauptzeit, nachts 2,25 $.",
    season:
      "Am teuersten ist es im Sommer sowie rund um Thanksgiving und die Feiertage zum Jahresende, wenn der Flugverkehr im Raum New York am stärksten ist. Januar und Februar sind meist am günstigsten.",
    tip: "Fragen Sie am Schalter, was das Mautprogramm des Vermieters pro Tag kostet, bevor Sie es annehmen. Die Gebühr läuft meist für jeden Miettag.",
    suppliers: "Alamo, Avis, Budget, Dollar, Drivo, Enterprise, Hertz, National, Payless, Sixt und Thrifty",
  },
  miami: {
    city: "Miami",
    name: "Miami International Airport",
    pickup: null,
    center:
      "Das Rental Car Center ist mit dem Terminal über den MIA Mover verbunden, eine fahrerlose Bahn: kostenlos, im dichten Takt, etwa 5 Minuten Fahrt. Alle großen Marken sitzen im selben Gebäude.",
    terminals: [
      {
        terminal: "Alle Terminals",
        where: "MIA Mover ab der Station auf Ebene 3 zwischen den Parkhäusern Dolphin und Flamingo, erreichbar über die Laufbänder auf Ebene 3",
        frequency: null,
      },
    ],
    hours: [
      {
        brand: "Avis",
        hours: null,
        after: "Auf Ebene 2 (Car Returns) abstellen, Kilometerstand und Tankfüllung notieren, Schlüssel im Auto lassen, nicht abschließen; die Quittung gibt es auf Ebene 4",
      },
    ],
    taxNote: "dazu eine Konzessionsgebühr des Flughafens (Miami-Dade County)",
    driving:
      "In Südflorida sind viele Schnellstraßen mautpflichtig (SunPass, 836, 826, Turnpike), und die meisten rechnen nach Kennzeichen ab. Ein Mietwagen ohne Transponder sammelt so schnell Bearbeitungsgebühren an. Klären Sie die Mautregelung am Schalter. Im Sommer setzen Gewitter am Nachmittag Unterführungen unter Wasser.",
    season:
      "Am teuersten ist die Wintersaison von Dezember bis April, mit dem Dezember als teuerstem Monat. September bis Anfang November ist durchgehend am günstigsten.",
    tip: "Für Dezember bis April früh buchen und die Preise am MIA mit Fort Lauderdale (FLL) oder mit Stationen außerhalb des Flughafens vergleichen.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Thrifty, Payless, Sixt, ACE und weitere",
  },
  "los-angeles-lax": {
    city: "Los Angeles",
    name: "Los Angeles International Airport",
    pickup: null,
    center:
      "Alle großen Marken sind 2026 in das neue LAX Rental Car Center an der 5251 W 98th St gezogen, ein fünfstöckiges Gebäude für rund 18.000 Fahrzeuge. Gehen Sie von der Gepäckausgabe auf die untere Ebene (Ankunft) und suchen Sie die lila Schilder „Rental Car Shuttles“; kostenlose Shuttles fahren ab jedem Terminal. Rechnen Sie mit 15 bis 20 Minuten vom Terminal bis zum Schalter.",
    terminals: [
      {
        terminal: "Alle Terminals",
        where: "Die Mietwagen-Shuttles halten an den lila Schildern „Rental Car Shuttles“ am äußeren Bordstein der unteren Ebene (Ankunft), vor der Gepäckausgabe",
        frequency: null,
      },
    ],
    hours: [
      { brand: "Avis", hours: null, after: "Der Schalter im Return Center ist immer besetzt" },
      { brand: "Hertz", hours: H24 },
    ],
    taxNote: null,
    // Shown under its own label: it explains the facility charge, it is not a tax.
    feeNote:
      "Wir rechnen mit den 9 $ pro Tag aus dem veröffentlichten Gebührenplan des Flughafens. Ein Bericht des Flughafens vom Dezember 2025 sieht für 2026 eine Erhöhung auf 12 $ pro Tag vor, und ein Angebot eines Anbieters zeigt bereits 12 $. Ab wann das gilt, konnten wir nicht bestätigen.",
    driving:
      "FasTrak ist der Transponder für die 91 Express Lanes und andere Mautspuren in Los Angeles. Viele Mietwagen haben ihn bereits an Bord und buchen die Maut direkt von Ihrer Karte ab. Die 405 durch den Sepulveda Pass und das Kreuz 101/110 in Downtown stehen an den meisten Werktagnachmittagen im Stau, planen Sie also Puffer ein. Century Blvd und Sepulveda Blvd direkt am Flughafen sind zu Stoßzeiten oft verstopft.",
    season: "Nachfrage und Preise sind im Juli und August am höchsten. Januar und Februar sind die ruhigsten und günstigsten Monate.",
    tip: "Tanken Sie vor der Rückgabe an einer Tankstelle abseits des Flughafens. Rund um das Rental Car Center ist Benzin spürbar teurer.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Europcar, Fox, Hertz, National, Payless, Sixt, Thrifty und Zipcar",
  },
  "san-francisco": {
    city: "San Francisco",
    name: "San Francisco International Airport",
    pickup: null,
    center:
      "Mit dem kostenlosen AirTrain (Red Line) fahren Sie zum Rental Car Center, in dem alle Marken unter einem Dach sitzen. Der AirTrain fährt rund um die Uhr, die Fahrt von den Terminals dauert etwa 5 Minuten. Alamo, Avis, Budget, Dollar, Enterprise, National, Sixt und Thrifty haben ihre Schalter im 4. Stock, Hertz und Fox im Erdgeschoss.",
    terminals: [],
    hours: [{ brand: "Avis", hours: H24, after: "Rückgabe rund um die Uhr" }],
    taxNote: "dazu Steuern des Bundesstaats Kalifornien und der Kommune",
    driving:
      "Die Brücken in der Bay Area sind mautpflichtig und größtenteils bargeldlos. Die Golden Gate Bridge rechnet nach Kennzeichen ab; ohne passendes Mautpaket zahlen Sie mit dem Mietwagen drauf. Parkplätze in der Stadt sind knapp und teuer, klären Sie also vor der Hotelbuchung, wo das Auto über Nacht steht.",
    season: "Juni bis August, besonders der Juli, sind am teuersten. Im Januar und Februar liegen die Preise deutlich darunter.",
    tip: "Tanken Sie vor der Rückgabe in South San Francisco statt an den teureren Tankstellen direkt an der Rückgabe.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Sixt und Thrifty",
  },
  "las-vegas-harry-reid": {
    city: "Las Vegas",
    name: "Harry Reid International Airport",
    pickup: null,
    center:
      "Das Rental Car Center liegt knapp 5 km von den Terminals entfernt; ein eigener Shuttle fährt rund um die Uhr. Bis zum Schalter vergehen 15 bis 20 Minuten. Es gehört zu den meistgenutzten Mietwagenzentren der USA, am Wochenende kommen die Schlangen nur langsam voran.",
    terminals: [
      {
        terminal: "Terminal 1",
        where: "Von der Gepäckausgabe zu Ground Transportation auf Ebene 1; die Haltestelle des Rental Car Shuttle liegt vor den Türen 10 und 11",
        frequency: null,
      },
      {
        terminal: "Terminal 3",
        where: "Von der Gepäckausgabe zu Ground Transportation auf Ebene Zero; Haltestellen des Rental Car Shuttle an beiden Enden des Terminals",
        frequency: null,
      },
    ],
    hours: [
      {
        brand: "Avis",
        hours: H24,
        after: "Rückgabe rund um die Uhr; ist niemand da, Schlüssel im Auto lassen, Kilometerstand und Tankfüllung notieren und die Quittung oben am Schalter holen",
      },
      { brand: "Hertz", hours: H24 },
    ],
    taxNote: null,
    driving:
      "Die meisten Fahrten laufen über die I-15 und den Autobahnring 215; im Großraum Las Vegas gibt es keine Mautstraßen. Wer zum Grand Canyon oder in den Zion-Nationalpark fährt, nimmt besser ein größeres Auto mit viel Reichweite: Zwischen den Tankstellen liegen lange, heiße Strecken.",
    season:
      "Teuer wird es bei großen Messen wie CES und SEMA, am Formel-1-Wochenende und an Silvester. Der Januar und die Nebensaison (Februar bis Mai, September bis Oktober) sind spürbar günstiger.",
    tip: "Eine Station abseits des Flughafens, etwa in einem Wohnviertel statt am Strip, spart die Gebühren des Flughafens.",
    suppliers: "ACE, Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Sixt und Thrifty",
  },
  orlando: {
    city: "Orlando",
    name: "Orlando International Airport",
    pickup: "Schalter im Flughafen: Terminal A und B auf den Ebenen R1 und R2 der Parkhäuser, Terminal C im Parkhaus C1 und C2",
    center:
      "Am MCO gibt es kein ausgelagertes Mietwagenzentrum; die Anbieter sitzen in den Parkhäusern der Terminals. Bei Terminal A und B (North Terminal Complex) sind die Schalter in das Parkhaus des Terminals eingebaut, bei Terminal C holen Sie das Auto im Parkhaus C1 oder C2 ab. Ein Shuttle brauchen Sie in keinem Fall.",
    terminals: [
      {
        terminal: "Terminal A / Terminal B",
        where: "Alamo, Enterprise und National auf Ebene R1; Avis, Budget, Dollar, Hertz, Payless und Thrifty auf Ebene R2; Sixt auf Ebene P1. Die Rückgabe-Ebene hängt vom Terminal ab, zum Beispiel Avis, Budget und Payless: A auf R1, B auf R2; Dollar, Hertz und Thrifty: A auf R2, B auf R1",
        frequency: null,
      },
      {
        terminal: "Terminal C",
        where: "Abholung und Rückgabe im Parkhaus C1 (Alamo, Enterprise, National, Sixt) oder C2 (Avis, Budget, Dollar, Hertz, Payless, Thrifty)",
        frequency: null,
      },
    ],
    hours: [{ brand: "Enterprise", hours: "täglich 7:00 bis 23:59 Uhr", after: "Rückgabe außerhalb der Öffnungszeiten möglich" }],
    taxNote: null,
    driving:
      "In Florida wird die Maut per SunPass oder per Kennzeichen abgerechnet; bei Abrechnung per Kennzeichen schlägt der Vermieter eine eigene Bearbeitungsgebühr auf. Die Schnellstraßen in Zentralflorida, die 417 (GreeneWay), die 528 (Beachline, der direkte Weg nach Cocoa Beach und Port Canaveral) und die 429, sind alle mautpflichtig. Ein Transponder ist nicht automatisch dabei, fragen Sie am Schalter. Im Sommer bremsen fast tägliche Gewitter am Nachmittag den Verkehr auf der I-4 stark aus.",
    season: "Am teuersten sind der Dezember und die Zeit der Spring Break im März und April, am günstigsten September und Januar.",
    tip: "Vergleichen Sie die Angebote aller Marken vor Ort, statt das erste Ergebnis zu buchen: Dasselbe Auto kostet für dieselben Tage nicht bei jeder Marke gleich viel.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt und Thrifty",
  },
  "fort-myers": {
    city: "Fort Myers",
    name: "Southwest Florida International Airport",
    pickup: null,
    center:
      "Das Rental Car Center liegt direkt gegenüber dem Terminal im Erdgeschoss des Parkhauses, zu Fuß von der Gepäckausgabe erreichbar. Ein Shuttle brauchen Sie nicht, folgen Sie hinter der Gepäckausgabe einfach den Schildern „Rental Cars“.",
    terminals: [
      {
        terminal: "Alle Concourses",
        where: "Das Rental Car Service Center liegt im Erdgeschoss des Parkhauses: von der Gepäckausgabe nach unten, hinaus und über die Straße. Shuttles gibt es nur für Anbieter außerhalb des Flughafens, auf der unteren Ebene am Ostende des Parkhauses",
        frequency: null,
      },
    ],
    hours: [],
    taxNote: null,
    driving:
      "Wer über den Fluss nach Cape Coral will, zahlt auf der Midpoint Bridge und der Cape Coral Bridge Maut, per SunPass oder per Kennzeichen. Die I-75, die Hauptachse am Flughafen, ist hier mautfrei. Meist ist wenig Verkehr, in der Wintersaison (Dezember bis April) aber deutlich mehr, und in der Hurrikansaison kann es plötzlich Evakuierungsverkehr auf der I-75 geben.",
    season: "Am teuersten ist es von Januar bis März in der Wintersaison, am günstigsten in der heißen Nebensaison von Juni bis September.",
    tip: "Alle großen Marken sitzen im selben Rental Car Center, ein Vergleich vor Ort ist also schnell gemacht. Buchen Sie für die Wintersaison früh, dann werden die Autos schnell knapp.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Europcar, Fox, Hertz, National, Payless, Sixt und Thrifty",
  },
  tampa: {
    city: "Tampa",
    name: "Tampa International Airport",
    pickup: "Rental Car Center, rund vier Minuten Fahrt vom Main Terminal mit der fahrerlosen Bahn SkyConnect",
    center:
      "Das Rental Car Center liegt südlich des Economy-Parkhauses. Vom Main Terminal fahren Sie mit dem kostenlosen SkyConnect, einer fahrerlosen Bahn, in unter 5 Minuten hin, mit einem Halt am Economy-Parkhaus.",
    terminals: [
      {
        terminal: "Main Terminal / Airsides",
        where: "Der SkyConnect verbindet Main Terminal, Economy-Parkhaus und Rental Car Center (zweiter Halt nach Economy Parking). Wer ohne Gepäck aus den Airsides kommt, geht zur SkyConnect-Station im Main Terminal (zwischen P.F. Chang's und Hard Rock Cafe) und fährt ab dem Boarding Level",
        frequency: null,
      },
    ],
    hours: [],
    taxNote: null,
    driving:
      "Auf Tampas mautpflichtigen Schnellstraßen gilt SunPass oder Abrechnung per Kennzeichen, auch auf den Wechselspuren des Selmon Expressway in Downtown. Das Kreuz I-4/I-275 nördlich von Downtown heißt bei Einheimischen nicht umsonst „Malfunction Junction“. Im Sommer ziehen nachmittags häufig Gewitter auf.",
    season: "Am teuersten ist es von Dezember bis April, besonders im März, am günstigsten von Juni bis Oktober, meist im September.",
    tip: "Anbieter außerhalb des Flughafens mit kostenlosem Shuttle zahlen die Facility Charge des Rental Car Center nicht und können für dasselbe Auto günstiger sein.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless, Sixt und Thrifty",
  },
  "fort-lauderdale": {
    city: "Fort Lauderdale",
    name: "Fort Lauderdale-Hollywood International Airport",
    pickup: null,
    center:
      "Das Rental Car Center liegt südlich der Terminals, neben Terminal 1. Von Terminal 1 gehen Sie über eine Fußgängerbrücke auf Ebene 2; von den Terminals 2, 3 und 4 fährt rund um die Uhr ein kostenloser Shuttle ab der Gepäckausgabe.",
    terminals: [
      {
        terminal: "Terminal 1",
        where: "Den Schildern „RCC“ zur Fußgängerbrücke am Concourse B folgen, nahe der Sicherheitskontrolle von Concourse B, Ebene 2",
        frequency: null,
      },
      {
        terminal: "Terminal 2, 3, 4",
        where: "Kostenloser Shuttlebus an der Abholzone vor der Gepäckausgabe, untere Ebene (Ankunft)",
        frequency: "alle 10 Minuten, rund um die Uhr",
      },
    ],
    hours: [
      { brand: "Ace", hours: "rund um die Uhr" },
      { brand: "Alamo", hours: "5 bis 24 Uhr" },
      { brand: "Avis", hours: "rund um die Uhr" },
      { brand: "Budget", hours: "rund um die Uhr" },
      { brand: "Dollar", hours: "4 bis 1 Uhr" },
      { brand: "Enterprise", hours: "5 bis 24 Uhr" },
      { brand: "Fox", hours: "5 bis 1 Uhr" },
      { brand: "Hertz", hours: "4 bis 2 Uhr" },
    ],
    taxNote: "dazu rund 2 $ pro Tag Florida-Zuschlag, eine kleine Fahrzeuglizenzgebühr und 6 % Umsatzsteuer des Bundesstaats",
    driving:
      "Auf Floridas Mautstraßen gilt SunPass oder Abrechnung per Kennzeichen, am Schalter werden Sie gefragt, welche Variante Sie wollen. Die I-595, die Hauptverbindung vom Flughafen zur I-95 und zum Turnpike, hat Express-Mautspuren mit wechselnden Preisen. Die I-95 durch Broward County staut sich zur Rushhour zuverlässig, und in der Hurrikansaison (Juni bis November) kann es plötzlich starken Evakuierungsverkehr geben.",
    season: "Dezember bis April ist Hochsaison, mit dem März als vollstem Monat. August bis Oktober, die Hurrikansaison, ist durchgehend am günstigsten.",
    tip: "Eine Miete von August bis Oktober oder eine Station in Fort Lauderdale abseits des Flughafens umgeht die gestapelten Flughafengebühren.",
    suppliers: "Ace, Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Payless, Sixt und Thrifty",
  },
  "san-diego": {
    city: "San Diego",
    name: "San Diego International Airport",
    pickup: null,
    center:
      "Alle Anbieter sitzen im Consolidated Rental Car Center an der 3355 Admiral Boland Way, nicht in Terminal 1 oder 2. Kostenlose blaue Shuttlebusse fahren rund um die Uhr alle 10 bis 15 Minuten von beiden Terminals ab. Fahrt und Weg zum Schalter dauern etwa 10 bis 15 Minuten.",
    terminals: [],
    hours: [{ brand: "Enterprise", hours: "täglich 5:30 bis 23:59 Uhr", after: "Rückgabe außerhalb der Öffnungszeiten am Schalter von National" }],
    taxNote: null,
    driving:
      "Die einzige Mautstraße in San Diego ist die SR-125 (South Bay Expressway) zwischen SR-54 und SR-905, bezahlt per FasTrak oder Kennzeichen. Alles andere, auch I-5, I-8 und I-15, ist mautfrei. Morgens kann Küstennebel den Verkehr in Wassernähe bremsen, und die I-5 durch Downtown staut sich zur Rushhour stark.",
    season: "Am teuersten und vollsten ist der Juni; Januar und März sind meist am günstigsten und ruhigsten.",
    tip: "Eine Station ein bis zwei Meilen abseits des Flughafens, etwa am Pacific Highway, kann die Konzessionsgebühr vermeiden und hat oft trotzdem einen kostenlosen Shuttle.",
    suppliers: "Alamo, Avis, Enterprise, Fox, Hertz, National, Payless, Sixt, Thrifty und Zipcar",
  },
  "phoenix-sky-harbor": {
    city: "Phoenix",
    name: "Phoenix Sky Harbor International Airport",
    pickup: "1805 E. Sky Harbor Circle South (zwischen 16th Street und 24th Street, südlich der Buckeye Road)",
    center:
      "Alle Anbieter sitzen in einem gemeinsamen Rental Car Center, knapp 5 km von den Terminals. Der kostenlose PHX Sky Train fährt rund um die Uhr von Terminal 3 und 4 direkt zur Station am Rental Car Center, ein Shuttle ist nicht nötig. Vom Terminal bis zum Schalter brauchen Sie etwa 15 bis 20 Minuten.",
    terminals: [],
    hours: [{ brand: "Avis", hours: H24, after: "Rückgabe rund um die Uhr" }],
    taxNote: "dazu Steuern des Bundesstaats Arizona und der Kommune",
    driving:
      "Loop 101 und Loop 202 umschließen die Stadt, die meisten Fahrten kommen ohne Stadtstraßen aus. Im Großraum Phoenix gibt es keine Mautstraßen. Im Sommer wird der Asphalt extrem heiß: Prüfen Sie vor der Abfahrt, ob die Klimaanlage kalt bläst.",
    season: "Am teuersten ist es von Januar bis März, wenn Wintergäste und das Frühjahrstraining der Baseball-Teams (Cactus League) in die Stadt kommen. Am günstigsten sind die heißen Sommermonate.",
    tip: "Eine Station außerhalb des Flughafens, etwa in Tempe, Mesa oder an der 7th Avenue, umgeht die Zuschläge des Flughafens.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Sixt und Thrifty",
  },
  "seattle-tacoma": {
    city: "Seattle",
    name: "Seattle-Tacoma International Airport",
    pickup: null,
    center:
      "Alle Anbieter sitzen in der Rental Car Facility außerhalb des Flughafens. Kostenlose Shuttles fahren rund um die Uhr ab der unteren Zufahrt auf Höhe der Gepäckausgabe, am Nordende bei Alaska Airlines oder am Südende bei den internationalen Airlines. Die Fahrt dauert etwa fünf Minuten.",
    terminals: [
      {
        terminal: "Main Terminal",
        where: "Zwei Haltestellen auf der unteren Zufahrt an der Gepäckausgabe: am Nordende bei Alaska Airlines oder am Südende bei den internationalen Airlines",
        frequency: "rund um die Uhr",
      },
    ],
    hours: [
      {
        brand: "Avis",
        hours: H24,
        after: "Auto im Rückgabebereich auf Ebene 1 des Parkhauses abstellen, den ausgefüllten Vertrag und die Schlüssel in den Schlüsselkasten am Rückgabeschalter werfen",
      },
    ],
    taxNote: "dazu etwa 8 $ pro Anmietung sowie Steuern des Bundesstaats Washington und von King County",
    driving:
      "I-5 und I-405 sind zur Rushhour stark verstopft, planen Sie vor dem Rückflug also Puffer ein. Die SR 520 und der Tunnel der SR 99 werden elektronisch abgerechnet (Good To Go!). Fragen Sie am Schalter, wie der Vermieter die Maut abrechnet, sonst folgt später eine Bearbeitungsgebühr.",
    season:
      "Ab April steigen Nachfrage und Preise mit der Alaska-Kreuzfahrtsaison bis in den Oktober, am höchsten sind sie von Juni bis August. Am günstigsten sind die Wintermonate außerhalb der Feiertage.",
    tip: "Tanken Sie vor der Rückgabe an einer Tankstelle am International Boulevard nördlich der Rental Car Facility, statt die Tankpauschale des Vermieters zu zahlen.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Sixt und Thrifty",
  },
  honolulu: {
    city: "Honolulu",
    name: "Daniel K. Inouye International Airport",
    pickup: "Mietwagenzentrum (CONRAC) direkt gegenüber Terminal 2, Schalter auf Ebene 2",
    center:
      "Alle zehn Anbieter sitzen im fünfstöckigen Mietwagenzentrum (CONRAC) direkt gegenüber Terminal 2; die Eingänge liegen vor den Gepäckausgaben 26 und 31. Aus Terminal 2 (Gepäckausgabe 19 bis 31) gehen Sie zu Fuß hinüber, von Terminal 1 und von der internationalen Ankunft fährt ein Shuttle. Die Schalter sind auf Ebene 2.",
    terminals: [
      {
        terminal: "Terminal 1",
        where: "Shuttle ab dem Mittelstreifen im Erdgeschoss (blau-weißer Bordstein), gegenüber den Aufzügen und Rolltreppen zwischen Gepäckausgabe 8 und 9",
        frequency: null,
      },
      {
        terminal: "Terminal 2",
        where: "Von Gepäckausgabe 19 bis 31 zu Fuß zu den Eingängen des CONRAC. Internationale Ankunft (Gepäckausgabe 16 bis 18): Shuttle ab dem Mittelstreifen im Erdgeschoss gegenüber Gepäckausgabe 18",
        frequency: "4 bis 24 Uhr (Öffnungszeiten des Mietwagenzentrums)",
      },
    ],
    hours: [{ brand: "Avis", hours: "täglich 5 bis 1 Uhr" }],
    taxNote: null,
    driving:
      "Die H-1 ist die Hauptachse der Insel und staut sich zur Rushhour zwischen Honolulu und der Westseite stark. Mautstraßen gibt es auf Oahu nicht. Für Oahu reicht ein Kompaktwagen; ein SUV lohnt sich nur mit Surfbrettern oder mit mehreren Personen an der North Shore.",
    season:
      "Am gefragtesten sind Mietwagen im Sommer und über Weihnachten und Neujahr. Im Januar sowie im Frühjahr und Herbst gibt es meist mehr Autos zu niedrigeren Preisen.",
    tip: "Eine Station in Honolulu oder Waikiki abseits des Flughafens spart die Facility Charge und die Konzessionsgebühr des Flughafens.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt und Thrifty",
  },
  philadelphia: {
    city: "Philadelphia",
    name: "Philadelphia International Airport",
    pickup: "Eigene Stationen der Anbieter außerhalb der Terminals; kostenlose Shuttles ab Zone 2 an der Arrivals Road",
    center:
      "Am PHL gibt es kein gemeinsames Mietwagenzentrum: Jeder Anbieter hat eine eigene Station außerhalb der Terminals und einen eigenen kostenlosen Shuttle. Alle Mietwagen-Shuttles halten in Zone 2 an der Arrivals Road vor der Gepäckausgabe. Zu Fuß kommen Sie nicht zum Auto.",
    terminals: [],
    hours: [],
    taxNote: "die Konzessionsgebühr heißt am PHL Zugangsgebühr (Airport Access Fee). Genannt werden etwa 10 % des Grundpreises, bestätigen konnten wir den Satz nicht. Dazu kommen die Steuern.",
    driving:
      "Der Pennsylvania Turnpike rechnet bei Mietwagen per Toll By Plate ab, und der Vermieter schlägt eine eigene Bearbeitungsgebühr auf. Auf der I-95 durch die Stadt wird seit Jahren gebaut, und der Schuylkill Expressway steht zur Rushhour fast immer im Stau.",
    season:
      "Am teuersten ist es im Sommer sowie rund um Thanksgiving und Weihnachten. Januar und Februar sind meist am ruhigsten und günstigsten.",
    tip: "Neben den großen Marken führt der Flughafen auch Turo als Abholoption, eine Plattform für private Vermieter. Vergleichen Sie dort die Preise mit denen an den Schaltern.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National und Sixt, dazu Turo",
  },
  "houston-intercontinental": {
    city: "Houston",
    name: "George Bush Intercontinental Airport",
    pickup: null,
    center:
      "Alle Anbieter sitzen im Rental Car Center, einem eigenen Gebäude außerhalb der Terminals, das rund um die Uhr geöffnet ist. Blau-weiße Busse mit der Aufschrift „Rental Car Shuttle“ fahren vor der Gepäckausgabe der Terminals A, C und E ab; die Fahrt dauert etwa fünf Minuten.",
    terminals: [
      { terminal: "Terminal A", where: "Südseite, Tür A-115", frequency: "7 bis 23 Uhr alle 5 Minuten, nachts alle 10 Minuten" },
      { terminal: "Terminal C", where: "Südseite, Tür C-105 oder C-106", frequency: "7 bis 23 Uhr alle 5 Minuten, nachts alle 10 Minuten" },
      { terminal: "Terminal E", where: "Westseite, Tür E-101", frequency: "7 bis 23 Uhr alle 5 Minuten, nachts alle 10 Minuten" },
    ],
    hours: [{ brand: "Enterprise", hours: "täglich 5:00 bis 23:59 Uhr", after: "Rückgabe außerhalb der Öffnungszeiten möglich" }],
    taxNote: null,
    driving:
      "Das Mautnetz von Harris County (Sam Houston Tollway/Beltway 8, Hardy Toll Road) läuft über EZ TAG und ist komplett bargeldlos. Ein Mietwagen ohne Transponder wird nach Kennzeichen abgerechnet. Die Hardy Toll Road ist der direkteste Weg vom IAH nach Süden. Sommergewitter setzen Unterführungen schnell unter Wasser; nehmen Sie Warnungen vor Sturzfluten ernst.",
    season: "Im Frühjahr (März bis Mai) sind Nachfrage und Preise am höchsten, am ruhigsten sind der Januar und die Herbstmonate.",
    tip: "Vergleichen Sie eine Station in Houston abseits des Flughafens mit dem Schalter am IAH: Dort fallen Facility Charge und Konzessionsgebühr des Flughafens nicht an.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt, Thrifty und Zipcar",
  },
};

// Destination names in German where the English name is not used in German.
export const PLACE_DE = {
  Everglades: "Everglades",
  "Zion National Park": "Zion-Nationalpark",
  "Death Valley": "Death Valley",
  "Hoover Dam": "Hoover Dam",
  "Grand Canyon": "Grand Canyon",
  "Grand Canyon West": "Grand Canyon West",
  "Walt Disney World": "Walt Disney World",
  "Olympic National Park": "Olympic-Nationalpark",
  "Mount Rainier": "Mount Rainier",
};

export const MONTH_DE = {
  January: "Januar", February: "Februar", March: "März", April: "April", May: "Mai", June: "Juni",
  July: "Juli", August: "August", September: "September", October: "Oktober", November: "November", December: "Dezember",
};
