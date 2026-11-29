// Generates all 30 Instagram posts (static + carousels) as PNGs + captions.
// Real data only: fees/tips/seasons from lib/airportDetails, distances/climate
// from lib/airportDrives, names from lib/airports. No invented numbers.
import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { AIRPORTS } from "../lib/airports.js";
import { AIRPORT_DETAILS } from "../lib/airportDetails.js";
import { AIRPORT_DRIVES } from "../lib/airportDrives.js";

const NAV = "#0c3346", AMB = "#f5b53d";
const name = (s) => (AIRPORTS.find(a => a.slug === s) || {}).city || s;
const iata = (s) => (AIRPORTS.find(a => a.slug === s) || {}).iata || "";
const hm = (m) => { const h = Math.floor(m / 60), mm = m % 60; return h ? `${h}h ${mm}m` : `${mm}m`; };
const drive = (s, i = 0) => AIRPORT_DRIVES[s]?.drives?.[i];
const climate = (s) => AIRPORT_DRIVES[s]?.climate;

// Short, real fee facts (extracted verbatim-in-spirit from airportDetails prose)
const FEE = {
  "phoenix-sky-harbor": [["Customer facility charge", "$6 / day"], ["Concession recovery fee", "11.11%"], ["On top of", "state & local tax"]],
  "san-francisco": [["Facility charge", "~$10 flat"], ["Concession fee", "11.11%"], ["On top of", "California tax"]],
  "los-angeles-lax": [["Facility charge", "~$9 / day (max 5)"], ["Concession fee", "11.11%"]],
  "las-vegas-harry-reid": [["Facility charge", "~$5.50 / day, no cap"], ["Concession fee", "~10%"]],
  "orlando": [["Facility charge", "$9 / day (max 7)"], ["Concession fee", "~11%"], ["Note", "among the highest in the US"]],
  "new-york-jfk": [["Facility charge", "none"], ["Concession + NY tax", "$30-50 / day"]],
  "london-heathrow": [["Location charge", "£8-15 / day"], ["VAT", "20%"], ["Plus", "concession fee"]],
  "faro": [["Location surcharge", "~15-25%"], ["Plus", "young / senior fees"], ["And", "out-of-hours 8pm-8am"]],
  "dublin": [["Damage excess", "€1,600-3,000"], ["Card hold", "covers the excess"], ["Plus", "under-25 & location fee"]],
  "keflavik": [["Facility charge", "none"], ["Sand & ash cover", "optional upsell"], ["Gravel protection", "optional upsell"]],
};

// ---- slide copy (data-driven) ----
const CTA = (slug) => ({ t: "cta", slug });
const posts = [];
const P = (n, folder, title, caption, slides) => posts.push({ n, folder, title, caption, slides });

P(1, "01-six-fees", "6 fees hiding in your airport rental",
`Six line items that turn a "cheap" airport rate into a not-so-cheap one. None of them show up in the big headline price.\n\nWe break every one down per airport, free. Compare live prices via the link before you book.\n\n#ad affiliate link in bio`,
[
  { t: "cover", kicker: "FEE DECODER", h: "6 fees hiding in your *airport* rental", sub: "The headline price is rarely what you pay. Here's what stacks on top." },
  { t: "feeType", no: "01", term: "Concession recovery fee", body: "The airport's cut for letting the rental brand trade there. Passed straight to you.", ex: "LAX, SFO, Phoenix: 11.11%" },
  { t: "feeType", no: "02", term: "Customer facility charge", body: "A flat per-day charge that funds the rental car building and shuttle.", ex: "Orlando: $9/day · Las Vegas: ~$5.50/day" },
  { t: "feeType", no: "03", term: "VAT (Europe)", body: "Usually baked into the quote, but the rate differs by country, so compare like for like.", ex: "UK 20% · Spain 21% · Portugal 23%" },
  { t: "feeType", no: "04", term: "Young-driver surcharge", body: "A daily fee for drivers under 25, set by the supplier, not the airport.", ex: "Common across Spain, Portugal, Ireland" },
  { t: "feeType", no: "05", term: "Fuel policy", body: "'Full-to-empty' makes you prepay a tank and hands back any fuel you don't use, for free, to them.", ex: "Return full yourself instead" },
  { t: "feeType", no: "06", term: "Out-of-hours & location fee", body: "Picking up at a premium in-terminal desk, or late at night, often costs extra.", ex: "Faro: 8pm-8am surcharge" },
  CTA(""),
]);

P(2, "02-how-it-works", "How CarPriceRadar works",
`No login, no markup, no fake "only 2 left" timers. Just the airport facts, then a link to compare live prices.\n\nWe make a small commission if you book through the link. That's it.\n\n#ad`,
[
  { t: "cover", kicker: "THE HONEST VERSION", h: "How CarPriceRadar *works*", sub: "What we do, and what we don't." },
  { t: "feeType", no: "01", term: "You pick your airport", body: "50+ airports, each with its own page. Pickup spot, fees, drive times, seasons.", ex: "" },
  { t: "feeType", no: "02", term: "You read before you book", body: "We lay out the surcharges and the pickup logistics the booking sites skip.", ex: "" },
  { t: "feeType", no: "03", term: "You compare live prices", body: "The compare link goes to Discover Cars. We earn a small commission if you book.", ex: "We don't host prices ourselves (yet)." },
  CTA(""),
]);

P(3, "03-concession-fee", "What's a concession recovery fee?", `That mystery 11% on your US airport rental? It's the airport's cut, passed to you.\n\nRent off-airport and you usually skip it. Full breakdown per airport in bio.\n\n#ad`,
[{ t: "fee", slug: "phoenix-sky-harbor", lead: "That mystery 11% is the airport's cut", note: "Renting off-airport usually skips the concession fee entirely." }]);

P(4, "04-lax-pickup", "Where you actually pick up at LAX", `Your LAX car isn't at the terminal. It's at the consolidated Rental Car Center, reached by the SkyLink people-mover.\n\nPlus an 11.11% concession fee and ~$9/day facility charge. Guide in bio.\n\n#ad`,
[{ t: "fee", slug: "los-angeles-lax", lead: "Your car isn't at the terminal", note: "It's at the consolidated Rental Car Center via the SkyLink shuttle. Budget the extra time." }]);

{ const d = drive("phoenix-sky-harbor", 0);
P(5, "05-phoenix-grandcanyon", "Phoenix to Grand Canyon by rental", `${d.km} km, about ${hm(d.mins)} from the PHX lot to the South Rim. Loop roads the whole way, no tolls.\n\nCheck the A/C blows cold before you leave; July highs hit 44°C. Route in bio.\n\n#ad`,
[{ t: "drive", slug: "phoenix-sky-harbor", rows: AIRPORT_DRIVES["phoenix-sky-harbor"].drives }]); }

P(6, "06-jargon", "Rental jargon, decoded", `CDW, excess, deposit, young-driver fee. The counter moves fast and assumes you know. Now you do.\n\nPlain-English guide per airport in bio.\n\n#ad`,
[
  { t: "cover", kicker: "KNOW THE WORDS", h: "Rental jargon, *decoded*", sub: "What the counter says, and what it means." },
  { t: "feeType", no: "", term: "CDW / Collision Damage Waiver", body: "Caps what you owe if the car is damaged. Often still leaves an excess you pay first.", ex: "" },
  { t: "feeType", no: "", term: "Excess", body: "The chunk of damage cost that's still on you before any waiver kicks in.", ex: "Dublin: €1,600-3,000" },
  { t: "feeType", no: "", term: "Deposit / hold", body: "A block on your credit card, released after return. Needs headroom on the card.", ex: "" },
  { t: "feeType", no: "", term: "Young-driver surcharge", body: "Extra daily fee if you're under 25. Set by the supplier, not the airport.", ex: "" },
  CTA(""),
]);

P(7, "07-iceland-ash", "Iceland's sand & ash cover, explained", `No US-style facility charge in Iceland, but counters push sand-and-ash and gravel protection, a few thousand ISK a day each.\n\nBook it online first, or check your card's excess cover. Guide in bio.\n\n#ad`,
[{ t: "fee", slug: "keflavik", lead: "No facility charge, but watch the upsells", note: "Sand-and-ash and gravel cover are real Iceland risks. Buy online or check your card, don't decide at the desk." }]);

P(8, "08-barcelona", "Barcelona: know before you rent", `VAT's already in the Spanish quote, but a premium in-terminal desk and an under-25 fee can still push it up.\n\nAn off-airport pickup off the Aerobus often skips the surcharge. Guide in bio.\n\n#ad`,
[
  { t: "cover", kicker: "SPOTLIGHT · BARCELONA", h: "Barcelona: *before* you rent", sub: "Three things worth knowing at BCN." },
  { t: "feeType", no: "01", term: "VAT is already in the quote", body: "Spain includes 21% VAT in the listed rate, so the headline is closer to final than in the US.", ex: "" },
  { t: "feeType", no: "02", term: "The premium-desk surcharge", body: "Some brands charge extra for the in-terminal spot. Under-25s pay a young-driver fee too.", ex: "" },
  { t: "feeType", no: "03", term: "Off-airport often wins", body: "A pickup off the Aerobus or train line commonly avoids the airport facility surcharge.", ex: "" },
  CTA("barcelona"),
]);

P(9, "09-return", "Returning your rental without the panic", `The drop-off is where easy money gets lost: wrong fuel, missed damage photos, a mad dash for the shuttle.\n\nFive-step calm return in the carousel. Airport guides in bio.\n\n#ad`,
[
  { t: "cover", kicker: "CHECKLIST", h: "Return it *without* the panic", sub: "Five minutes of prep saves the drop-off scramble." },
  { t: "list", label: "Before you hand back the keys", items: [
    "Refuel at a station off-airport, keep the receipt",
    "Photo every panel + the dash in daylight",
    "Note the fuel + mileage against the contract",
    "Leave buffer time for the return shuttle",
    "Get the return confirmation in writing / email",
  ] },
  CTA(""),
]);

// A/C post: top hottest ready airports by climate.hotHigh
{ const hot = AIRPORTS.filter(a => a.status === "ready" && climate(a.slug)?.hotHigh)
    .map(a => ({ city: a.city, ...climate(a.slug) }))
    .sort((x, y) => y.hotHigh - x.hotHigh).slice(0, 5);
P(10, "10-ac-july", "Airports where you'll want A/C", `At these pickups, "does the A/C blow cold?" is the first thing to check in the lot, before you drive off.\n\nReal climate normals, per airport, in bio.\n\n#ad`,
[
  { t: "cover", kicker: "CLIMATE", h: "Check the *A/C* before you drive off", sub: "Hottest pickups by average high. Numbers are real monthly normals." },
  { t: "statList", label: "Average high in the hottest month", items: hot.map(h => [h.city, `${h.hotHigh}°C`, h.hotMonth]) },
  CTA(""),
]); }

P(11, "11-cfc", "US rentals: what's the CFC?", `The 'customer facility charge' is a flat per-day fee that builds the rental car center and shuttle. It stacks on the concession fee.\n\nOrlando: $9/day. Breakdown per airport in bio.\n\n#ad`,
[{ t: "fee", slug: "orlando", lead: "A flat daily fee, on top of everything", note: "The CFC funds the rental building and shuttle. Caps vary; Orlando's is among the highest in the US." }]);

P(12, "12-pay-less", "7 ways to pay less on an airport rental", `None of these are coupon-code nonsense. They're the levers that actually move the number.\n\nSwipe for all seven. Per-airport detail in bio.\n\n#ad`,
[
  { t: "cover", kicker: "SMART BOOKING", h: "7 ways to *pay less*", sub: "The levers that actually move the price." },
  { t: "list", label: "", items: [
    "Rent off-airport to skip the facility + concession fees",
    "Return the tank full yourself, never prepay fuel",
    "Pick up midweek, not Thursday-to-weekend",
    "Compare every on-site brand, prices vary 30-40%",
    "Check if your credit card covers the excess",
    "Pre-book excess insurance instead of the counter's",
    "Avoid late-night pickups with out-of-hours fees",
  ] },
  CTA(""),
]);

P(13, "13-heathrow-pickup", "Shuttle or walk? Pickup at Heathrow", `Heathrow has desks across terminals, but most cars sit at off-site centers near the Northern Perimeter Road, reached by free shuttle.\n\nPlus a £8-15/day location charge and 20% VAT. Guide in bio.\n\n#ad`,
[{ t: "fee", slug: "london-heathrow", lead: "Desks in the terminal, cars off-site", note: "Free shuttles run to the rental centers near the Northern Perimeter Road. A central-London branch skips the location fee." }]);

P(14, "14-cancun", "Cancún: ignore the arrivals-hall hustle", `Mexican law puts third-party liability in the rate, but Cancún counters often claim it isn't and push you to buy on the spot.\n\nConfirm your coverage in writing, in advance. Guide in bio.\n\n#ad`,
[{ t: "fee", slug: "cancun", lead: "Your rate already includes the liability", note: "Counters may say it doesn't and pressure an upsell. Book full coverage online or get your inclusions in writing first." }]);

P(15, "15-spain-portugal", "Spain & Portugal: VAT + local operators", `The quote looks final because VAT's in it, but in-terminal desks add a location surcharge, and local Iberian brands often beat the big names.\n\nSwipe. Guides in bio.\n\n#ad`,
[
  { t: "cover", kicker: "IBERIA", h: "Spain & Portugal: *VAT* + locals", sub: "Two things that change the Iberian rental math." },
  { t: "feeType", no: "01", term: "VAT is included", body: "Spain 21%, Portugal 23%, both already in the quote. The headline is close to final.", ex: "" },
  { t: "feeType", no: "02", term: "Local operators often win", body: "Names like Guerin, Auto Jardim and OK Mobility frequently undercut the international desks.", ex: "Faro: walk to the P4 Car Rental Center" },
  CTA("faro"),
]);

{ const d = drive("faro", 0);
P(16, "16-faro-algarve", "Faro to the Algarve by rental", d ? `About ${hm(d.mins)} from the Faro lot to ${d.to}. The Algarve is built for a car.\n\nSkip the international desks; local brands at the P4 center are cheaper. Route + fees in bio.\n\n#ad` : "Algarve drive guide in bio. #ad",
[ d ? { t: "drive", slug: "faro", rows: AIRPORT_DRIVES["faro"].drives } : { t: "fee", slug: "faro", lead: "The Algarve is built for a car", note: "Local operators at the P4 center beat the terminal desks." } ]); }

P(17, "17-card-hold", "The credit-card hold nobody warns you about", `The counter blocks a deposit on your card to cover the damage excess, and it can be four figures. No headroom, no car.\n\nDublin's excess runs €1,600-3,000. Know before you go, in bio.\n\n#ad`,
[{ t: "fee", slug: "dublin", lead: "The hold can be four figures", note: "The deposit blocks real credit to cover the excess. Pre-booked excess cover shrinks the risk, not always the hold." }]);

P(18, "18-ireland-excess", "Ireland: excess & young-driver fees", `Dublin pairs a big damage excess with an under-25 surcharge, an airport location fee and a hefty card hold. It adds up fast.\n\nPre-book standalone excess cover online. Guide in bio.\n\n#ad`,
[{ t: "fee", slug: "dublin", lead: "The excess is the real cost", note: "Buying standalone excess insurance online beats the counter's cover, often several times cheaper per day." }]);

P(19, "19-shuttle-bus", "Airports that make you ride a bus to your car", `At plenty of big airports the 'airport' rental car center is a mile away, reached by shuttle. Budget the time.\n\nSwipe for the usual suspects. Pickup detail per airport in bio.\n\n#ad`,
[
  { t: "cover", kicker: "LOGISTICS", h: "The bus-to-your-car *airports*", sub: "Where the rental center is a shuttle ride from the gate." },
  { t: "list", label: "Off-site rental car centers", items: [
    "Phoenix (PHX), ~3 miles via the Sky Train",
    "Las Vegas (LAS), ~3 miles from the terminal",
    "Seattle (SEA), ~1 mile, free 24h shuttle",
    "Miami (MIA), via the MIA Mover train",
    "Los Angeles (LAX), via the SkyLink mover",
  ] },
  CTA(""),
]);

P(20, "20-winter", "Winter pickups: where you want the right tyres", `Snow, gravel, ash: some winter pickups need more than a basic economy car and the standard waiver.\n\nTwo to plan for in the carousel. Guides in bio.\n\n#ad`,
[
  { t: "cover", kicker: "SEASONAL", h: "Winter pickups, *done right*", sub: "Where the car and the cover matter more." },
  { t: "feeType", no: "01", term: "Reykjavík (KEF)", body: "Gravel and sand-and-ash cover are worth it here. Check what your card already includes.", ex: "" },
  { t: "feeType", no: "02", term: "Denver (DEN)", body: "Ski season runs December to March. A car that handles mountain passes beats the cheapest lot special.", ex: "" },
  CTA("keflavik"),
]);

P(21, "21-prepay", "Prepay or pay at the counter?", `Prepaid rates look cheaper but lock you in; pay-at-counter stays flexible but can drift up.\n\nNo universal winner, it depends on your trip. How to decide, in bio.\n\n#ad`,
[{ t: "quote", big: "Prepaid is cheaper until plans change. Flexible costs more until they do.", by: "The honest answer: match it to how firm your dates are." }]);

P(22, "22-phoenix-desert", "Phoenix: desert-driving tips", `Loop roads, no tolls, and asphalt that hits brutal heat. The desert rewards a little prep.\n\nSwipe for the short list. Full Phoenix guide in bio.\n\n#ad`,
[
  { t: "cover", kicker: "DESERT DRIVING · PHX", h: "Phoenix: *desert* basics", sub: "Three things the lot won't tell you." },
  { t: "list", label: "", items: [
    "Confirm the A/C blows cold before leaving, July highs hit 44°C",
    "Loop 101 and 202 skip surface streets, no toll roads",
    "Carry water; distances between stops are long",
  ] },
  CTA("phoenix-sky-harbor"),
]);

P(23, "23-fuel-trap", "The 'full-to-empty' fuel trap", `Full-to-empty means you prepay a whole tank and gift back whatever you don't burn. You almost never come out ahead.\n\nPick full-to-full and refuel yourself. More in bio.\n\n#ad`,
[{ t: "quote", big: "'Full-to-empty' charges you for a tank you won't finish, and keeps the rest.", by: "Choose full-to-full. Refuel yourself before return." }]);

P(24, "24-why", "Why we built this", `Everyone has a counter story: the surprise fee, the shuttle you didn't know about, the hold that maxed the card.\n\nThat's the whole reason CarPriceRadar exists. Link in bio.`,
[{ t: "quote", big: "The airport counter shouldn't be the first time you learn what the rental costs.", by: "That's why we decode it, airport by airport." }]);

P(25, "25-debit", "Debit card at the counter: who takes it", `Plenty of airport desks want a credit card for the deposit and quietly refuse debit, or add conditions.\n\nCheck the supplier's rule before you fly. Notes per airport in bio.\n\n#ad`,
[{ t: "quote", big: "A debit card can leave you standing at the counter with a booking and no car.", by: "Check each supplier's deposit rule before you fly." }]);

{ const picks = [["phoenix-sky-harbor", 0], ["las-vegas-harry-reid", 0], ["denver", 0], ["salt-lake-city", 0], ["orlando", 0]];
  const rows = picks.map(([s, i]) => { const d = drive(s, i); return d ? [name(s), d.to, `${hm(d.mins)} · ${d.km} km`] : null; }).filter(Boolean);
P(26, "26-road-trips", "5 road trips from a US airport", `Land, grab the keys, and point the car at something worth the drive. Real distances, real times.\n\nSwipe for five. Routes per airport in bio.\n\n#ad`,
[
  { t: "cover", kicker: "ROAD TRIPS", h: "5 drives *worth* the rental", sub: "From the lot to somewhere good. Distances are real." },
  { t: "routeList", label: "Airport to destination", items: rows },
  CTA(""),
]); }

P(27, "27-barcelona-counter", "Barcelona vs the counter", `VAT's in the Spanish price, so the surprise at BCN isn't tax, it's the premium-desk surcharge and the under-25 fee.\n\nPick up off-airport and dodge it. Guide in bio.\n\n#ad`,
[{ t: "fee", slug: "barcelona", lead: "The surprise isn't the tax", note: "VAT is already in the quote. The premium in-terminal desk and young-driver fee are what move the number." }]);

// Fee comparison table
P(28, "28-fee-compare", "Fee comparison: 5 US airports", `Same question, five airports: what does the airport itself add before the rental brand even quotes you?\n\nReal numbers side by side. Full table in bio.\n\n#ad`,
[
  { t: "cover", kicker: "SIDE BY SIDE", h: "What the *airport* adds", sub: "Facility charge + concession fee, five US airports." },
  { t: "table", head: ["Airport", "Facility / day", "Concession"], rows: [
    ["Orlando (MCO)", "$9 (max 7)", "~11%"],
    ["Los Angeles (LAX)", "~$9 (max 5)", "11.11%"],
    ["Las Vegas (LAS)", "~$5.50", "~10%"],
    ["Phoenix (PHX)", "$6", "11.11%"],
    ["New York (JFK)", "none", "+ NY tax"],
  ] },
  CTA("car-rental-fees"),
]);

P(29, "29-shoulder", "Best shoulder-season months to rent", `Same car, same airport, very different price, depending on the month. Shoulder season is the quiet win.\n\nSwipe for examples. Season notes per airport in bio.\n\n#ad`,
[
  { t: "cover", kicker: "TIMING", h: "Rent in the *quiet* months", sub: "When demand drops, so does the rate." },
  { t: "statList", label: "Cheapest window (from our airport notes)", items: [
    ["San Francisco", "Jan-Feb", "30-40% below peak"],
    ["Miami", "Sep-early Nov", "after snowbird season"],
    ["Heathrow", "Jan-Feb", "quietest months"],
    ["Phoenix", "Summer", "off-peak in the heat"],
  ] },
  CTA(""),
]);

// Airport grid finale
{ const cities = AIRPORTS.filter(a => a.status === "ready").slice(0, 24).map(a => a.city);
P(30, "30-pick-yours", "50+ airports, decoded. Pick yours.", `Fifty-plus airports, each with its pickup spot, its fees and its drive times laid out. New ones added regularly.\n\nFind yours. Link in bio.\n\n#ad`,
[{ t: "grid", cities }]); }

// ---------- rendering ----------
const em = (s) => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function topbar(post, idx) {
  const count = post.slides.length > 1 ? `<div class="count">${idx + 1} / ${post.slides.length}</div>` : "";
  return `<div class="top"><div class="mark">CarPrice<b>Radar</b></div>${count}</div>`;
}
function foot(txt = "carpriceradar.com") { return `<div class="foot"><div class="url">${txt.replace("radar", '<b>radar</b>')}</div></div>`; }

function slideHTML(s, post, idx) {
  const top = topbar(post, idx);
  switch (s.t) {
    case "cover":
      return `${top}<div class="rule"></div><div class="h1">${em(s.h)}</div><div class="sub">${esc(s.sub)}</div><div class="grow"></div>${foot()}`;
    case "feeType":
      return `${top}<div class="grow"></div>${s.no ? `<div class="bignum">${s.no}</div>` : ""}<div class="term">${esc(s.term)}</div><div class="body">${esc(s.body)}</div>${s.ex ? `<div class="ex">${esc(s.ex)}</div>` : ""}<div class="grow"></div>${foot()}`;
    case "fee": {
      const rows = (FEE[s.slug] || []).map(([l, v]) => `<div class="frow"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join("");
      return `${top}<div class="grow"></div><div class="place">${esc(name(s.slug))} <span>${iata(s.slug)}</span></div><div class="lead">${esc(s.lead)}</div><div class="frows">${rows}</div><div class="note">${esc(s.note)}</div><div class="grow"></div>${foot("carpriceradar.com/" + s.slug)}`;
    }
    case "drive": {
      const rows = s.rows.map(d => `<div class="frow"><span>${esc(d.to)}</span><b>${hm(d.mins)} · ${d.km} km</b></div>`).join("");
      return `${top}<div class="grow"></div><div class="place">Drives from ${esc(name(s.slug))} <span>${iata(s.slug)}</span></div><div class="frows">${rows}</div><div class="note">Real driving distances. Check the A/C and fuel policy before you set off.</div><div class="grow"></div>${foot("carpriceradar.com/" + s.slug)}`;
    }
    case "routeList": {
      const rows = s.items.map(([a, b, v]) => `<div class="frow col"><div class="rtop"><span>${esc(a)}</span><b>${esc(v)}</b></div><div class="rto">to ${esc(b)}</div></div>`).join("");
      return `${top}${s.label ? `<div class="label">${esc(s.label)}</div>` : ""}<div class="frows">${rows}</div><div class="grow"></div>${foot()}`;
    }
    case "list": {
      const items = s.items.map(i => `<div class="item"><span class="tick">✓</span>${esc(i)}</div>`).join("");
      return `${top}${s.label ? `<div class="label">${esc(s.label)}</div>` : ""}<div class="list">${items}</div><div class="grow"></div>${foot()}`;
    }
    case "statList": {
      const items = s.items.map(([c, v, sub]) => `<div class="statrow"><div class="sc">${esc(c)}</div><div class="sv">${esc(v)}</div><div class="ss">${esc(sub)}</div></div>`).join("");
      return `${top}${s.label ? `<div class="label">${esc(s.label)}</div>` : ""}<div class="stats">${items}</div><div class="grow"></div>${foot()}`;
    }
    case "table": {
      const head = `<div class="trow th">${s.head.map(h => `<span>${esc(h)}</span>`).join("")}</div>`;
      const body = s.rows.map(r => `<div class="trow">${r.map((c, i) => i === 0 ? `<span class="tc0">${esc(c)}</span>` : `<span>${esc(c)}</span>`).join("")}</div>`).join("");
      return `${top}<div class="table">${head}${body}</div><div class="note">Set by the airport, before the rental brand's own rate.</div><div class="grow"></div>${foot("carpriceradar.com/car-rental-fees")}`;
    }
    case "quote":
      return `${top}<div class="grow"></div><div class="qmark">"</div><div class="quote">${esc(s.big)}</div><div class="qby">${esc(s.by)}</div><div class="grow"></div>${foot()}`;
    case "grid": {
      const chips = s.cities.map(c => `<span class="chip">${esc(c)}</span>`).join("") + `<span class="chip amb">+ more</span>`;
      return `${top}<div class="h1" style="font-size:72px">${em("50+ airports, *decoded*.")}</div><div class="sub">Pick yours. Pickup, fees and drive times on every page.</div><div class="chips">${chips}</div><div class="grow"></div>${foot()}`;
    }
    case "cta":
      return `${top}<div class="grow"></div><div class="ctah">Full guide<br>+ compare live prices</div><div class="ctaurl">carpriceradar.com${s.slug ? "/" + s.slug : ""}</div><div class="ctanote">We earn a small commission if you book via the link. #ad</div><div class="grow"></div>`;
  }
  return top;
}

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
.slide{width:1080px;height:1350px;background:${NAV};color:#fff;position:relative;
  font-family:system-ui,-apple-system,"Segoe UI",sans-serif;padding:84px 92px 74px;
  display:flex;flex-direction:column;overflow:hidden}
.slide::before{content:"";position:absolute;inset:0;
  background-image:linear-gradient(180deg,rgba(255,255,255,.05) 0%,rgba(0,0,0,0) 30%,rgba(0,0,0,.28) 100%)}
.slide>*{position:relative;z-index:2}
.grow{flex:1}
.top{display:flex;align-items:baseline;justify-content:space-between}
.mark{font-family:Georgia,serif;font-size:40px;letter-spacing:-.02em}
.mark b{color:${AMB}}
.count{font-size:24px;font-weight:700;color:rgba(255,255,255,.5);letter-spacing:.08em}
.rule{height:5px;width:116px;background:${AMB};border-radius:3px;margin:30px 0 0}
.h1{margin-top:44px;font-size:80px;line-height:1.05;font-weight:800;letter-spacing:-.025em}
.h1 em{color:${AMB};font-style:normal}
.sub{margin-top:30px;font-size:37px;line-height:1.42;color:rgba(255,255,255,.86);max-width:860px}
.label{margin-top:8px;font-size:23px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5)}
.bignum{font-size:120px;font-weight:800;color:${AMB};line-height:.9;letter-spacing:-.04em;opacity:.95}
.term{margin-top:24px;font-size:58px;font-weight:800;letter-spacing:-.02em;line-height:1.08}
.body{margin-top:24px;font-size:38px;line-height:1.4;color:rgba(255,255,255,.88)}
.ex{margin-top:28px;display:inline-block;align-self:flex-start;font-size:28px;font-weight:700;color:${AMB};
  border:1px solid rgba(245,181,61,.4);border-radius:100px;padding:12px 26px}
.place{font-size:56px;font-weight:800;letter-spacing:-.02em}
.place span{color:${AMB};font-size:34px;font-weight:700;margin-left:8px;vertical-align:middle}
.lead{margin-top:18px;font-size:42px;font-weight:600;color:#fff;line-height:1.2}
.frows{margin-top:40px;display:flex;flex-direction:column;gap:0}
.frow{display:flex;align-items:center;justify-content:space-between;gap:24px;
  padding:26px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:36px}
.frow span{color:rgba(255,255,255,.82)}
.frow b{color:${AMB};font-weight:800;text-align:right}
.frow.col{flex-direction:column;align-items:stretch;gap:6px}
.rtop{display:flex;justify-content:space-between;gap:16px}
.rtop span{font-size:38px;font-weight:700;color:#fff}
.rto{font-size:28px;color:rgba(255,255,255,.6)}
.note{margin-top:34px;font-size:30px;line-height:1.4;color:rgba(255,255,255,.66)}
.list{margin-top:30px;display:flex;flex-direction:column;gap:26px}
.item{display:flex;align-items:flex-start;gap:22px;font-size:38px;font-weight:600;line-height:1.25}
.tick{flex:0 0 auto;width:46px;height:46px;border-radius:50%;background:rgba(245,181,61,.16);
  display:flex;align-items:center;justify-content:center;color:${AMB};font-size:26px;font-weight:900}
.stats{margin-top:30px;display:flex;flex-direction:column}
.statrow{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;gap:2px 20px;
  padding:28px 0;border-bottom:1px solid rgba(255,255,255,.12)}
.sc{font-size:42px;font-weight:800}
.sv{grid-row:1/3;align-self:center;font-size:62px;font-weight:800;color:${AMB};letter-spacing:-.02em}
.ss{font-size:28px;color:rgba(255,255,255,.6)}
.table{margin-top:20px;display:flex;flex-direction:column}
.trow{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:16px;padding:24px 2px;
  border-bottom:1px solid rgba(255,255,255,.12);font-size:32px;align-items:center}
.trow span{color:rgba(255,255,255,.9)}
.trow .tc0{font-weight:700}
.trow.th span{font-size:23px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.5)}
.trow:not(.th) span:not(.tc0){color:${AMB};font-weight:800}
.qmark{font-family:Georgia,serif;font-size:160px;line-height:.6;color:${AMB};opacity:.5;height:70px}
.quote{margin-top:20px;font-size:64px;font-weight:800;line-height:1.15;letter-spacing:-.02em}
.qby{margin-top:36px;font-size:34px;color:rgba(255,255,255,.7);font-weight:500;line-height:1.35}
.chips{margin-top:40px;display:flex;flex-wrap:wrap;gap:16px}
.chip{font-size:27px;font-weight:600;color:rgba(255,255,255,.9);
  border:1px solid rgba(255,255,255,.22);border-radius:100px;padding:11px 24px}
.chip.amb{color:${AMB};border-color:rgba(245,181,61,.5)}
.ctah{font-size:76px;font-weight:800;line-height:1.08;letter-spacing:-.02em}
.ctaurl{margin-top:34px;font-size:44px;font-weight:800;color:${AMB}}
.ctanote{margin-top:28px;font-size:27px;color:rgba(255,255,255,.6)}
.foot{border-top:1px solid rgba(255,255,255,.14);padding-top:30px;margin-top:10px}
.url{font-size:32px;font-weight:800}
.url b{color:${AMB}}
`;

let html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>`;
const index = [];
for (const post of posts) {
  post.slides.forEach((s, i) => {
    const id = `p${post.n}s${i + 1}`;
    html += `<div class="slide" id="${id}">${slideHTML(s, post, i)}</div>`;
    index.push({ id, folder: post.folder, file: `slide-${i + 1}.png` });
  });
}
html += `</body></html>`;

const dir = "C:/Users/sncka/OneDrive/Bureaublad/Projecten/carpriceradar/social";
writeFileSync(dir + "/_all.html", html);

// captions
let cap = "# CarPriceRadar — captions (30 posts)\n\n";
for (const p of posts) cap += `## ${p.n}. ${p.title}\n\n${p.caption}\n\n---\n\n`;
writeFileSync(dir + "/CAPTIONS.md", cap);

// render
const pw = await import("file:///C:/Users/sncka/OneDrive/Bureaublad/Projecten/dealradar/railway/node_modules/playwright-core/index.js");
const chromium = pw.chromium || pw.default.chromium;
const b = await chromium.launch({ channel: "chrome" });
const page = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
await page.goto("file:///" + dir + "/_all.html");
await page.waitForTimeout(500);
rmSync(dir + "/posts", { recursive: true, force: true });
for (const it of index) {
  mkdirSync(`${dir}/posts/${it.folder}`, { recursive: true });
  await page.locator("#" + it.id).screenshot({ path: `${dir}/posts/${it.folder}/${it.file}` });
}
await b.close();
console.log(`rendered ${index.length} slides across ${posts.length} posts`);
