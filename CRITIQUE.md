# Ruthless critique — uswanasir.com / redesign

**Scope:** Live site + `redesign` branch code.  
**Design language:** A11 (ground / surface / ink / orange+ink / yellow; Bricolage + Inter).  
**Truth source:** CV facts only. No invented numbers.  
**Rule:** Critique first; status updated as fixes land.

Severity: **H** high · **M** medium · **L** low

| ID | Section | What's wrong | Why it matters to a recruiter | Sev | Exact fix | Status |
|----|---------|--------------|-------------------------------|-----|-----------|--------|
| A1 | Hero / IA | Standalone **About** repeats hero paragraph + research + stack + location. Three ways to say the same thing. | Hiring managers bounce; they want scan, not essay. | H | Delete About section/nav/anchor; replace with 4-tile **At a glance** under hero. | FIXED |
| A2 | Nav / numbers | About was 01; Achievements 02… Contact 06. After About removal, numbering lies. | Looks unfinished / poorly maintained. | H | Renumber: Achievements 01 → Contact 05; nav without About. | FIXED |
| A3 | First impression | Primary CTA is fine (`Email me`) but secondary “See experience” is weak; design mock shows Resume — **no public CV URL in repo** and prior brief forbade résumé button. | Unclear primary ask if we invent Resume. | M | Keep `Email me` + `See experience`. Flag Resume under Needs decision. | DEFERRED |
| A4 | Hero copy | Orange chip “fast, reliable” is adjective marketing with no proof on the page. | Skeptical recruiters discount unsupported claims. | M | Keep visual (A11), treat as aspirational tag not metric; proof sits in stats/experience. | WONTFIX (design) |
| A5 | Hero / mobile | `clamp(64px, 15vw, 200px)` name can dominate first screen and push CTA below fold on 360px. | CTA not visible without scroll. | M | Slightly reduce mobile max via clamp floor/ceiling; keep brand-first. | FIXED |
| A6 | Sticky nav | Anchor targets sit under sticky header; no `scroll-padding` / `scroll-mt`. | “Broken” nav — section titles hidden. | H | `scroll-padding-top` + `scroll-mt` on sections. | FIXED |
| A7 | Skip link | Rendered **twice** (`layout.tsx` + `page.tsx`). | Confusing for keyboard/SR users. | M | Keep one SkipLink in layout only. | FIXED |
| B1 | Redundancy | Hero stats + About facts + Experience metrics all restate ~3 yrs / MSc / stack. | Noise. | H | Covered by A1 (At a glance replaces About). | FIXED |
| B2 | Order | Achievements before Experience is strong for this profile (hackathon win). | Good. | L | Keep order. | OK |
| C1 | Experience | Last SE bullet repeats “30%” already shown as the big metric. | Looks padded. | M | Drop % from bullet; keep deploy/ArgoCD fact. | FIXED |
| C2 | SAE metric | “↓ duplicated logic” is abstract; mock’s “10+ projects” is **not in CV**. | Weak scan signal; inventing 10+ would be a lie. | M | Keep CV-safe metric; clarify label. | FIXED (wording) |
| C3 | Skills chips | HTML, CSS, Cursor, Claude Code, GitHub Copilot read as tool clutter next to NestJS/K8s. | Dilutes senior signal. | M | Trim tool-y chips; keep stack skills. | FIXED |
| C4 | Spoken vs Languages | “Languages” = programming; “Spoken” = English/Finnish — good. IELTS appears only in Spoken (OK). | Fine. | L | Keep. | OK |
| C5 | WiC copy | “managed national-level events” — OK if CV says it; no invented count beyond 8 teams. | — | L | Keep. | OK |
| D1 | Orange text | Design mock sometimes uses white on orange; **spec requires ink on orange** (AA). | Contrast failures kill a11y scores. | H | Keep ink on orange everywhere. | OK |
| D2 | Card radii | Mostly `rounded-card` — consistent. | — | L | Keep. | OK |
| D3 | Line length | Hero subtitle can stretch wide on 1920px. | Harder reading. | L | `max-w-5xl` already; OK. | OK |
| E1 | Tap targets | Mobile menu button ~36px; nav text links thin. | Fail mobile a11y / fat-finger. | M | `min-h/w-11` menu; nav `py-2`. | FIXED |
| E2 | Focus | Present via `:focus-visible`. | — | L | Keep. | OK |
| E3 | Back to top | None. Long page. | Minor friction. | L | Add footer/top link. | FIXED |
| E4 | Reduced motion | CSS kills animations; ticker still duplicates content as `aria-hidden`. | Motion OK; content not in a11y tree. | M | Add screen-reader-only static ticker list. | FIXED |
| F1 | Experience tones | Dark → yellow → orange → white reads as seniority ladder — intentional. | Good. | L | Keep. | OK |
| F2 | Bullet length | SE bullets are long but factual. | Scannable enough with metric. | L | Minor trim on C1 only. | FIXED |
| G1 | Ticker a11y | Entire ticker `aria-hidden`; sighted users only. | SR users miss headline stack. | M | See E4. | FIXED |
| G2 | Chip overload | ~40+ chips. | Recruiter skims past. | M | See C3. | FIXED |
| H1 | Certificates | Drive links; not self-hosted. Must stay public. | Broken link = credibility hit. | M | Keep Drive URLs; README already notes self-host. Spot-check. | OK / MANUAL |
| H2 | Achievements links | BuildLess + Certificate present; good affordance. | — | L | Keep. | OK |
| H3 | Education badges | Yellow Dean’s List — good visibility after follow-up. | — | L | Keep. | OK |
| I1 | Contact autocomplete | Inputs lack `autoComplete`. | Browser fill fails; slower apply. | M | Add name/email/off appropriately. | FIXED |
| I2 | Contact honeypot | Present; EmailJS unchanged. | — | L | Keep. | OK |
| I3 | Phone | None — correct. | — | L | Keep. | OK |
| I4 | Response line | “really soon” is vague. | Soft trust. | L | Soften to “I aim to reply within 1–2 business days.” | FIXED |
| J1 | Overflow | Generally OK; watch At a glance 4-col on 360. | Horizontal scroll = amateur. | H | Stack 1→2→4 cols; no overflow. | FIXED |
| J2 | Mobile nav | Menu exists. | — | L | Improve tap (E1). | FIXED |
| K1 | npm audit | Next-bundled `postcss` advisories; fix forces Next 16. | Residual risk. | M | Document; don’t force-break Next 15. | OPEN |
| K2 | Lighthouse | Not re-measured with Chrome Lighthouse CLI in this environment. | Recruiter-facing quality bar. | H | Re-run on deploy preview / PageSpeed after merge. Local build + SSG verified. | MANUAL |
| L1 | Landmarks | header/main/footer/sections — good. | — | L | Keep. | OK |
| L2 | Duplicate skip | See A7. | — | M | FIXED | FIXED |
| M1 | SEO SSG | Next SSG; content in HTML. | — | L | Keep. | OK |
| M2 | Canonical / OG / JSON-LD | Present for uswanasir.com. | — | L | Keep. | OK |
| M3 | uswa.dev redirect | Documented; hosting MANUAL. | Split brand risk. | M | Already documented. | MANUAL |
| N1 | Dead About | After removal, delete component/data. | Dead code. | M | Delete `About.tsx` + `about` export. | FIXED |
| N2 | Content centralization | Good `content.ts`. | — | L | Keep. | OK |
| N3 | Secrets | `.env` gitignored; EmailJS public key in `.env.local` OK. | — | L | Keep. | OK |
| O1 | CSP | Missing Content-Security-Policy. | XSS surface. | M | Add cautious CSP allowing EmailJS + self. | FIXED |
| O2 | noopener | External links use noreferrer. | — | L | Keep. | OK |
| P1 | Template feel | Name-first hero + colored cards is distinctive enough if About noise gone. | — | M | A1 fixes. | FIXED |
| P2 | Ticker distraction | Continuous marquee without reduced-motion already off; still decorative. | — | L | Keep + SR text. | FIXED |

## Needs my decision

1. **Resume / CV button** — Design mock shows “Resume”. Prior brief forbade résumé on site and no public PDF URL is in repo. **Kept Email me.** Provide a public CV URL if you want Resume.
2. **Hero badge wording** — Mock: “Open to new roles · Remote / Hybrid”. Current: “Available for new work · Turku, Finland · Remote”. **Kept current** (includes Turku). Switch if you prefer mock copy.
3. **Spoken: Urdu** — Mock shows Urdu; CV list you gave does not. **Not added.**
4. **SAE “10+ projects”** — Mock only; not in CV. **Not used.**

## CV facts locked (do not invent beyond)

Nearly 3 years · 4 production apps · 30% faster deployments · 400+ Cypress · 150+ PostgreSQL extensions · Dean’s List Honors 2026 (MSc) · Dean’s List 3 semesters (BSc) · 1st Bayer/BuildLess 2026 · 3rd NaSCon 2023 · WiC lead, 8 teams · English IELTS 8.0 · Finnish basic.

---

## Final report (deep-dive)

### What changed
- Removed About; added **At a glance** (NOW / RESEARCHING / PREVIOUSLY / OPEN TO).
- Nav + section numbers: Achievements 01 → Contact 05.
- Sticky-nav scroll offset; single skip link; 44px tap targets; back-to-top.
- Trimmed skill fluff chips; SR-only ticker text; CSP header; contact autocomplete + clearer reply note.
- SE experience: removed duplicate 30% from bullet; SAE label clarified.

### Verification
- `npm run typecheck` — pass  
- `npm run lint` — pass (0 warnings)  
- `npm run build` — pass (after clearing stale `.next`)  
- JS-disabled: SSG HTML still contains name, experience, achievements (Next static)  
- Lighthouse mobile 95+: **not run here** — run on Netlify preview / PageSpeed Insights after deploy  

### Before / after Lighthouse
| | Before | After |
|--|--------|-------|
| Performance / A11y / BP / SEO | Not captured this session | **Re-measure on deploy** |

### Remaining risks
- Next-bundled postcss advisories (Next 16 to fully clear).  
- Drive certificate links (public sharing must stay on).  
- uswa.dev → uswanasir.com DNS redirect still MANUAL.  
- Resume button not added (needs your URL).
