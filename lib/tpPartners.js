// Travelpayouts car-rental partners. Each full deep-link template lives in an
// env var with {url} and {subid} placeholders, e.g.
//   https://tp.media/r?campaign_id=10&marker=...&p=2018&sub_id={subid}&trs=...&u={url}
// NEXT_PUBLIC_* vars must be referenced literally so the build inlines them.
export const TP_PARTNERS = {
  eb: { name: "EconomyBookings", target: "https://www.economybookings.com/", template: process.env.NEXT_PUBLIC_EB_LINK || "" },
  ae: { name: "Auto Europe", target: "https://autoeurope.eu/", template: process.env.NEXT_PUBLIC_AE_LINK || "" },
  qq: { name: "QEEQ", target: "https://qeeq.com/", template: process.env.NEXT_PUBLIC_QQ_LINK || "" },
  wp: { name: "Welcome Pickups", label: "Or book an airport transfer with Welcome Pickups", target: "https://welcomepickups.com/", template: process.env.NEXT_PUBLIC_WP_LINK || "" },
};

export const activeTpPartners = Object.entries(TP_PARTNERS)
  .filter(([, p]) => p.template)
  .map(([key, p]) => ({ key, name: p.name, label: p.label || `Also compare on ${p.name}` }));

// subid = page slug, so Travelpayouts reports show which page produced the click.
export function tpLink(key, subid) {
  const p = TP_PARTNERS[key];
  if (!p || !p.template) return null;
  return p.template
    .replace("{url}", encodeURIComponent(p.target))
    .replace("{subid}", encodeURIComponent(subid || "site"));
}
