# Legacy Asset Audit — arca-modernization s01

**Method.** Every asset from `arca-backup` (read via GitHub API, commit at HEAD of `main`), the current `arca-website` working tree, the local `CDRCRM` (Casa del Rattan) repository, and the `weirdmrr` repository was inspected directly. Verdicts: **KEEP** (reuse as-is), **REVISE** (salvage core, modernize), **REVIEW-BEFORE-REUSE** (pattern valid, contents unverified), **REPLACE** (rebuild from the asset's intent), **RETIRE** (remove from active use; preserve as reference). No capability is marked working below without direct evidence.

---

## Verdict Matrix

### Current website (`arca-website` @ `1c52072`)

| Asset | Verdict | Evidence | Modernization note |
|---|---|---|---|
| `index.html` (ebook funnel) | **REPLACE** | Single-purpose €30 PDF offer, `lang="it"`, Stripe CTA; wrong ICP and wrong offer for consulting positioning | Superseded by s07 conversion pages; salvage nothing structural — copy tone is the only reusable element |
| `index_superseded.html` | **KEEP (reference, locked)** | Full consulting homepage: diagnostic→pilot packages, method, local/private positioning, FAQ schema | Copy source for s07; Calendly link and pre-2026 claims must be re-verified before reuse |
| `api/checkout.js` + `api/download.js` | **RETIRE from primary path** | Fixed €30 Stripe Checkout; `#` comments were invalid JS (fixed pre-init, `1c52072`); behavior otherwise unverified against live Stripe | Preserve legacy paid-customer download until owner approves retirement (s09); do not live-test |
| `success.html` | **RETIRE with checkout** | Purchase-confirmation page wired to `session_id` download | Replaced by guide/lead capture thank-you flow (s11) |
| `ebook/ai-sul-lavoro-vero.md` | **REVISE** | Sound core method (trigger→input→passaggi→output→revisione; 7-day checklist) | s09: service-firm focus, lead-magnet framing, current model landscape |
| `ebook/ai-sul-lavoro-vero.pdf` | **RETIRE after s09 gate** (locked) | Paid-customer artifact | Only replaced after owner approval |
| `logo.png` | **KEEP pending design gate** (locked) | Current brand mark | Revisit at s04 only if owner wants a new identity |
| `package.json` | **REVISE** | Only `stripe` dep; no scripts/tests | s05 replaces with Astro+TS scaffold and full verification oracle |

### `arca-backup` strategy docs

| Asset | Verdict | Evidence | Modernization note |
|---|---|---|---|
| `docs/CANONICAL_POSITIONING.md` | **REVISE** | Consultancy-first stance correct; "Italian companies" too broad; local-AI-as-specialty stance still correct | Narrow to service firms 10–150; feeds s02 |
| `docs/OFFER_LADDER.md` | **REVISE** | Diagnostic→teaching→skills→config→retainer with EUR bands; teaching-first middle rung conflicts with locked diagnostic→sprint→retainer ladder | Teaching/skills/config fold INTO the sprint rung; bands are pre-2026 hypotheses, not prices |
| `docs/TEACHING_PROGRAM.md` | **REVISE & FOLD** | 6 practical modules tied to real client material; Module 6 (ownership) is the handover keystone | Becomes embedded sprint training; standalone teaching offer deferred |
| `docs/SKILLS_AND_CONFIGURATION.md` | **KEEP concept / REVISE framing** | "Skill = one repeatable job; configuration = the installed setup" is strong productization; sector example tables are concrete | Rename to sprint deliverables; add evaluation/observability to the 2026 delivery standard |
| `docs/DELIVERY_PLAYBOOK.md` | **KEEP** | Kickoff/audit/design/pilot/training/handoff/retainer checklists — directly reusable | Add baseline-metrics and evaluation-set steps |
| `docs/SALES_PROCESS.md` | **KEEP** | 11-stage pipeline with per-stage human approval rules | Wire to s11 CRM adapter |
| `docs/BUSINESS_AUTOMATION_MAP.md` | **KEEP** | Stage/trigger/agent/approval table is the right control plane | Refresh agent technology choices; keep "never automate" list verbatim |
| `docs/OUTREACH_SOP.md` | **KEEP** | No-PEC rule, 10-email cap, dry-run default, emergency stop | Feeds s12 outreach templates |
| `docs/AUTOMATION_RISK_REGISTER.md` | **KEEP** | Per-asset side-effects + guardrails | Extend with ad-spend and CRM rows |
| `docs/RETARGETING_SOURCING.md` | **REVISE** | Firmographic sourcing logic sound; public-source discipline sound | ICP now service firms 10–150 (was corporations + non-regulated studios); re-score `data/*.csv` before any use |
| `agents/internal/PIPELINE_WIRING.md` | **KEEP with caveat** | ICP scorer batch mode verified working per doc; **single-lead path needs Ollama; Notion adapter never built** | Notion integration remains an open thread — do not claim CRM automation exists |
| `ARCA_MASTER_v3.md`, `README.md`, `docs/MEMORY_BANK.md` | **KEEP (reference)** | Status as of April 25, 2026 refactor | Historical context only; superseded by this audit + s02 outputs |
| `docs/gig/*` (6 templates) | **KEEP** | Discovery script, diagnostic template, proposal, kickoff, training, retention — all short and operational | Direct inputs to s12 kit and sprint delivery docs |

### `arca-backup` agents & data

| Asset | Verdict | Evidence | Modernization note |
|---|---|---|---|
| `agents/client-facing/*.yaml` (12) | **REVIEW-BEFORE-REUSE** | Specs exist (personal assistant, draft, consultant, coordinator, billing, compliance, research, spreadsheet, presentation, meeting notes, pdf-editor); individual YAML contents not audited here | Read each before any client-facing use; treat as pattern library for sprint deliverables |
| `agents/internal/*.yaml` (9) | **KEEP AS PATTERNS** | Prospector, followup-tracker, consultancy-prep, proposal-writer, retention, data-scraper, db-maintainer, outreach-sender, icp-scorer; all carry human-approval-before-send rules | Roles map cleanly to the new pipeline; technology choices need refresh |
| `data/prospects_*.csv` | **REVIEW-BEFORE-REUSE** | Milano/Roma prospect lists from the pre-pivot ICP era | Possibly stale and possibly containing regulated-era targets; re-score and re-verify consent basis before any outreach |
| `outreach/send_safe.py` + `TEMPLATE.md` | **KEEP pattern / AUDIT CODE** | Dry-run default, `--send` gate, 10/run cap, logging, emergency stop | Security-audit the script before reuse in s12 |
| `pres/Arca_Showcase.pdf/.pptx` | **REVIEW** | Presentation assets exist | Verify currency against s03 claims registry before public use |
| `videos/*` (pipeline + professional) | **REVIEW** | Demo videos exist | Check for outdated tooling/claims before embedding |
| `archive/chat-app/` | **RETIRE (reference)** | Explicitly archived | Revive only if a hosted-product offer is ever approved — out of scope for this loop |

### Verified client work

| Asset | Verdict | Evidence | Modernization note |
|---|---|---|---|
| `CDRCRM` (Casa del Rattan hub) | **KEEP — primary proof asset** | README + PLAN.md: 3-person made-to-order furniture importer; process engine with versioned YAML definitions; four-eyes approval gate with policy table, hard floors, timeout=deny, earned autonomy; pseudonymization vault with leak-check blocking; AES-256-GCM + GCP KMS (EU); WhatsApp official Cloud API in shadow mode; 35 gate-scenario tests; EU-only hosting (Vercel fra1, Neon Frankfurt, R2 EU) | This is the flagship case study for s03/s08. Client name use requires owner confirmation of consent; metrics need owner-provided baselines |

### External projects (references, not dependencies)

| Asset | Verdict | Evidence | Modernization note |
|---|---|---|---|
| `weirdmrr` | **PARTIAL REUSE** | Own docs (RECON.md, USAGE.md) admit: recon screens prepared-not-wired, 0 tracked links, 0 live spend/revenue; money loop independent; pure builders + gates are real and tested (`pnpm test` passes per docs) | Reuse UTM/attribution conventions, gate design, package-builder patterns. Do NOT reuse TrustMRR/Gumroad low-ticket playbook for high-ticket B2B |
| `splash`, `Strata`, `fusion-api` | **KEEP as delivery references** | Public repos: Apple-silicon local inference engine; one-click local inference for consumer hardware; self-hostable multi-model fusion API | s10 Stack Finder catalog sources; verify current capabilities at catalog build time, cite repos + docs |
| `outreachr` | **REFERENCE only** | Investor fundraising CRM — different domain | No direct reuse; do not build a custom CRM anyway (out of scope) |

---

## Working vs. Claimed (honesty register)

1. **Stripe ebook checkout:** syntax repaired (`1c52072`), but end-to-end payment flow was never verified live in this loop. Treat as legacy-access-only until s09 retirement.
2. **WeirdMRR distribution engine:** screens prepared, not wired; no API routes for recon data; zero live spend or revenue. Do not describe it internally or externally as a functioning campaign machine.
3. **Arca Notion CRM adapter:** never built (PIPELINE_WIRING.md lists it as the remaining code task). The sales pipeline exists on paper, not in software.
4. **ICP scorer:** batch mode over CSVs is deterministic and reportedly working; single-lead mode needs an Ollama endpoint; Notion fields `Fit score`/`Tier` are recommendations, not installed schema.
5. **CDRCRM:** the repository shows a designed and implemented system with tests; "running in production with the client's team" must be confirmed by the owner before any public claim to that effect.
6. **Prospect CSVs:** stale-ICP risk — captured under the pre-pivot targeting. No outreach use without re-scoring.

## Reuse map → downstream slices

- **s02 (offer):** OFFER_LADDER + TEACHING_PROGRAM + SKILLS_AND_CONFIGURATION + CANONICAL_POSITIONING
- **s03 (claims):** CDRCRM README/PLAN + pres/videos (currency check) + this honesty register
- **s04 (IA/copy):** index_superseded.html copy + gig templates + delivery playbook language
- **s09 (guide):** ebook manuscript core method
- **s10 (Stack Finder):** splash/Strata/fusion-api as catalog references
- **s11 (pipeline):** SALES_PROCESS + BUSINESS_AUTOMATION_MAP + OUTREACH_SOP rules
- **s12 (campaign kit):** OUTREACH_SOP + send_safe.py pattern + WeirdMRR UTM/gate conventions
