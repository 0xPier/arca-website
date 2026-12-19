# Design System — s04 (Gate A)

**Concept:** an editorial document you trust, not a SaaS landing page. The current brand palette (navy / gold /
paper) is worth keeping — it reads consultancy, not startup. The restraint is the design: hairline rules,
generous whitespace, big honest typography, one subtle oversized background mark on the hero, real content as
decoration. No gradient blobs, no glassmorphism card grids, no stock robot imagery, no icon soup.

## Color tokens

| Token | Value | Use |
|---|---|---|
| `--navy` | `#0f1c2e` | Primary text on paper, primary button bg, headings |
| `--navy-2` | `#16263a` | Primary button hover |
| `--gold` | `#c9a84c` | Accent: gold button, CTA emphasis, small marks |
| `--gold-dark` | `#9c7d2c` | Labels/eyebrows on paper (AA contrast at 0.72rem+) |
| `--ink` | `#1c2836` | Body copy |
| `--muted` | `#5a6573` | Secondary copy, captions |
| `--line` | `rgba(15,28,46,0.10)` | Hairline rules, dividers, table borders |
| `--paper` | `#eceff3` | Page background base |
| `--surface` | `rgba(255,255,255,0.42)` | Only for callout/quote blocks — max one per viewport |
| `--error` | `#8b3a3a` | Form errors |
| `--focus` | `#c9a84c` | 2px focus-visible ring offset 2px on all interactive elements |

Paper base may carry the same restrained atmosphere as today: two soft radial washes (gold top-left ~12%,
navy top-right ~10%) over `#eceff3→#dde3ea` diagonal; fixed; `prefers-reduced-motion` disables drift.
Grain overlay optional at ≤0.35 opacity. **No animated gradients, no glow.**

## Typography

| Role | Family | Weight / size | Notes |
|---|---|---|---|
| Display | **Syne** (self-hosted woff2, weights 600/700) | H1 `clamp(2.5rem, 5.5vw, 4rem)` · line-height 1.02 · letter-spacing −0.035em | Hero + section titles; `text-wrap: balance` |
| Body | **DM Sans** (self-hosted woff2, 400/500/600) | base 1.0625rem / 1.6 · lead 1.2rem / 1.5 | `text-wrap: pretty` |
| Label | DM Sans 600 | 0.72rem / tracking 0.14em / uppercase | Eyebrows, section labels |
| Mono (numerals, prices, data) | system mono stack | e.g. price figures, model metadata | No webfont needed |

Fonts self-hosted in `/public/fonts`, `font-display: swap`, preload only the two above-the-fold faces. No
Google Fonts network request (privacy + performance). System fallbacks: `system-ui, sans-serif`.

Type scale: 1.5rem h3 / 1.75–2.3rem h2 / display h1 as above. Max line length 62ch body, 20ch h1, 48ch lead.
No fully uppercase sentences — only labels.

## Spacing, layout, shape

- Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 80, 112. Section padding: 64px mobile, 88–96px desktop.
- Container: `min(100% - 40px, 980px)` for editorial content; 1120px max for grids (services/pricing).
- Grid: CSS grid, 12-col desktop with 24px gutters; single column < 720px; 2-col cards 720–1080.
- Radii: 10px default blocks, 12px cards, 999px buttons. No large rounded-everything.
- Borders over shadows: `1px solid var(--line)`. Shadow only on sticky header and dropdown when open
  (`0 8px 24px rgba(15,28,46,0.08)`).
- Motion: fade-up 16px → 0, 240ms ease, stagger 60ms max 4 items, hero only + section headers on first
  scroll reveal; everything else static. `prefers-reduced-motion: reduce` → all animation disabled.

## Component specs

- **Button primary:** navy bg, white text, 999px, padding 13px 22px, 600 0.92rem, hover navy-2 + translateY(−1px).
- **Button gold:** gold bg, navy text (used for final CTA in CTA band only).
- **Button ghost:** transparent, navy text, 1px line border; hover border navy.
- **TextLink:** navy with 1px gold bottom border; hover gold-dark.
- **Eyebrow/Label:** gold-dark, 0.72rem, 600, tracking 0.14em, uppercase.
- **SectionHeader:** label + h2 (max 16–20ch) + optional lead (max 46ch), border-top hairline with 64–88px padding.
- **EditorialRow:** numbered list row `2.5rem 1fr` columns, hairline between, strong title + muted line. Used for
  problem list, steps, services, deliverables. No card chrome.
- **PriceTable:** 3-col table on desktop (cosa / prezzo / note), converts to stacked definition rows on mobile;
  hairline row separators; price in display font 1.25rem navy.
- **PriceBox:** bordered box with tier row(s) + duration; used on `/diagnosi-ai`.
- **Disclosure (FAQ):** native `<details><summary>`; plus/minus glyph via CSS; hairline separators; ≤5 per page.
- **CtaBand:** full-width block, h2 (max 14ch), one line muted, buttons; top+bottom hairline borders.
- **QuoteBlock:** `--surface` bg, left 2px gold border, DM Sans italic 1.1rem.
- **FormField:** label above 0.85rem 500; input 48px high, 10px radius, 1px line, paper bg; focus ring; inline
  error text `--error` 0.85rem with `aria-describedby`; consent checkbox 20px with lavender-free default.
- **FinderQuestionGroup:** `<fieldset>` + `<legend>` styled as bold question; radio options as large bordered
  pills 48px min-height, single row wrap desktop, 2-col grid mobile.
- **FinderResultCard:** bordered card: profile name (display 1.4rem), 1-line reason, candidate list each with
  name / runtime / quantization / memory / source / last_verified badge, then assumptions block in muted 0.85rem.
- **CatalogBadge:** tiny mono label `verificato 2026-12-19` (date from data, never hardcoded in layout).
- **Header:** sticky, 68px, transparent → paper 92% with blur + bottom hairline after 24px scroll; nav 0.9rem
  500 muted → navy on hover; mobile hamburger opens full-height panel (focus-trapped, Esc closes).
- **StickyCta (mobile):** fixed bottom bar, paper/95 blur, 1px top line, primary button full-width, safe-area
  padding; hidden when an input has focus or on `/contatti` to avoid covering the form.

## Imagery & proof

No stock photos, no AI-generated illustrations. Proof is real artifacts: screenshots of the anonymized system
(only where no client data is visible), typographic diagrams of the approval gate, the process-as-data schema
simplified as a code block. Logo (`logo.png`, locked) is the only brand mark; optional typographic "ARCA"
outline mark in the hero as today.

## Performance & quality budgets

- Self-hosted fonts only; total webfont payload ≤ 120KB. No JS on marketing pages except small progressive
  enhancements (header scroll state ~1KB; Stack Finder island only on its route).
- Target LCP < 2.5s on 4G mobile; CLS < 0.1; initial JS on `/` ≤ 20KB gzipped.
- Contrast: body and muted text on paper ≥ 4.5:1; labels ≥ 4.5:1 (gold-dark on paper); focus ring visible on
  both paper and navy surfaces.
- Every page passes axe with 0 serious/critical; keyboard-only nav check in Playwright.
- OG image: reusable static template per page type (no per-page screenshot automation needed for v1).

## Implementation notes (for s05/s06)

- Tokens live in `src/styles/tokens.css` as CSS custom properties; `src/styles/base.css` holds reset,
  typography, utilities. No Tailwind for the marketing site — plain scoped Astro styles + tokens keeps the
  payload tiny and the editorial look exact.
- Shared UI in `src/components/ui/` with props for SectionHeader, EditorialRow, Button, Disclosure, etc.
- Astro layouts: `Base.astro` (head, meta, fonts, header/footer, JSON-LD slot) — s06 owns.
- Stack Finder is the only hydrated island (`client:visible`); everything else ships zero JS.
