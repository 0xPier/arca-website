# Loop Brief: arca-modernization
Updated: 2026-12-19T13:53:31Z | Branch: `loop/arca-modernization` (base: `main`)

## Progress: 5/13 done | 0 in_progress | 0 blocked | 8 todo

## Completed Slices
- **s01-legacy-audit**: Audit legacy assets into a keep/revise/replace/retire matrix (`94f5396`) — Legacy audit: 30+ assets verdicted keep/revise/replace/retire with evidence; working-vs-claimed honesty register records WeirdMMM gaps, missing Notion adapter, unverified Stripe flow, CDRCRM as flagship proof
- **s02-market-offer**: Synthesize Italian market research into the offer ladder (`649fcf6`) — Market synthesis + offer ladder approved: two-tier voucher-aligned diagnostic EUR3.5k/5k, sprint EUR8-20k, retainer EUR750-2k/mo; hero copy routed to s04 in blunt non-slogan register
- **s03-claims-registry**: Build the public claims registry from real client evidence (`527dde7`) — Claims registry v1.1: CDRCRM confirmed LIVE, case ships anonymized, all 8 repo-verified proof points approved for generic public phrasing, anonymized-case slots pending owner artifacts, 3 claim classes excluded
- **s04-ia-copy-design**: Approve IA, copy direction, and design system (`758d3f5`) — Gate A approved: third-person outcome-first copy (hero locked), IA/wireframes v2 aligned to productized anatomy, navy/gold editorial design system; research-backed from 20+ live consultancies
- **s05-platform-oracle**: Scaffold Astro+TS platform and establish the verification oracle (`1cd9483`) — Astro 7 + TS6 + Vercel adapter scaffold with vitest/playwright configs, npm scripts and CI workflow; check/unit/build gates green

## Next Ready Slices
- **s06-site-shell** [P6, medium]: Build layouts, tokens, and shared UI shell (`src/layouts/Base.astro`, `src/styles/tokens.css`, `src/styles/base.css`, `src/components/ui/`, `src/components/Header.astro`, `src/components/Footer.astro`, `tests/e2e/shell.spec.ts`)

## Diff Stat vs Base
```text
.github/workflows/ci.yml             |   20 +
 .gitignore                           |    4 +
 .loops/.gitignore                    |    3 +
 .loops/BRIEF.md                      |   34 +
 .loops/GOAL.md                       |   40 +
 .loops/MEMORY.md                     |   22 +
 .loops/config.json                   |   22 +
 .loops/queue.json                    |  471 +++
 .loops/research/claims-registry.json |  136 +
 .loops/research/copy-direction.md    |  361 ++
 .loops/research/design-system.md     |  106 +
 .loops/research/ia-wireframes.md     |  180 +
 .loops/research/legacy-audit.md      |   85 +
 .loops/research/market-synthesis.md  |   72 +
 .loops/research/offer-ladder.md      |   75 +
 .loops/research/proof-notes.md       |   40 +
 api/checkout.js                      |    4 +-
 api/download.js                      |    4 +-
 astro.config.mjs                     |   11 +
 package-lock.json                    | 6564 +++++++++++++++++++++++++++++++++-
 package.json                         |   21 +-
 playwright.config.ts                 |   18 +
 src/env.d.ts                         |    1 +
 tests/setup.ts                       |    2 +
 tsconfig.json                        |   10 +
 vitest.config.ts                     |   10 +
 26 files changed, 8127 insertions(+), 189 deletions(-)
```
