import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

// Discover Cars (PostAffiliatePro) application callback. Configure one callback per
// event in their dashboard, each with this URL plus ?k=<DC_CALLBACK_KEY>&event=<name>
// (created, approved, declined, refund) and field keys orderid, commission, total,
// status, data1, data2. Every parameter is also kept in `raw`, so a renamed field is
// never lost. Retries of the same event for the same order are ignored.
const EVENTS = new Set(["created", "approved", "declined", "refund"]);

async function handle(req) {
  const { env } = getCloudflareContext();
  const params = new URLSearchParams(req.nextUrl.searchParams);
  if (req.method === "POST") {
    const body = await req.text();
    for (const [k, v] of new URLSearchParams(body)) params.set(k, v);
  }

  const key = env.DC_CALLBACK_KEY || process.env.DC_CALLBACK_KEY;
  if (!key || params.get("k") !== key) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  params.delete("k");

  const event = EVENTS.has(params.get("event")) ? params.get("event") : "unknown";
  const get = (name) => (params.get(name) || "").slice(0, 200) || null;
  const raw = JSON.stringify(Object.fromEntries(params)).slice(0, 4000);

  await env.DB.prepare(
    "insert or ignore into dc_commissions (event,orderid,commission,total,status,data1,data2,raw) values (?,?,?,?,?,?,?,?)"
  ).bind(event, get("orderid"), get("commission"), get("total"), get("status"), get("data1"), get("data2"), raw).run();

  const res = new NextResponse("ok", { status: 200, headers: { "Content-Type": "text/plain" } });
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const GET = handle;
export const POST = handle;
