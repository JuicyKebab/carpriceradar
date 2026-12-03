---
name: CarPriceRadar
description: A calm, light, utilitarian price-lookup tool for airport car rental fees and pickup logistics.
colors:
  brand: "#0b5cff"
  brand-ink: "#063aa8"
  accent: "#ff6b3d"
  good: "#0f9d58"
  canvas: "#f7f8fa"
  surface: "#ffffff"
  surface-2: "#f1f3f7"
  border: "#e3e7ee"
  ink: "#141a24"
  ink-soft: "#5a6472"
  ink-faint: "#676f7e"
typography:
  display:
    fontFamily: "Geist, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Geist, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.4rem, 3vw, 1.9rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  sm: "9px"
  md: "14px"
  pill: "999px"
spacing:
  grid-gap: "16px"
  card-padding: "20px"
  section-y: "34px"
  gutter: "20px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "13px 22px"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "13px 22px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.brand}"
    rounded: "{rounded.sm}"
    padding: "13px 22px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "20px"
  chip:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "8px"
    padding: "10px 12px"
---

# Design System: CarPriceRadar

## Overview

**Creative North Star: "The Departures Board Clerk"**

A plain, trustworthy lookup desk: pale cool-grey canvas, white cards, one confident blue, one warm orange used sparingly. The product answers a narrow question (what does this airport rental cost and where do I collect it), so the interface stays out of the way and lets figures and short facts lead. This label is a proposed descriptor derived from the shipped CSS and was not confirmed with the user.

Density is moderate. Content sits in a single 1080px column, grouped into white cards on a tinted canvas. Hierarchy comes from weight and size of one sans family (heavy, tightly tracked headings; regular body), not from decoration. There are no gradients, illustrations, or textures in the stylesheet.

**Key Characteristics:**
- Light by default with a dark scheme via `prefers-color-scheme` (tokens in `:root` and one dark override block); blue used as text uses `--brand-text`, a lighter blue in dark mode.
- Single typeface (Geist) with system fallback; weight carries hierarchy.
- Blue is the action and link color; orange is the single warm highlight.
- Soft, low-contrast shadows and 1px hairline borders on white cards.
- Accessibility baked in: visible 3px focus ring, skip link, 44px-ish tap targets on nav and footer links, reduced-motion override.

## Colors

A cool neutral field with one saturated blue and one coral-orange; green exists as a token for positive signals (darker in light mode for contrast).

### Primary
- **Signal Blue** (brand): links, primary buttons, eyebrow labels, sparkline stroke, cookie-preferences pill.
- **Deep Signal Blue** (brand-ink): focus outline color; darker variant for accessible contrast.

### Secondary
- **Beacon Orange** (accent): the logo dot (with a 22% halo), the accent button (used for the price-alert submit). Text on it is dark ink, not white.

### Tertiary
- **Go Green** (good): defined as a token for positive/good-value states; not referenced by the base stylesheet, so usage is by individual pages only.

### Neutral
- **Cool Paper** (canvas): page background; also the 85% mix behind the frosted sticky header.
- **White Card** (surface): cards, FAQ items, skip link.
- **Pale Slate** (surface-2): chip fill.
- **Hairline Grey** (border): every card, divider, FAQ and ghost-button outline.
- **Ink Navy** (ink): body text, headings, logo.
- **Soft Ink** (ink-soft): secondary copy, nav links, lead paragraphs.
- **Faint Ink** (ink-faint): captions, breadcrumbs, disclaimers, footer (#676f7e, chosen for contrast on the canvas).

### Named Rules
**The One Warm Voice Rule.** Orange appears only as the logo dot and the accent CTA. Everything interactive otherwise is blue.
**The Dark Text on Orange Rule.** Orange fills always carry ink text, never white.

## Typography

**Display Font:** Geist (via next/font, variable `--font-sans`, swap) with system-ui fallback
**Body Font:** Geist, same stack
**Label/Mono Font:** none; labels reuse Geist

**Character:** One neutral geometric sans, tight and heavy at the top of the scale, relaxed at 1.6 line height in body.

### Hierarchy
- **Display** (800, clamp 2rem to 3.1rem, 1.15): h1 and hero.
- **Headline** (750, clamp 1.4rem to 1.9rem, 1.15): h2 section titles.
- **Title** (700, 1.15rem, 1.15): h3, FAQ summaries, info-row keys.
- **Body** (400, 1rem, 1.6): paragraphs; lead paragraph is 1.22rem in Soft Ink capped at 44ch.
- **Label** (700, 0.82rem, 0.08em, uppercase): hero eyebrow. Captions use 0.86 to 0.9rem faint text.
- **Price figure**: 2.6rem, 800, -0.03em tracking (`.big`), with a 1rem soft-ink unit suffix.

### Named Rules
**The Tight Heading Rule.** Headings use -0.02em tracking and 1.15 line height; body never gets negative tracking.

## Layout

Single centered column, max-width 1080px, 20px side gutters (`.wrap`). Sections are separated by 34px vertical padding; hero uses 68px top / 40px bottom. Grids use 16px gaps with 2, 3 or 4 equal columns that collapse to 2 columns at 860px and 1 column at 520px. The airport price box is a 1.3fr / 1fr split collapsing at 760px. Info rows are a 150px key column beside the value, stacking below 560px. Header is sticky, min 62px tall, wraps on narrow screens. Spacing is mostly ad hoc inline values (6, 8, 10, 12, 14, 16, 20 px) on top of the class scale; there is no formal spacing token set.

## Elevation & Depth

Hybrid, mostly flat. Cards carry one soft two-layer shadow; depth is otherwise tonal (white on cool canvas) plus hairline borders. The header uses a translucent canvas with backdrop blur (saturate 140%, blur 10px) rather than a shadow.

### Shadow Vocabulary
- **Card Ambient** (`0 1px 2px rgba(20,26,36,0.04), 0 8px 24px rgba(20,26,36,0.06)`): all `.card` surfaces.
- **Brand Glow** (`0 6px 18px` of brand at 32% mix): primary button; accent button uses accent at 34%; ghost has none.
- **Pill Lift** (`0 2px 8px rgba(0,0,0,0.18)`): fixed cookie-preferences button.

### Named Rules
**The Colored Glow Rule.** A filled button's shadow is tinted with its own fill color, never neutral grey.

## Shapes

Gently rounded. Cards use 14px, buttons, FAQ items and the skip link use 9px, form inputs use 8px (inline in PriceAlertForm), chips and the cookie button are full pills (999px), the logo dot is a circle. Borders are 1px hairlines; the ghost button uses 1.5px.

## Components

### Buttons
- **Shape:** 9px radius, inline-flex, 9px icon gap.
- **Primary:** Signal Blue fill, white 700 text, 13px 22px padding, brand-tinted glow.
- **Accent:** Beacon Orange fill, ink text; used for the alert submit.
- **Ghost:** transparent, blue text, 1.5px hairline border, no shadow.
- **Hover / Focus:** lifts 1px (`translateY(-1px)`) in 0.08s; links underline on hover except buttons and cards. Focus is a 3px Deep Signal Blue outline with 2px offset. Transitions are disabled under reduced motion.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** white with 1px hairline border and Card Ambient shadow, 20px padding.
- **Airport card:** a link card; flex column, 6px gap, IATA code at 1.35rem/800, city 650, country faint 0.86rem. Hover lifts 2px and tints the border 45% toward blue.

### Inputs / Fields
- **Style:** white, 1px hairline border, 8px radius, 10px 12px padding, 16px font (prevents mobile zoom). Label above in faint text. Styled inline, not in the stylesheet.
- **Focus:** global 3px blue outline. No distinct error style is defined in CSS.

### Chips
- Pale Slate fill, hairline border, soft-ink 600 text at 0.86rem, pill radius, 6px 12px padding.

### Navigation
- Sticky frosted header: logo (orange dot + 800 wordmark) left, nav right with 600 0.95rem soft-ink links, 11px 6px padding for tap size, 10px gap (14px and smaller type below 420px). Footer is a top-bordered row of faint 0.88rem links with a 60ch disclaimer.

### FAQ (signature)
- Native `details.faq`: white, hairline border, 9px radius, 14px 18px padding, bold summary with the default marker removed.

### Price Box and Sparkline (signature)
- Large price figure beside a brand-blue 2.2px rounded-cap sparkline path (no fill).

## Do's and Don'ts

### Do:
- **Do** build pages from `.wrap`, `section`, `.card`, `.grid.cols-N` and the existing CSS variables before adding new styles.
- **Do** keep blue for actions and links, orange for the logo dot and the single accent CTA.
- **Do** keep body copy in Ink or Soft Ink and captions in Faint Ink (#676f7e); do not go lighter.
- **Do** keep 16px input text and tap targets of roughly 44px on links.
- **Do** honor `prefers-reduced-motion` for any new transition.

### Don't:
- **Don't** use white text on the orange accent.
- **Don't** add gradients or decorative imagery; none exist in the shipped system. Use `--brand-text` (not `--brand`) for blue text and strokes so dark mode stays readable.
- **Don't** use neutral grey shadows on buttons; tint with the fill color.
- **Don't** hardcode hex values in components; use the `:root` variables (the cookie pill's `rgba(0,0,0,0.18)` shadow is the lone exception).
- **Don't** add more inline spacing one-offs; promote repeated ones to classes (as `.hero-ctas` was).
