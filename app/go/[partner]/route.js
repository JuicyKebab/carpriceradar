import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAirport } from "@/lib/airports";
import { getCountry } from "@/lib/countries";
import { discoverCarsLink, discoverCarsCountryLink } from "@/lib/discovercars";
import { tpLink } from "@/lib/tpPartners";

export const dynamic = "force-dynamic";

const BOTS = /bot|crawl|spider|preview|facebookexternalhit|slurp|headless/i;

// Only slugs we own resolve, so this can never be used as an open redirect.
function resolveTarget(sp, partner) {
  const tp = partner !== "dc";
  if (tp && !tpLink(partner, "x")) return null;
  const airport = sp.get("a");
  if (airport) {
    const a = getAirport(airport);
    return a && { kind: "airport", slug: a.slug, url: tp ? tpLink(partner, a.slug) : discoverCarsLink(a) };
  }
  const country = sp.get("c");
  if (country) {
    const c = getCountry(country);
    return c && { kind: "country", slug: c.slug, url: tp ? tpLink(partner, c.slug) : discoverCarsCountryLink(c) };
  }
  return null;
}

export async function GET(req, { params }) {
  const { partner } = await params;
  const sp = req.nextUrl.searchParams;
  const target = partner === "dc" || tpLink(partner, "x") ? resolveTarget(sp, partner) : null;
  if (!target) return NextResponse.redirect(new URL("/", req.url), 302);

  const placement = ["bottom", "mid", "fees", "cover", "sticky", "de-top", "de-fees", "de-bottom", "es-top", "es-bottom"].includes(sp.get("p")) ? sp.get("p") : "top";

  // Discover Cars SubID: data1 = page slug, data2 = placement. Both travel with the
  // commission, so the SubID report shows which page and button sold.
  if (partner === "dc") {
    const u = new URL(target.url);
    u.searchParams.set("data1", `${target.kind === "country" ? "c-" : ""}${target.slug}`);
    u.searchParams.set("data2", placement);
    target.url = u.toString();
  }
  const h = req.headers;
  const ua = h.get("user-agent") || "";
  const sfs = h.get("sec-fetch-site");
  const sfm = h.get("sec-fetch-mode");
  // A real click is a same-site browser navigation. Scripts rarely send these headers.
  // Suspects are logged (not dropped) so reports can filter: where suspect = 0.
  const suspect = BOTS.test(ua) || !["same-origin", "same-site"].includes(sfs) || sfm !== "navigate" ? 1 : 0;
  try {
    const { env } = getCloudflareContext();
    await env.DB.prepare(
      "insert into affiliate_clicks (partner,kind,slug,placement,suspect,ua,sec_fetch_site,sec_fetch_mode,country) values (?,?,?,?,?,?,?,?,?)"
    ).bind(partner, target.kind, target.slug, placement, suspect, ua.slice(0, 200), sfs, sfm, h.get("cf-ipcountry")).run();
  } catch {
    // A failed log must never block the redirect.
  }

  // Suspects get a plain page instead of the redirect: crawlers and scripts would otherwise
  // inflate the partner's click count (Travelpayouts counts every hit on its link).
  const res = suspect
    ? new NextResponse(
        `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Continue</title><p><a href="${target.url.replace(/"/g, "&quot;")}" rel="sponsored nofollow noopener">Continue to compare prices</a></p>`,
        { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
      )
    : NextResponse.redirect(target.url, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
