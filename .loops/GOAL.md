# Goal: arca-modernization

## North Star
Reposition arca-ai.it from a EUR 30 ebook funnel into Italy's productized AI operations consultancy for service firms (10-150 people): verified positioning, diagnostic-to-sprint-to-retainer offer ladder, modern static-first website with consented lead capture and attribution, and a human-gated GTM campaign kit — every public claim evidence-backed, every slice objectively verified.

## Done When (Objective Criteria)
- [ ] All slices in `.loops/queue.json` are `done` with passing verification.
- [ ] Baseline verification passes cleanly on the loop branch.
- [ ] Site live on the diagnostic-first offer: primary CTA books a qualification call; no EUR 30 purchase in the primary journey.
- [ ] Guide converted to a free lead magnet; legacy paid-download access preserved until owner approves retirement.
- [ ] Stack Finder ships with a sourced, dated catalog; every entry has source URL, assumptions, and last_verified_at; no unsourced rankings.
- [ ] Lead-to-attribution journey green in tests with mocked CRM; consent, validation, dedup, UTM capture verified; zero live sends.
- [ ] Every public claim maps to `.loops/research/claims-registry.json` with provenance and permission status.
- [ ] Zero serious axe violations; LCP < 2.5s, CLS < 0.1 on key pages.
- [ ] Owner go/no-go recorded at s13 before any DNS, production config, ad spend, or external outreach.

## Taste & Quality Bar (Non-Negotiable)
- Keep diffs tight, idiomatic, and reviewable—no drive-by rewrites outside slice scope.
- Never weaken, delete, or `.skip()` tests to make checks pass.
- Preserve existing behavior unless the slice explicitly specifies a behavior change.

## Locked Zones (Do Not Modify Without Human Approval)
- `.env` — live secrets; never read or write autonomously.
- `.env.local` — live secrets; never read or write autonomously.
- `logo.png` — brand asset; only replaced at the owner-approved design gate (s04).
- `index_superseded.html` — read-only legacy reference for copy salvage.
- `ebook/ai-sul-lavoro-vero.pdf` — paid-customer artifact; only replaced after the s09 lead-magnet gate and owner approval.

## Out of Scope
- France, English-first campaigns, or any domain migration.
- Building a general SaaS or hosted chatbot product.
- A paid model-catalog subscription before demand is proven.
- Regulated-sector targeting (legal/fiscal/notarial studios).
- Autonomous ad spend, outreach sending, scraping at scale, or client production changes.
- A custom CRM rebuild.
- Unsupported savings, compliance, benchmark, or client-result claims.
- Local/private AI as the default answer for every client.

## Baseline Verification Commands
- `node --check api/checkout.js && node --check api/download.js && node -e "require('stripe')"`
