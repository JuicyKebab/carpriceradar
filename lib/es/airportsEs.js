// Spanish (Spain) texts for the airports in the Spanish section (/es).
// Translated from the checked English data (lib/airports.js, lib/rentalPickup.js,
// lib/rentalDepth.js, lib/airportDetails.js), the same facts as the German
// section. Fee numbers are NOT repeated here: they come from AIRPORT_FEES so
// every language shows the same figures. Unchecked figures in the English tips
// are left out on purpose. When an English fact changes, change it here too.
//
// Airport choice: the six US cities with the most car-rental searches from
// Spain ("alquiler coche miami", "... los angeles", "... nueva york",
// "... orlando", "... san francisco", "... las vegas"; keyword data Dec 2026).
// No NTTO port-of-entry profile for Spain was found, so search demand decides.

export const ES_SLUGS = ["miami", "los-angeles-lax", "new-york-jfk", "orlando", "san-francisco", "las-vegas-harry-reid"];

const H24 = "abierto las 24 horas, todos los días";

export const AIRPORTS_ES = {
  miami: {
    city: "Miami",
    name: "Aeropuerto Internacional de Miami",
    pickup: null,
    center:
      "El Rental Car Center está unido a la terminal por el MIA Mover, un tren automático: gratuito, con salidas muy frecuentes y unos 5 minutos de trayecto. Todas las grandes marcas están en el mismo edificio.",
    terminals: [
      {
        terminal: "Todas las terminales",
        where: "MIA Mover desde la estación de la planta 3, entre los aparcamientos Dolphin y Flamingo, a la que se llega por las cintas transportadoras de la planta 3",
        frequency: null,
      },
    ],
    hours: [
      {
        brand: "Avis",
        hours: null,
        after: "Deje el coche en la planta 2 (Car Returns), anote kilometraje y nivel de combustible, deje la llave dentro y sin cerrar; el recibo se recoge en la planta 4",
      },
    ],
    taxNote: "más una tarifa de concesión del aeropuerto (condado de Miami-Dade)",
    driving:
      "En el sur de Florida muchas autopistas son de peaje (SunPass, 836, 826, Turnpike) y la mayoría cobra por matrícula. Un coche de alquiler sin transpondedor acumula rápido cargos de gestión. Pregunte en el mostrador cómo se cobran los peajes. En verano, las tormentas de la tarde inundan los pasos inferiores.",
    season:
      "Lo más caro es la temporada de invierno, de diciembre a abril, con diciembre como el mes más caro. De septiembre a principios de noviembre es siempre lo más barato.",
    tip: "Para diciembre a abril, reserve pronto y compare los precios del MIA con Fort Lauderdale (FLL) o con oficinas fuera del aeropuerto.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Thrifty, Payless, Sixt, ACE y otras",
  },
  "los-angeles-lax": {
    city: "Los Ángeles",
    name: "Aeropuerto Internacional de Los Ángeles",
    pickup: null,
    center:
      "En 2026 todas las grandes marcas se trasladaron al nuevo LAX Rental Car Center, en 5251 W 98th St, un edificio de cinco plantas para unos 18.000 vehículos. Desde la recogida de equipajes baje al nivel inferior (llegadas) y busque los carteles morados «Rental Car Shuttles»; hay autobuses gratuitos desde cada terminal. Cuente con 15 a 20 minutos desde la terminal hasta el mostrador.",
    terminals: [
      {
        terminal: "Todas las terminales",
        where: "Los autobuses de alquiler paran en los carteles morados «Rental Car Shuttles», en el bordillo exterior del nivel inferior (llegadas), frente a la recogida de equipajes",
        frequency: null,
      },
    ],
    hours: [
      { brand: "Avis", hours: null, after: "El mostrador del Return Center siempre está atendido" },
      { brand: "Hertz", hours: H24 },
    ],
    taxNote: null,
    // Shown under its own label: it explains the facility charge, it is not a tax.
    feeNote:
      "Calculamos con los 9 $ al día del tarifario publicado por el aeropuerto. Un informe del aeropuerto de diciembre de 2025 prevé subirlo a 12 $ al día en 2026, y una oferta de una empresa ya muestra 12 $. No hemos podido confirmar desde cuándo se aplica.",
    driving:
      "FasTrak es el transpondedor de los carriles exprés de la 91 y otros carriles de peaje en Los Ángeles. Muchos coches de alquiler ya lo llevan y cargan el peaje directamente a su tarjeta. La 405 por el Sepulveda Pass y el nudo 101/110 en el centro se atascan casi todas las tardes laborables, así que deje margen. Century Blvd y Sepulveda Blvd, junto al aeropuerto, suelen estar colapsados en hora punta.",
    season: "La demanda y los precios son más altos en julio y agosto. Enero y febrero son los meses más tranquilos y baratos.",
    tip: "Llene el depósito antes de la devolución en una gasolinera alejada del aeropuerto. Alrededor del Rental Car Center la gasolina es notablemente más cara.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Europcar, Fox, Hertz, National, Payless, Sixt, Thrifty y Zipcar",
  },
  "new-york-jfk": {
    city: "Nueva York",
    name: "Aeropuerto Internacional John F. Kennedy",
    pickup: "Centro de alquiler en Federal Circle, con el AirTrain",
    center:
      "Todas las empresas están en el centro de alquiler de Federal Circle. Se llega con el AirTrain desde cualquier terminal; el trayecto entre las terminales y Federal Circle es gratuito. De la terminal al mostrador se tarda de 15 a 20 minutos.",
    terminals: [
      {
        terminal: "Todas las terminales (1, 4, 5, 7, 8)",
        where: "AirTrain desde cualquier terminal hasta Federal Circle; el trayecto entre terminales y Federal Circle no cuesta nada",
        frequency: "AirTrain cada 5 a 15 minutos",
      },
    ],
    hours: [{ brand: "Avis", hours: H24 }],
    taxNote: "más otras tasas del aeropuerto y el impuesto sobre ventas del estado y de la ciudad de Nueva York",
    driving:
      "Conducir por la propia ciudad de Nueva York es pesado y aparcar es caro. La mayoría de quienes alquilan en el JFK siguen hacia Long Island, el norte del estado o Nueva Inglaterra. Puentes y túneles de Nueva York no aceptan efectivo: se paga con E-ZPass o con el más caro Tolls by Mail. Quien entra en Manhattan por debajo de la calle 60 paga además la tasa de congestión de la MTA: 9 $ al día para un coche con E-ZPass en horario punta (laborables de 5 a 21 h, fines de semana de 9 a 21 h), 2,25 $ de noche. Los programas de E-ZPass de las empresas de alquiler cobran además su propia tarifa diaria.",
    season:
      "Lo más caro es el verano (junio a agosto) y los festivos como el 4 de julio y Labor Day. Lo más barato, enero y meses de temporada baja como septiembre.",
    tip: "En el JFK no hay Facility Charge, así que lo que más cuenta es la fecha: recoger entre semana puede salir más barato que empezar un jueves o en fin de semana.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless y Sixt",
  },
  orlando: {
    city: "Orlando",
    name: "Aeropuerto Internacional de Orlando",
    pickup: "Mostradores en el aeropuerto: terminales A y B en los niveles R1 y R2 de los aparcamientos, terminal C en los aparcamientos C1 y C2",
    center:
      "En el MCO no hay un centro de alquiler aparte; las empresas están en los aparcamientos de las terminales. En las terminales A y B (North Terminal Complex) los mostradores están dentro del aparcamiento de la terminal; en la terminal C el coche se recoge en el aparcamiento C1 o C2. En ningún caso necesita autobús.",
    terminals: [
      {
        terminal: "Terminal A / Terminal B",
        where: "Alamo, Enterprise y National en el nivel R1; Avis, Budget, Dollar, Hertz, Payless y Thrifty en el nivel R2; Sixt en el nivel P1. El nivel de devolución depende de la terminal, por ejemplo Avis, Budget y Payless: A en R1, B en R2; Dollar, Hertz y Thrifty: A en R2, B en R1",
        frequency: null,
      },
      {
        terminal: "Terminal C",
        where: "Recogida y devolución en el aparcamiento C1 (Alamo, Enterprise, National, Sixt) o C2 (Avis, Budget, Dollar, Hertz, Payless, Thrifty)",
        frequency: null,
      },
    ],
    hours: [{ brand: "Enterprise", hours: "todos los días de 7:00 a 23:59", after: "Devolución posible fuera de horario" }],
    taxNote: null,
    driving:
      "En Florida el peaje se cobra con SunPass o por matrícula; si se cobra por matrícula, la empresa de alquiler añade su propio cargo de gestión. Las autopistas del centro de Florida, la 417 (GreeneWay), la 528 (Beachline, el camino directo a Cocoa Beach y Port Canaveral) y la 429, son todas de peaje. El transpondedor no viene incluido automáticamente: pregunte en el mostrador. En verano, las tormentas casi diarias de la tarde frenan mucho el tráfico en la I-4.",
    season: "Lo más caro es diciembre y las vacaciones de primavera (Spring Break) en marzo y abril; lo más barato, septiembre y enero.",
    tip: "Compare las ofertas de todas las marcas del aeropuerto en lugar de reservar el primer resultado: el mismo coche para los mismos días no cuesta lo mismo en todas.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Hertz, National, Payless, Sixt y Thrifty",
  },
  "san-francisco": {
    city: "San Francisco",
    name: "Aeropuerto Internacional de San Francisco",
    pickup: null,
    center:
      "Con el AirTrain gratuito (línea roja) se llega al Rental Car Center, donde están todas las marcas bajo un mismo techo. El AirTrain funciona las 24 horas y el trayecto desde las terminales dura unos 5 minutos. Alamo, Avis, Budget, Dollar, Enterprise, National, Sixt y Thrifty tienen sus mostradores en la 4.ª planta; Hertz y Fox, en la planta baja.",
    terminals: [],
    hours: [{ brand: "Avis", hours: H24, after: "Devolución las 24 horas" }],
    taxNote: "más impuestos del estado de California y del municipio",
    driving:
      "Los puentes del área de la bahía son de peaje y casi todos sin efectivo. El Golden Gate cobra por matrícula; sin el paquete de peajes adecuado, con un coche de alquiler acaba pagando de más. Aparcar en la ciudad es escaso y caro, así que antes de reservar el hotel aclare dónde dormirá el coche.",
    season: "De junio a agosto, sobre todo julio, es lo más caro. En enero y febrero los precios son claramente más bajos.",
    tip: "Llene el depósito antes de la devolución en South San Francisco en lugar de en las gasolineras más caras junto a la devolución.",
    suppliers: "Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Sixt y Thrifty",
  },
  "las-vegas-harry-reid": {
    city: "Las Vegas",
    name: "Aeropuerto Internacional Harry Reid",
    pickup: null,
    center:
      "El Rental Car Center está a casi 5 km de las terminales; un autobús propio funciona las 24 horas. Hasta el mostrador pasan de 15 a 20 minutos. Es uno de los centros de alquiler más usados de Estados Unidos y los fines de semana las colas avanzan despacio.",
    terminals: [
      {
        terminal: "Terminal 1",
        where: "Desde la recogida de equipajes hacia Ground Transportation en el nivel 1; la parada del Rental Car Shuttle está frente a las puertas 10 y 11",
        frequency: null,
      },
      {
        terminal: "Terminal 3",
        where: "Desde la recogida de equipajes hacia Ground Transportation en el nivel Zero; paradas del Rental Car Shuttle en ambos extremos de la terminal",
        frequency: null,
      },
    ],
    hours: [
      {
        brand: "Avis",
        hours: H24,
        after: "Devolución las 24 horas; si no hay nadie, deje la llave en el coche, anote kilometraje y combustible y recoja el recibo arriba en el mostrador",
      },
      { brand: "Hertz", hours: H24 },
    ],
    taxNote: null,
    driving:
      "La mayoría de los trayectos van por la I-15 y la circunvalación 215; en el área de Las Vegas no hay autopistas de peaje. Para ir al Gran Cañón o al Parque Nacional Zion conviene un coche más grande y con buena autonomía: entre gasolineras hay tramos largos y calurosos.",
    season:
      "Se encarece con las grandes ferias como CES y SEMA, el fin de semana de Fórmula 1 y Nochevieja. Enero y la temporada media (febrero a mayo, septiembre a octubre) son claramente más baratos.",
    tip: "Una oficina fuera del aeropuerto, por ejemplo en un barrio residencial en lugar de en el Strip, se ahorra las tasas del aeropuerto.",
    suppliers: "ACE, Alamo, Avis, Budget, Dollar, Enterprise, Fox, Hertz, National, Sixt y Thrifty",
  },
};

// Destination names in Spanish where they differ from the English name.
export const PLACE_ES = {
  "Zion National Park": "Parque Nacional Zion",
  "Grand Canyon": "Gran Cañón",
  "Grand Canyon West": "Gran Cañón Oeste",
  "Hoover Dam": "Presa Hoover",
  "Death Valley": "Valle de la Muerte",
  "Walt Disney World": "Walt Disney World",
  Everglades: "Everglades",
  "Santa Barbara": "Santa Bárbara",
  "Napa Valley": "Valle de Napa",
  "Lake Tahoe": "Lago Tahoe",
};

export const MONTH_ES = {
  January: "enero", February: "febrero", March: "marzo", April: "abril", May: "mayo", June: "junio",
  July: "julio", August: "agosto", September: "septiembre", October: "octubre", November: "noviembre", December: "diciembre",
};
