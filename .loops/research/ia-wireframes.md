# IA & Wireframes — s04 v2 (aligned with revised copy-direction)

**Research basis:** productized offer-page anatomy from the Dec 2026 scan — hero (unit of work + outcome) →
price strip → who it's for / not for → named deliverables → timeline with client time → scope limits → proof →
founder → FAQ → one next step. Section headings are plain labels, never punchlines.

## Site map

| Route | Purpose | Primary CTA |
|---|---|---|
| `/` | Positioning, problem, three offers, process, proof, transparent prices, founder, FAQ | Prenota una call |
| `/diagnosi-ai` | Paid diagnostic detail (€3.500/€5.000) | Prenota una call |
| `/workflow-ai` | Implementation sprint detail (€8.000–€20.000) | Prenota una call |
| `/ai-privata-locale` | Private/local AI when justified | Prenota una call |
| `/casi` | Anonymized Casa del Rattan case study (s08) | Prenota una call |
| `/contatti` | Qualification form + direct channels | Submit / book |
| `/risorse` | Free operational guide lead magnet (s09) | Email → download |
| `/strumenti/stack-ai` | AI Stack Finder tool (s10) | Optional email for report |
| `/grazie` | Post-submit thank-you with call CTA | Prenota una call |
| `/privacy`, `/cookie`, `/404` | Legal + error (s11/s13) | — |

**Nav (desktop):** Cosa fa Arca · Casi · Risorse · [Prenota una call].
**Mobile:** brand + hamburger; sticky bottom CTA «Prenota una call» on marketing pages (hidden when an input
has focus or on `/contatti`).
**Footer:** 3 columns desktop / stacked mobile: brand + one-liner / navigation / contacts + legal.

## Home — desktop wireframe (1440)

```
┌──────────────────────────────────────────────────────────────────────┐
│ ARCA     Cosa fa Arca   Casi   Risorse           [ Prenota call ]   │ sticky
├──────────────────────────────────────────────────────────────────────┤
│  eyebrow: Consulenza e implementazione AI · imprese di servizi 10–150 │
│  H1: Meno ore sulle attività ripetitive,                             │ display, 3 lines max
│      più capacità operativa.                                         │
│  sub: Arca progetta e implementa flussi di lavoro AI…                │ max 60ch
│  [ Prenota una call di 30 minuti ]   Cosa fa Arca ↓                  │
│  oppure scarica la guida operativa (gratis) →                       │
│  ── decorative outline "ARCA" background mark, aria-hidden ──────── │
├──────────────────────────────────────────────────────────────────────┤
│  PROOF LINE (single row, hairline top/bottom):                      │
│  Un sistema in produzione, usato ogni giorno da un importatore di   │
│  arredamento su misura (tre persone): … → Leggi il caso             │
├──────────────────────────────────────────────────────────────────────┤
│  COSA SUCCEDE, DI SOLITO                               (section 2)  │
│  intro paragraph (plain, no heading pun) + 4 bullet rows, hairlines │
├──────────────────────────────────────────────────────────────────────┤
│  COSA FA ARCA                                            (section 3)  │
│  three offer rows + retainer line, each: name · duration · price in │
│  a right column; description paragraph; → service page link         │
├──────────────────────────────────────────────────────────────────────┤
│  COME LAVORA ARCA                                      (section 4)  │
│  numbered list 1–5, each with title + 1–2 sentences:               │
│  call → diagnosi → proposta → sprint → consegna                     │
├──────────────────────────────────────────────────────────────────────┤
│  PER CHI È  /  PER CHI NON È                          (section 5)  │
│  two columns desktop; stacked mobile; plain lists                   │
├──────────────────────────────────────────────────────────────────────┤
│  UN CASO IN PRODUZIONE, DI CUI NON POSSO FARE IL NOME  (section 6)  │
│  2-col: narrative intro + link → /casi  |  5 bullet facts           │
├──────────────────────────────────────────────────────────────────────┤
│  PREZZI                                                 (section 7)  │
│  3-row table (cosa / prezzo / durata) + explanatory paragraph with  │
│  voucher note                                                         │
├──────────────────────────────────────────────────────────────────────┤
│  DOMANDE FREQUENTI                                      (section 8)  │
│  native <details> list, 8 items                                       │
├──────────────────────────────────────────────────────────────────────┤
│  CHI È ARCA                                             (section 9)  │
│  founder block: short real bio (owner-supplied) + optional photo    │
├──────────────────────────────────────────────────────────────────────┤
│  Parliamo del lavoro che ti pesa di più. + CTA band                  │
├──────────────────────────────────────────────────────────────────────┤
│  footer 3 cols                                                        │
└──────────────────────────────────────────────────────────────────────┘
```

## Home — mobile wireframe (390)

```
┌──────────────────────────────┐
│ ARCA                    ☰    │
│ eyebrow (wrap)               │
│ H1 (40–44px, 4–5 lines)      │
│ sub (17px)                   │
│ [ Prenota una call ] (full)  │
│ Cosa fa Arca ↓               │
│ guida operativa →            │
│ ── proof line stacked ──     │
│ ── sections stack 1 col ──  │
│ (offers: name/duration/price │
│  stacked; description; link) │
│ (steps numbered vertically)  │
│ (per chi è / non è stacked)  │
│ (pricing = stacked rows)     │
│ FAQ <details>                │
│ founder block                │
│ final CTA (full-width btn)   │
│ footer stacked               │
├──────────────────────────────┤
│   [ Prenota una call ]       │ sticky bottom bar, safe-area padded
└──────────────────────────────┘
```

## Other pages — section order (productized anatomy)

- **Diagnosi:** H1 → price strip (price · days · client time) → «Cosa ricevi» named artifacts → «Come si
  svolge» week 1 / week 2 → «Per chi è / per chi non è» → «Cosa non comprende» → «Prezzo e voucher» → FAQ (3)
  → CTA band.
- **Sprint:** H1 → price strip (from–to · weeks · weekly client time) → «Da dove si parte» (diagnostic first;
  credit term only if approved) → «Cosa comprende» → «Come si svolge» week-by-week + 30-day checkpoint (if
  approved) → «Controllo: l'AI propone, tu approvi» → «Cosa fa salire o scendere il prezzo» → «Cosa non
  comprende» → CTA band.
- **AI privata o locale:** H1 → «Quando ha senso» list → «Come si decide» → «Cosa facciamo» → proof block
  (CDRCRM generic facts) → CTA band.
- **Casi:** hero → chi sono / il problema / cosa abbiamo costruito / com'è fatto / dove è adesso → next-cases
  note → CTA.
- **Contatti:** H1 → 2-col: form left / «Cosa succede dopo» + direct channels right (mobile: form first).
- **Risorse:** hero → «Dentro la guida» list → email form → success state with download link.
- **Stack Finder:** hero → tool (spec below) → assumptions note → optional email capture after result.

## Conversion paths

1. **Organic SEO** → `/` → scroll (cosa fa Arca + caso + prezzi) → `/contatti` or calendar → lead event → CRM.
2. **Price search** → `/` «Prezzi» → service page → call.
3. **Guide** → `/risorse` → email → PDF → `/grazie` with call CTA → follow-up sequence (human-approved).
4. **Stack Finder** → `/strumenti/stack-ai` → result → optional email summary → nurture → call.
5. **Case-led** → `/casi` → `/contatti`.

Every lead carries `utm_*`, `page_path`, `referrer`, `lead_source`, and the initiating asset (`guide` |
`stack_finder` | `contact_form` | `calendar_click`).

## Stack Finder interaction spec (s10)

**Route:** `/strumenti/stack-ai` · **No email required to see the result.**

**Inputs (5 required questions + 1 optional, one screen with progressive groups, large tap targets):**

1. **Cosa deve fare l'AI?** single select: `scrivere` (bozze, email, documenti) · `riassumere` (sintesi,
   estrazione dati) · `ricerca` (analisi fonti) · `codice` (sviluppo, revisione) · `conversare` (assistente
   interno) · `altro`.
2. **Quanto sono sensibili i dati?** single select: `pubblici` · `interni` · `personali` · `riservati`.
3. **Su cosa lo farete girare?** single select: `mac_apple_silicon` · `mac_intel` · `windows_gpu` ·
   `windows_no_gpu` · `server_proprio` · `non_lo_so`.
4. **Quanta RAM?** single select: `8` · `16` · `24` · `32` · `64` · `oltre_64` · `non_lo_so`.
5. **Budget per l'AI?** single select: `solo_gratuito` · `piccolo` (≤ €50/mese) · `medio` (€50–300/mese) ·
   `non_è_un_vincolo`.
6. *(optional)* **Quante persone lo useranno?** `1–5` · `6–20` · `20+`.

**Deterministic engine:** `recommend(inputs, catalog)` — pure function, no network, no LLM. Tests cover every
branch. Rules order: data sensitivity gates deployment profile first → hardware/RAM gates what runs locally →
task tags pick candidates → budget filters → always returns at least one honest option or an explicit «con
questo hardware non basta, ecco cosa serve» message.

**Output card:**
- **Profilo consigliato:** one of `cloud_eu` · `cloud_eu_pseudoanonimizzato` · `privato_eu` ·
  `locale_workstation` · `locale_server` — with a 1-line reason tied to the sensitivity answer.
- **Candidati (2–4):** name, runtime, quantization, estimated memory need, «perché questo», source link,
  `last_verified_at`. No ranking adjectives without task evidence.
- **Assunzioni e limiti:** visible block — estimates from public specs; results vary with runtime and
  quantization; «provate sul vostro materiale prima di decidere».
- **Next step:** call CTA + optional email form «Ricevi il risultato via email».

**States:** initial · incomplete (submit disabled until Q1–Q5 answered) · result · no-fit message · email-sent
confirmation · error (generic, retryable). **Catalog data** lives in `src/data/models/` (mandatory
`source_url` + `last_verified_at`; build fails if missing).

## Component inventory (for s05/s06)

Header, Footer, MobileNav, StickyCta, Eyebrow, SectionHeader, EditorialRow, StepList, OfferRow, PriceStrip,
PriceTable, ProofLine, ProofList, Disclosure (FAQ `<details>`), CaseFact, FounderBlock, CtaBand, LeadForm,
FormField, ConsentCheckbox, ErrorText, Button (primary/ghost/gold), TextLink, Tag, FinderShell,
FinderQuestionGroup, FinderResultCard, CatalogBadge, LegalNote.

## Accessibility & responsive baseline

Breakpoints: 390 (base) / 720 (tablet) / 1080 (desktop) / 1440 (wide). Single column below 720. Tap targets
≥ 44px. Visible `:focus-visible` ring on all interactive elements. `<details>` FAQ keyboard-native. Stack
Finder is a native `<form>` with `<fieldset>/<legend>` radio groups. Reduced-motion respected globally. Price
tables become stacked definition rows on mobile. One `h1` per page. Decorative marks `aria-hidden="true"`.
