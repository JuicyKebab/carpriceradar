# CarPriceRadar — Link Prospects (2026-11-03)

Cost: ~60 OpenSEO credits (12 SERP queries, 2 failed/uncharged — provider errors, not retried per bounded-retry rule).

## The angle

The linkable asset is `/car-rental-fees` — real sourced data (CFC/concession fees, peak season, climate, drive-times) across 50+ airports, "free to cite." Generic road-trip blogs won't cite a data table; **local/consumer-affairs news outlets that already cover specific airport fee hikes** are the real fit — they're actively looking for comparison data when they write these pieces.

## Prospects

| Source | Evidence | Angle | Contact path | Priority |
|---|---|---|---|---|
| wsmv.com (Nashville NBC affiliate) | Ran "WSMV4 Investigates: How to avoid rental car hidden fees" covering BNA's CFC hike $4.50→$10/day — matches our own researched Nashville figure exactly | Pitch: "here's how BNA's fee compares to 50 other airports" | Not found this session — check site's newsroom/contact page | High |
| wcpo.com (Cincinnati ABC affiliate) | Consumer piece "Minimizing airport rental car taxes and fees by returning..." | Same angle, different airport | Not found — check contact page | High |
| missouribusinessalert.com | "United States car hire: airport fees explained" — national business-press angle on airport fees | Pitch the full dataset as a source for a follow-up piece | Not found — check masthead/about page | Medium |
| Reddit thread, "I Scraped US Rental Car prices and here's what I found!" | A user did their own independent price-scrape analysis — genuine community interest in this exact data | Comment with relevant findings (not a link-drop) — community engagement, not outreach | Reddit profile, visible in thread | Medium |
| Road-trip bloggers (melaniemay.com, honeytrek.com, adventurouskate.com, oneroadatatime.com, lauren-likes.com, roadtripsandcoffee.com, awaylands.com) | Rank for "best road trip blogs" — large indie travel-blog audience | Weak fit for the data asset; could work for a generic "tools I use for trip planning" mention, not a citation | Not checked this session | Low |

## Why these

The three news-outlet prospects (wsmv/wcpo/missouribusinessalert) are proof-of-demand, not guesses: each already published a piece built around exactly this data (airport-specific CFC fees), meaning the outlet/reporter has demonstrated appetite for the topic. A pitch offering the cross-airport comparison as a ready-made follow-up source has a real shot — much stronger than cold-pitching a site that's never covered the topic.

The Reddit thread is the cheapest possible move: no outreach needed, just a genuinely useful comment in an existing conversation where people are already discussing the same data.

## Outreach drafts

**News-outlet pitch (wsmv/wcpo/missouribusinessalert style):**
> Subject: Data point for a follow-up on airport rental-car fees
>
> Hi [name], saw your piece on [airport]'s rental-car fee hike — I run CarPriceRadar and just published a comparison of customer facility charges and concession fees across 50+ US/UK/EU airports (sourced from each airport authority's own published rate schedule, not estimates). Happy to point you to the raw page if useful for a follow-up or an update: carpriceradar.com/car-rental-fees. No ask beyond that — just thought the dataset might save you some research time.

**Reddit comment (data-scrape thread):**
> Did something similar but across airports rather than cities — mapped the customer facility charge + concession fee for 50+ US/UK/EU airports straight from each authority's own rate schedule. [Specific finding relevant to the thread, e.g. "Nashville's just jumped from $4.50 to $10/day, more than double in one update."] Happy to share the full table if anyone wants to cross-check a specific airport.

## Limitations
- Organic result URLs returned by OpenSEO were Google redirect-wrapper links (`google.com/goto?url=...`), not direct article URLs — couldn't resolve exact bylines/contact pages this session without fabricating a guess (one direct-URL guess for wsmv.com 404'd and was discarded, not reported as a finding).
- 2 of 12 SERP queries failed (provider error, not retried — not charged).
- No contact details verified yet for any prospect — next step is visiting each site directly (not via the redirect wrapper) to find the actual author/newsroom contact page.
- Road-trip bloggers are listed for completeness but are genuinely low-priority — flagging so effort isn't wasted chasing a weak-fit angle.

## What to do next
1. Visit wsmv.com and wcpo.com directly, find the specific article + byline, locate a contact/author page.
2. Send the news-outlet pitch to those two first — they're the strongest, most literal fit.
3. Post the Reddit comment (zero cost, immediate).
4. missouribusinessalert.com third — nationally-focused, slightly less direct airport-fee fit.
5. Skip the road-trip blogger list unless a future push specifically wants generic "trip planning tools" mentions.

## How this report was made
Produced via the OpenSEO Link Prospecting skill (https://openseo.so/docs/skills/link-prospecting). Prospects sourced from `get_serp_results` across 12 queries targeting the "car rental fees/tips/statistics" + "road trip resources" patterns. Contact discovery not completed this session (see Limitations) — flagged as next step rather than guessed.
