# Loop Memory: arca-modernization

> Bounded compounding memory across runs (target cap: < 6,000 chars).
> Edit/prune instead of turning this into a raw diary. Never store secrets.

## Invariants
- [2026-12-19] Both api/*.js files had invalid '#' comments — fixed pre-init (1c52072); checkout/download behavior is otherwise unverified against live Stripe and must not be live-tested.
- [2026-12-19] Node v24.24.0; repo is a static Vercel site + two serverless Stripe handlers; no framework, no tests existed at loop start.

## Working Patterns
- [2026-12-19] Copy register: third person ONLY (Arca/l'azienda/il team) — no io/noi/tu/voi; outcome-first heroes and service blocks; plain headings; concrete durations/prices/client-time; no punchlines, no epigrams, no brochure adjectives.
- [2026-12-19] COPY TASTE (owner, verbatim): slogan-style hero angles 'all suck and feel AI-written'. The approved register is the existing site voice: blunt, concrete, problem-first — 'ChatGPT aperto in un tab non e un processo', 'AI utile nei processi, non nelle slide'. No abstract nouns, no manifesto tone. s04 must draft in this register.

## Dead Ends (Do Not Repeat)
- [2026-12-19] Astro 7 dev/preview daemonize (the CLI process exits immediately), so Playwright webServer cannot launch them. Use node scripts/serve-dist.mjs as the foreground test server (serves dist/ with 404 fallback). Also directory index must set candidate=index.html or Content-Type falls back to octet-stream.
- [2026-12-19] WeirdMRR recon screens are prepared-not-wired, 0 tracked links, 0 live spend/revenue; do not reuse its TrustMRR/Gumroad low-ticket playbook for high-ticket B2B without adaptation.

## Recent Decisions
- [2026-12-19] Gate A APPROVED 2026-12-19: copy direction v4 (third person, outcome-first), IA/wireframes v2, design system v1 (navy/gold/paper editorial, Astro static + Stack Finder island). LOCKED hero: 'Meno ore sulle attività ripetitive, più capacità operativa.' Ownership line: 'Il controllo resta alle persone. Il sistema diventa dell'azienda.'
- [2026-12-19] Pricing APPROVED 2026-12-19: diagnostic EUR 3.500 flat (<=30 dip.) / EUR 5.000 flat (31-150), voucher-ceiling aligned; sprint EUR 8.000-20.000; retainer EUR 750-2.000/mo, optional by design.
- [2026-12-19] arca-backup docs/agents are raw inventory, not current truth; every legacy claim needs keep/revise/replace/retire verdict before public use.
- [2026-12-19] Offer ladder locked: free guide + free Stack Finder -> paid diagnostic -> implementation sprint -> retainer. Ebook EUR 30 checkout retired from primary path; legacy download preserved.
- [2026-12-19] Italy-first, Italian-language, service firms 10-150 people. France/English explicitly out of scope per owner.
