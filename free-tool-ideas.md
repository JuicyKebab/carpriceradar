# CarPriceRadar — free embeddable tool ideas

Pattern copied from AmIOwed's EU261 widget: single-job tool at `/embed/<tool>`, embeddable iframe with an attribution link back to carpriceradar.com → structural backlinks + affiliate clicks.

---

## Tool 1 — "Should I buy the rental counter insurance?" (CDW/excess) calculator  ⭐ build first

**What:** Inputs: country, rental length, car value/class, existing cover (none / credit card / annual excess policy). Output: estimated counter CDW/super-CDW cost vs a standalone excess policy vs credit-card coverage → a clear verdict + the amount saved by not buying at the desk.

**Intent / keywords:** "car rental excess insurance worth it", "should I buy CDW", "rental excess calculator", "[country] car rental insurance". High-intent, decision-at-the-desk pain.

**Why it earns embeds:** The counter upsell is the most hated part of renting; a neutral calculator that tells you whether to say no is genuinely useful and link-worthy. Travel + personal-finance blogs embed it. Ties directly to the damage-claim angle and to excess-insurance + rental affiliates.

**MVP scope:**
- Country + days + cover-status inputs (dropdowns)
- Rough counter-CDW/day benchmark table per country/class (static, researched once)
- Standalone excess policy benchmark (one representative price)
- Verdict: "At the desk ~€X. Standalone ~€Y. You'd save ~€Z." + affiliate link
- Skip: live insurer pricing, accounts

**Build effort:** MEDIUM (needs a researched benchmark table; logic is simple arithmetic).

---

## Tool 2 — Pickup inspection checklist + damage-diagram tool

**What:** Generates a pre-rental inspection checklist and an interactive car damage diagram (tap the spots to photograph before driving off). Downloadable/printable. Pure "know the pickup" brand fit.

**Intent / keywords:** "car rental pickup checklist", "rental car inspection", "what to check before renting a car".

**Why it earns embeds:** Evergreen, shareable, no price data to rot. Travel blogs and forums link to a clean checklist tool. Strong brand reinforcement even if lower direct affiliate revenue.

**MVP scope:**
- Static checklist (fuel policy, existing damage, tyres, spare, paperwork, photos)
- Simple SVG car outline with tappable damage markers
- "Email/print my checklist" (optional, ungated)
- Skip: saving per rental, accounts

**Build effort:** LOW (static content + one SVG).

---

## Priority
1. Tool 1 (MEDIUM, strongest intent + affiliate tie)
2. Tool 2 (LOW, evergreen brand/backlink, zero maintenance)

Both ungated. Revenue path: tool → compare rentals / excess-policy affiliate.
