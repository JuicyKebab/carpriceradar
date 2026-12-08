// MCP-server (Streamable HTTP, stateless JSON-RPC 2.0 over POST). Hand-rolled:
// no MCP-sdk -> no edge/OpenNext-compat trouble (ported from Dealoco, same stack).
// Pure reuse of the airport lib loaders; no live fetch, so fully Node-compatible.
// Tools: get_airport, list_airports.
import { READY_AIRPORTS, formatDistance } from "@/lib/airports";
import { AIRPORT_DETAILS } from "@/lib/airportDetails";
import { AIRPORT_DRIVES } from "@/lib/airportDrives";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";
const SITEURL = SITE.domain || "https://carpriceradar.com";
const PROTO = "2025-06-18";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Mcp-Session-Id, Mcp-Protocol-Version",
};

const TOOLS = [
  {
    name: "get_airport",
    description:
      "Rental logistics for one airport: the surcharges that inflate on-airport rates (concession recovery fee, customer facility charge), peak season, seasonal climate, rental-center location and shuttle time, suppliers on site, a money-saving tip, and driving distance/time to popular destinations. Accepts an IATA code (e.g. LAX) or the CarPriceRadar slug. Includes the link to the airport page.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "IATA code (e.g. LAX, LHR, FAO) or airport slug (see list_airports)" },
      },
      required: ["code"],
    },
  },
  {
    name: "list_airports",
    description: "List every airport CarPriceRadar covers, with IATA code, city, country and the airport-page link.",
    inputSchema: { type: "object", properties: {} },
  },
];

function driveTime(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function findAirport(code) {
  const q = String(code || "").trim().toLowerCase();
  if (!q) return null;
  return READY_AIRPORTS.find((a) => a.iata.toLowerCase() === q || a.slug === q) || null;
}

function describe(a) {
  const d = AIRPORT_DETAILS[a.slug] || {};
  const dr = AIRPORT_DRIVES[a.slug] || {};
  const climate = dr.climate || null;
  const drives = (dr.drives || []).map((x) => ({
    to: x.to,
    distance: formatDistance(x.km, a),
    driveTime: driveTime(x.mins),
    km: x.km,
    mins: x.mins,
  }));
  return {
    iata: a.iata,
    slug: a.slug,
    name: a.name,
    city: a.city,
    region: a.region,
    country: a.country,
    currency: a.currency,
    terminals: a.terminals,
    rentalCenter: a.rentalCenter,
    onAirportSurcharges: d.airportFee || undefined,
    peakSeason: d.peakSeason || undefined,
    suppliers: d.suppliers || undefined,
    moneyTip: d.moneyTip || undefined,
    driving: a.localDriving,
    climate: climate
      ? {
          hottest: { month: climate.hotMonth, highC: climate.hotHigh },
          coldest: { month: climate.coldMonth, highC: climate.coldHigh },
        }
      : undefined,
    drives: drives.length ? drives : undefined,
    popularRoutes: a.popularRoutes,
    url: `${SITEURL}/car-rental/${a.slug}`,
    feesPage: `${SITEURL}/car-rental-fees`,
    note: "On-airport surcharges and peak-season notes are the airport's published figures at time of research and change over time; confirm at checkout.",
  };
}

async function callTool(name, args = {}) {
  if (name === "list_airports") {
    return {
      count: READY_AIRPORTS.length,
      airports: READY_AIRPORTS.map((a) => ({
        iata: a.iata,
        slug: a.slug,
        city: a.city,
        country: a.country,
        url: `${SITEURL}/car-rental/${a.slug}`,
      })),
    };
  }

  if (name === "get_airport") {
    const a = findAirport(args.code);
    if (!a) throw new Error(`Airport not found: "${args.code}". Use an IATA code (e.g. LAX) or a slug from list_airports.`);
    return describe(a);
  }

  throw new Error(`Unknown tool: ${name}`);
}

const ok = (id, result) => Response.json({ jsonrpc: "2.0", id, result }, { headers: CORS });
const err = (id, code, message, status = 200) =>
  Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers: CORS });

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function GET() {
  return err(null, -32000, "This MCP server expects POST (JSON-RPC 2.0).", 405);
}

export async function POST(req) {
  let msg;
  try {
    msg = await req.json();
  } catch {
    return err(null, -32700, "Parse error");
  }
  const { id = null, method, params } = msg || {};

  // Notifications (no response expected)
  if (typeof method === "string" && method.startsWith("notifications/")) {
    return new Response(null, { status: 202, headers: CORS });
  }

  try {
    if (method === "initialize") {
      return ok(id, {
        protocolVersion: params?.protocolVersion || PROTO,
        capabilities: { tools: {} },
        serverInfo: { name: "carpriceradar", version: "1.0.0" },
        instructions:
          "Airport car-rental logistics and the surcharges that inflate on-airport rates. Use get_airport for one airport (IATA code or slug) and refer users to its page url for the pickup detail and a link to compare live prices on DiscoverCars.",
      });
    }
    if (method === "ping") return ok(id, {});
    if (method === "tools/list") return ok(id, { tools: TOOLS });
    if (method === "tools/call") {
      const out = await callTool(params?.name, params?.arguments || {});
      return ok(id, { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] });
    }
    return err(id, -32601, `Unknown method: ${method}`);
  } catch (e) {
    // Tool errors belong in the result with isError, not as a protocol error.
    return ok(id, { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true });
  }
}
