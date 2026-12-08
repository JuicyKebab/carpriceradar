---
name: CarPriceRadar
description: Dose theme (Hallmark). A calm, light, label-like guide to airport car-rental fees and pickup logistics; live prices are compared on DiscoverCars.
colors:
  paper: "oklch(97.6% 0.011 88)"
  paper-2: "oklch(96.5% 0.02 160)"
  paper-3: "oklch(93% 0.036 160)"
  light: "oklch(99.4% 0.016 84)"
  ink: "oklch(21% 0.025 170)"
  ink-2: "oklch(31% 0.02 170)"
  muted: "oklch(49% 0.024 165)"
  rule: "oklch(86.5% 0.022 140)"
  accent: "oklch(50% 0.13 160)"
  accent-deep: "oklch(42% 0.11 162)"
  accent-soft: "oklch(88% 0.08 160)"
  accent-ink: "oklch(99% 0.006 160)"
  focus: "oklch(45% 0.14 160)"
  tint-mon: "oklch(85% 0.052 22)"
  tint-tue: "oklch(87.5% 0.058 64)"
  tint-wed: "oklch(91.5% 0.064 98)"
  tint-thu: "oklch(86.5% 0.075 160)"
  tint-fri: "oklch(87% 0.048 210)"
  tint-sat: "oklch(84% 0.045 270)"
  tint-sun: "oklch(84% 0.048 322)"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.03em"
    lineHeight: 1.04
    fontSize: "clamp(2.25rem, 2.4vw + 1.35rem, 3.5rem) (homepage h1); clamp(2.125rem, 2.2vw + 1.3rem, 3.25rem) (inner h1)"
  headline:
    fontFamily: "Schibsted Grotesk"
    fontWeight: 700
    fontSize: "var(--text-section) on the homepage; clamp(1.5rem, 1.1vw + 1.1rem, 2.125rem) on inner pages"
  title:
    fontFamily: "Schibsted Grotesk"
    fontWeight: 700
    fontSize: "1.25rem to var(--text-title)"
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontWeight: "400 / 500"
    fontSize: "1rem (lead 1.25rem)"
    lineHeight: 1.55
  label:
    fontFamily: "Instrument Sans"
    fontWeight: 500
    fontSize: "0.875rem, sentence case, untracked"
  figure:
    fontFamily: "DM Mono, ui-monospace, monospace"
    fontWeight: "400 / 500"
    use: "IATA codes, fee amounts and the homepage fee label only"
rounded:
  control: "10px"
  card: "14px"
  pill: "999px"
spacing:
  scale: "2, 4, 8, 12, 16, 24, 40, 64, 96, 144px (--space-3xs .. --space-4xl)"
  container: "1440px, gutter 64px (24px under 60rem, 16px under 40rem)"
  wrap: "1152px + gutters, inner pages"
components:
  button-primary:
    background: "linear-gradient(accent, accent-deep)"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.control}"
    height: "52px"
    edge: "1px accent-deep rim plus a 3px accent-deep foot; sinks 3px on press"
  button-secondary:
    background: "linear-gradient(white, paper)"
    textColor: "{colors.ink}"
    edge: "1px rule rim plus a 3px rule foot"
  card:
    background: "{colors.light}"
    border: "1px {colors.rule}"
    rounded: "{rounded.card}"
    shadow: "none"
  plastic:
    background: "a pale tint at 62% over the paper, a white glint along the top edge, a deeper inner shade at the foot"
    rounded: "{rounded.card}"
---

# Design System: CarPriceRadar (Dose)

Derived from the shipped code: `app/_dose/tokens.css` (tokens), `app/_dose/site.css` (site-wide chrome and the remap of the old classes), `app/_dose/home.css` + `home-base.css` (homepage only), `app/layout.js` (fonts, nav, footer). Theme: Hallmark **Dose**, genre modern-minimal, light only.

## Overview

**North star: the pharmacy label.** The anxious traveller's question, "what will I actually pay at the counter, and where do I pick the car up", is answered the way a dose is printed on a label: plainly labelled facts, calm, unhurried, exact. Warm morning paper with a fine grain, green-black ink, one pharmacy green for every signal, pale tinted "plastic" compartments for grouping. It is trustworthy because it is exact, not because it is loud.

The site documents fees and pickup logistics per airport. **It does not show live prices.** Live prices are compared and booked on DiscoverCars via the affiliate link (`/go/dc` and the DiscoverCars deep links, `rel="sponsored nofollow"`).

## Colours

All colours are OKLCH tokens on `:root` in `app/_dose/tokens.css`; no literal colours in component CSS.

- **Paper** (`--color-paper`) is the page ground, with the `grain.svg` fibre texture over it. `--color-paper-2` and `-3` are pale green wells (chips, bar tracks).
- **Light** (`--light`) is the surface of cards, FAQ items and the fee label: slightly brighter than the paper, never pure white.
- **Ink** (`--color-ink`), **ink-2** (secondary copy) and **muted** (captions, meta) are green-blacks. Do not go lighter than muted for text.
- **Rule** (`--color-rule`) is every hairline and card border.
- **Accent green** (`--color-accent`, `--color-accent-deep`) does every signal: primary buttons, links (`accent-deep` as text), focus (`--color-focus`), the fee-index bars, the logo dot, the "fees reviewed" stamp and the one highlighted figure on the fee label. **Mint** (`--color-accent-soft`) marks checked or winning states and the statement line on the ink band.
- **Tints** (`--p-mon` .. `--p-sun`) colour the plastic compartments (airport trays, answer boxes, the tray under the fee label). They group; they never signal a state and are never a second brand colour.
- **Old tokens** (`--bg`, `--surface`, `--border`, `--ink`, `--ink-soft`, `--ink-faint`, `--brand`, `--brand-text`, `--accent`, `--good`, `--radius`, `--radius-sm`) are remapped onto Dose in `site.css`, so inner pages written for the previous system restyle without edits.

**Light only.** There is no dark scheme; `color-scheme: light`.

## Typography

Self-hosted through `next/font/google` in `app/layout.js` (no runtime requests to Google): Schibsted Grotesk 700 (`--ff-display`), Instrument Sans 400/500 (`--ff-body`), DM Mono 400/500 (`--ff-mono`).

- **Headings:** Schibsted Grotesk 700, tracking -0.03em, line-height about 1.05, `text-wrap: balance`, one weight and one colour per heading.
- **Body:** Instrument Sans 400, 16px, line-height 1.55; 500 for emphasis, labels and buttons. Three weights in use: 400, 500, 700.
- **Labels and captions:** Instrument Sans 500, a step smaller, sentence case, never uppercase or letter-spaced (the old uppercase eyebrow is restyled to sentence case).
- **DM Mono:** only for codes and figures: IATA codes, fee amounts, the whole voice of the homepage fee label.

## Layout

- Homepage: `.container` 1440px with a 64px gutter, twelve-column thinking, sections parted by 120 to 176px.
- Inner pages: `.wrap` 1152px plus gutters; a narrow text column (`.wrap` with an inline max-width) stays on the page head's left edge rather than centring.
- Nav: one line, 72px, wordmark with a green dot on the left, Airports and How it works on the right.
- Footer: a statement ("Live prices open on DiscoverCars. We add the airport pickup detail other sites skip."), the commission disclosure, every footer link, the copyright line.

## Components

- **Buttons** (`.btn`, `.btn.accent`, `.ds-btn--primary`): moulded green plastic, 52px, 10px radius, rim and foot shadow, sinks 3px on press, instant 2px focus ring. `.btn.ghost` / `.ds-btn` is the clear secondary. One filled primary style site-wide (the affiliate CTA is the same green as every other primary).
- **Cards** (`.card`, `.airport-card`, `a.card`): light surface, 1px rule border, 14px radius, no shadow. Interactive cards change border colour on hover, never lift.
- **Plastic compartments** (`.ds-plastic`): tinted, glinted, used for grouping (airport trays by region, the two answers on the homepage).
- **The fee label** (homepage hero, signature): the airport at the top of the fee index, computed from `AIRPORT_FEES` with `perDayFeeBite`, set in DM Mono on a paper label with a tear-off pickup stub and a double-ringed green "Fees reviewed <month>" stamp from `SITE.feesReviewed`.
- **Ink band:** one statement on `--color-ink` with a mint line beneath, once per page at most.
- **Fact rows** (`.info-row`), **FAQ** (`details.faq`), **chips**, **breadcrumb**, **tables** and the **fee-index bars** are restyled through the remapped tokens.
- **Cookie banner** (vanilla-cookieconsent) is themed through its `--cc-*` variables; the revisit pill is accent-deep.
- **Embed widgets** (`public/embed/*.html`) carry the same palette as hex equivalents, self-contained, light only, system font fallback after the Dose face names.
- **Social cards** (`opengraph-image.js`): paper ground, ink type, a green top bar, hex equivalents of the tokens.

## Motion

Only `transform` and `opacity` and colour transitions, 120 to 220ms with `--ease-out`; buttons sink on press. Every transition has a `prefers-reduced-motion` fallback. The theme's drifting window light is **off**: the hero light is still.

## Rules

### Do

- Use the tokens; add new colours to `tokens.css` only.
- Say what the site does: fees and pickup logistics per airport, and a link to compare live prices on DiscoverCars.
- Keep every affiliate link `rel="sponsored nofollow"` and keep the commission disclosure word for word.
- Keep labels in sentence case and the body face.
- Keep figures in DM Mono only where they are codes or amounts.

### Don't

- **Never claim the site shows live prices, current rates or a price trend.** Live prices live on DiscoverCars; word it as "compare live prices on DiscoverCars".
- Never use em dashes in visible copy.
- Never add a second signal colour; never use red or amber for a state; the tints never signal.
- Never use uppercase tracked labels, emoji icons, gradient text or a card inside a card.
- Never add a dark scheme without designing it; the system is light only.
- Never invent a number, a review or a testimonial.
