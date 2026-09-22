# Design

## Theme

Light. Scene: a tutor on their phone, at home, worried about a bird or a rabbit that stopped eating — reading in soft daylight, not in a clinic waiting room. The site has to feel like a private practice's fine stationery, not a pet-shop flyer or a hospital portal.

## Color Strategy

**Committed.** Bordô/vinho carries the brand (CTAs, headings-on-light, icon strokes, the dark sections); blush pink is the dominant surface color across large background areas; cool slate-gray is support only (muted text, dividers, secondary icons). No yellow, no blue-as-brand (explicitly rejected by the client). Reference: a private dermatology clinic's rebrand — deep wine + blush paper + warm off-white, no clinical blue anywhere.

```
--maroon-900: oklch(24% 0.085 18);   /* deepest wine — dark section bg, headline ink on light */
--maroon-700: oklch(34% 0.10 17);    /* primary CTA fill */
--maroon-500: oklch(46% 0.12 18);    /* hover states, links */
--blush-400:  oklch(80% 0.045 18);   /* borders, card edges on light */
--blush-200:  oklch(91% 0.028 18);   /* card surface */
--blush-100:  oklch(96.5% 0.014 18); /* page background */
--paper:      oklch(98.5% 0.006 30); /* near-white, alt section bg */
--slate-500:  oklch(52% 0.018 250);  /* muted text, secondary icons */
--slate-300:  oklch(78% 0.012 250);  /* hairlines on dark-adjacent areas */
--ink:        oklch(27% 0.03 20);    /* body text — warm near-black, NOT gray */
--ink-soft:   oklch(42% 0.025 20);   /* secondary body text, still ≥4.5:1 on blush-100/paper */
```

Body text is always `--ink` or `--ink-soft`, never a flat gray — both hit ≥4.5:1 on `--blush-100`/`--paper`. On `--maroon-900` sections, text is `--paper`/white; never place `--ink-soft` on maroon.

## Typography

Voice words: **delicada, especializada, acolhedora.** Physical object: a private practice's letterpress card, a fine field-guide label — precise, warm, not glossy-magazine.

- **Display / headings:** Ibarra Real Nova (serif, warm book-serif with enough contrast to feel considered, not fashion-editorial like Playfair/Cormorant). Weights 500/600, italic for the rare emphasis word inside a headline.
- **Body / UI:** Hanken Grotesk (humanist grotesk, warm, legible at small sizes, pairs on a contrast axis against the serif).
- Both self-host or Google Fonts `<link>`, `font-display: swap`.
- Modular scale, fluid `clamp()`, ratio ≥1.25. Hero H1 ceiling `clamp(2.5rem, 5vw + 1rem, 4.25rem)` — stays well under the 6rem ceiling; this is a warm/intimate brand, not a shouting one. Letter-spacing on display never tighter than -0.02em.
- Body max-width 65–70ch. `text-wrap: balance` on h1–h3, `text-wrap: pretty` on long paragraphs.

## Layout

- Generous whitespace as the primary luxury signal — this is the #1 differentiator from pet-shop aesthetics. Sections breathe; nothing is dense.
- No default eyebrow-kicker-above-every-section pattern. The "01/02/.../07" numbering is earned exactly once — the Consulta Domiciliar step-by-step is a real ordered sequence — and not reused elsewhere as decoration.
- Species cards (aves/roedores/lagomorfos/répteis) and service cards use `repeat(auto-fit, minmax(260px, 1fr))`; card corners 12–14px radius, single border OR soft shadow, never both stacked.
- Asymmetric two-column split for "Quem é a Juliana" (photo one side, text the other, uneven column widths, not 50/50).
- Consulta Domiciliar steps get materially more vertical space than any other section — it's the commercial center of the page.

## Imagery

No real photos of Dra. Juliana or her logo exist yet (client will supply later). Two different imagery strategies:

- **Hero portrait slot:** a real, verified Unsplash photo — hands gently holding an exotic bird — used as generic mood/context imagery, not as a claimed likeness of Dra. Juliana. Alt text describes the scene, never names her, so it never asserts identity. Swap-in point for her real photo is a single `<img src>` inside `.portrait-frame--photo` (see `assets/README.md`).
- **"Quem é a Juliana" portrait slot:** stays a refined placeholder frame — soft maroon/blush gradient field with a fine-line botanical motif (echoing the client's logo foliage) and a subtle monogram ("JM"). This slot sits directly beside her personal bio copy, so it is reserved for her real photo specifically rather than a stock stand-in.
- **Species sections (aves, roedores, lagomorfos, répteis) and ambient/home-setting imagery:** real, verified Unsplash photography — the animals and the "at-home" setting are generic and not standing in for a specific person, so stock is appropriate and expected for a brand register site. One decisive photo per species, not a grid of filler shots.

## Motion

Refined and subtle, per the client's choice — this is a calm brand, not a showy one.

- Scroll reveals: opacity + `translateY(12px)→0`, `ease-out-quart`, staggered per section's own content (list items stagger, single blocks don't), 400–600ms.
- No bounce, no elastic, no parallax gimmicks.
- Content is visible by default in markup/CSS; the reveal class only enhances an already-visible element (never `opacity:0` with no JS fallback).
- `prefers-reduced-motion: reduce` → all reveals become instant/opacity-only crossfades, no transform.

## Components

- **Button primary:** solid `--maroon-700` fill, `--paper` text, 12px radius, no gradient, hover → `--maroon-500` + 1px lift (transform, not shadow-stacking).
- **Button secondary (ghost):** 1.5px `--maroon-700` border, maroon text, transparent fill.
- **Card:** `--blush-200` surface on `--blush-100`/`--paper` background, single 1px `--blush-400` border OR a single soft shadow (max 8px blur) — never both.
- **FAQ accordion:** native `<details>/<summary>`, maroon plus/minus glyph, generous row padding, no card wrapper around each row (just hairline dividers).
- **Step marker (Consulta Domiciliar only):** large serif numeral in `--maroon-700` at low opacity behind the step title — the one deliberate numbered sequence on the page.
