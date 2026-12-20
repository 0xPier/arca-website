# Loop Brief: arca-modernization
Updated: 2026-12-19T13:56:22Z | Branch: `loop/arca-modernization` (base: `main`)

## Progress: 7/13 done | 0 in_progress | 0 blocked | 6 todo

## Completed Slices
- **s01-legacy-audit**: Audit legacy assets into a keep/revise/replace/retire matrix (`94f5396`) — Legacy audit: 30+ assets verdicted keep/revise/replace/retire with evidence; working-vs-claimed honesty register records WeirdMMM gaps, missing Notion adapter, unverified Stripe flow, CDRCRM as flagship proof
- **s02-market-offer**: Synthesize Italian market research into the offer ladder (`649fcf6`) — Market synthesis + offer ladder approved: two-tier voucher-aligned diagnostic EUR3.5k/5k, sprint EUR8-20k, retainer EUR750-2k/mo; hero copy routed to s04 in blunt non-slogan register
- **s03-claims-registry**: Build the public claims registry from real client evidence (`527dde7`) — Claims registry v1.1: CDRCRM confirmed LIVE, case ships anonymized, all 8 repo-verified proof points approved for generic public phrasing, anonymized-case slots pending owner artifacts, 3 claim classes excluded
- **s04-ia-copy-design**: Approve IA, copy direction, and design system (`758d3f5`) — Gate A approved: third-person outcome-first copy (hero locked), IA/wireframes v2 aligned to productized anatomy, navy/gold editorial design system; research-backed from 20+ live consultancies
- **s05-platform-oracle**: Scaffold Astro+TS platform and establish the verification oracle (`1cd9483`) — Astro 7 + TS6 + Vercel adapter scaffold with vitest/playwright configs, npm scripts and CI workflow; check/unit/build gates green
- **s06-site-shell**: Build layouts, tokens, and shared UI shell (`1aee87a`) — Astro shell: editorial tokens/base styles, sticky header w/ accessible mobile menu, footer, 11 reusable UI components, 404 page, Playwright shell tests green (4/4)
- **s07-conversion-pages**: Write homepage and three service pages against the approved copy (`af0b5b9`) — Approved conversion pages live in code: homepage (outcome-first hero, 3 offers, method, per-chi, anonymized case, public prices, 8 FAQs), diagnosi/workflow/ai-privata service pages, contact qualification form; 5/5 conversion + 9/9 e2e green, no EUR30 checkout

## Next Ready Slices
- **s08-case-studies** [P8, medium]: Publish case-study pages from verified evidence (`src/pages/casi.astro`, `src/pages/casi/`, `src/components/cases/`, `tests/e2e/cases.spec.ts`)
- **s09-guide-leadmagnet** [P9, medium]: Convert the ebook into the free operational guide (`ebook/ai-sul-lavoro-vero.md`, `src/pages/risorse.astro`, `src/pages/risorse/guida-workflow-ai.astro`, `tests/e2e/guide.spec.ts`)
- **s10-stack-finder** [P10, medium]: Build the deterministic AI Stack Finder with a sourced catalog (`src/components/stack-finder/`, `src/lib/stack-finder/`, `src/data/models/`, `src/pages/strumenti/stack-ai.astro`, `tests/unit/stack-finder.spec.ts`)

## Diff Stat vs Base
```text
.github/workflows/ci.yml              |   20 +
 .gitignore                            |    4 +
 .loops/.gitignore                     |    3 +
 .loops/BRIEF.md                       |   69 +
 .loops/GOAL.md                        |   40 +
 .loops/MEMORY.md                      |   23 +
 .loops/config.json                    |   22 +
 .loops/queue.json                     |  497 +++
 .loops/research/claims-registry.json  |  136 +
 .loops/research/copy-direction.md     |  361 ++
 .loops/research/design-system.md      |  106 +
 .loops/research/ia-wireframes.md      |  180 +
 .loops/research/legacy-audit.md       |   85 +
 .loops/research/market-synthesis.md   |   72 +
 .loops/research/offer-ladder.md       |   75 +
 .loops/research/proof-notes.md        |   40 +
 api/checkout.js                       |    4 +-
 api/download.js                       |    4 +-
 astro.config.mjs                      |   11 +
 package-lock.json                     | 6584 ++++++++++++++++++++++++++++++++-
 package.json                          |   23 +-
 playwright.config.ts                  |   18 +
 scripts/serve-dist.mjs                |   67 +
 src/components/Footer.astro           |  120 +
 src/components/Header.astro           |  254 ++
 src/components/ui/Button.astro        |   75 +
 src/components/ui/CtaBand.astro       |   75 +
 src/components/ui/CtaNote.astro       |   32 +
 src/components/ui/Disclosure.astro    |   76 +
 src/components/ui/FounderBlock.astro  |   67 +
 src/components/ui/Hero.astro          |   68 +
 src/components/ui/OfferRow.astro      |   80 +
 src/components/ui/PriceStrip.astro    |   32 +
 src/components/ui/PriceTable.astro    |  110 +
 src/components/ui/ProofLine.astro     |   30 +
 src/components/ui/SectionHeader.astro |   40 +
 src/components/ui/StepList.astro      |   68 +
 src/env.d.ts                          |    1 +
 src/layouts/Base.astro                |  102 +
 src/pages/404.astro                   |   28 +
 src/pages/ai-privata-locale.astro     |  111 +
 src/pages/contatti.astro              |  226 ++
 src/pages/diagnosi-ai.astro           |  202 +
 src/pages/index.astro                 |  466 +++
 src/pages/workflow-ai.astro           |  156 +
 src/styles/base.css                   |  194 +
 src/styles/tokens.css                 |   47 +
 tests/e2e/conversion.spec.ts          |   99 +
 tests/e2e/shell.spec.ts               |   57 +
 tests/setup.ts                        |    2 +
 tsconfig.json                         |   10 +
 vitest.config.ts                      |   11 +
 52 files changed, 11094 insertions(+), 189 deletions(-)
```
