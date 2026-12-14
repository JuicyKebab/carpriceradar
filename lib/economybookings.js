// EconomyBookings affiliate integration (Travelpayouts). The full deep-link
// template lives in NEXT_PUBLIC_EB_LINK, with {url} and {subid} placeholders:
//   https://tp.media/r?campaign_id=10&marker=...&p=2018&sub_id={subid}&trs=...&u={url}
const TEMPLATE = process.env.NEXT_PUBLIC_EB_LINK || "";
const TARGET = "https://www.economybookings.com/";

export const hasEconomyBookings = Boolean(TEMPLATE);

// subid = page slug, so Travelpayouts reports show which page produced the click.
export function economyBookingsLink(subid) {
  return TEMPLATE
    .replace("{url}", encodeURIComponent(TARGET))
    .replace("{subid}", encodeURIComponent(subid || "site"));
}
