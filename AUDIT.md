# Portfolio Audit — Uswa Nasir (uswanasir.com)

Audit date: 2026-12-06  
Repo: `UswaNasir1/portfolio-2` (CRA + CRACO, React 19, Tailwind, shadcn/ui)  
Live: https://uswanasir.com  
Branch for fix: `redesign`

Status legend: **OPEN** → will fix in redesign · **FIXED** → resolved on this branch · **WONTFIX** → intentional / out of scope · **MANUAL** → requires DNS/hosting/account action by Uswa

---

## Critical / High

| ID | Issue | Severity | Fix | Status |
|----|-------|----------|-----|--------|
| H1 | **CSR-only SPA.** With JS disabled, crawlers see only “You need to enable JavaScript to run this app.” No meaningful HTML body content. Biggest SEO blocker. | High | Migrate to **Next.js App Router with SSG** so the homepage is fully readable without JS. Verified: static HTML contains “Uswa Nasir” 31×, Zones LLC, Bayer Challenge, NestJS; no JS-required noscript wall. | FIXED |
| H2 | **Generic title:** `Uswa Nasir - Full Stack Developer` (<60 chars OK, but weak keywords). | High | Metadata API title: `Uswa Nasir \| Full Stack Software Engineer in Turku, Finland` | FIXED |
| H3 | **Generic meta description:** `My personal portfolio website` — zero keywords, useless for SERP. | High | ~155-char description with TypeScript, React, Node.js, NestJS, Turku, Finland, remote. | FIXED |
| H4 | **No Open Graph / Twitter Card tags.** LinkedIn/social shares show a blank or poor preview. | High | Full OG + Twitter metadata + generated `opengraph-image` via `next/og` (1200×630). | FIXED |
| H5 | **No JSON-LD** (Person / WebSite). Missed rich-result opportunity for name searches. | High | Inject Person + WebSite JSON-LD in layout. | FIXED |
| H6 | **No `sitemap.xml` or `robots.txt`.** | High | Next.js `app/sitemap.ts` + `app/robots.ts`. | FIXED |
| H7 | **No canonical URL.** Old branding still uses **uswa.dev** in the header wordmark; live domain is uswanasir.com. Risk of split signals. | High | Canonical `https://uswanasir.com`. Wordmark → “Uswa Nasir”. Document permanent redirect from uswa.dev (and www) in README. | FIXED (code) / MANUAL (DNS) |
| H8 | **Incorrect / outdated content vs résumé & A11 design.** Experience labeled “Current” though last role ended Jun 2025; vague “Earlier” dates; education periods say “Foundation”; missing achievements section; skills incomplete vs real stack; fake phone `+1 (555) 010-2034`; wrong timezone “PT”. | High | Single typed `src/data/content.ts` matching approved A11 copy. No “Current” label. No phone. No résumé link. | FIXED |
| H9 | **`.env` committed to the repo** with EmailJS service/template/public keys. `.gitignore` ignores `.env.local` but **not** `.env`. | High | Stop tracking `.env`; add to `.gitignore`; ship `.env.example` with `NEXT_PUBLIC_EMAILJS_*`. Rotate keys if concerned (EmailJS public key is browser-exposed by design). | FIXED |
| H10 | **Massive unused dependency surface.** ~45 unused shadcn/ui components + Radix packages, axios, recharts, cmdk, embla, date-fns, react-router (single route), next-themes (dark-only site), @emergentbase/visual-edits, etc. Inflates install/build time and audit surface. | High | Fresh Next.js deps only: next, react, tailwind, @emailjs/browser, lucide-react, clsx/tailwind-merge. Drop CRA/CRACO/shadcn bulk. | FIXED |

---

## Medium

| ID | Issue | Severity | Fix | Status |
|----|-------|----------|-----|--------|
| M1 | **Render-blocking Google Fonts** (`fonts.googleapis.com` in HTML + CSS `@import` for Space Grotesk / Inter / JetBrains Mono). Causes FOIT/FOUT and CLS risk. | Medium | `next/font` self-host: Bricolage Grotesque (500/700) + Inter (400–600), `display: swap`. | FIXED |
| M2 | **No favicon set / web manifest** beyond a single SVG reference (`headericon.svg` — verify presence). | Medium | Favicon + apple-touch + `site.webmanifest` / Next metadata icons. | FIXED |
| M3 | **No Achievements / Recognition section** present in live site or mock data (Bayer Challenge, NaSCon, Women in Computing). | Medium | Add Achievements section per A11. | FIXED |
| M4 | **Contact form a11y gaps:** validation errors via toast only (not `aria-live`); no honeypot; unused lucide imports (`Phone`, `Twitter`, `Mail`). Form works via EmailJS when env set. | Medium | Restyle form; keep EmailJS send payload identical; add `aria-live` status; labels retained; optional honeypot that does not change EmailJS fields. | FIXED |
| M5 | **Visitor IP geolocation ping** (`visitorPing.js`) emails visitor IP/city/coords via EmailJS on page load. Privacy-invasive; may require consent under GDPR/ePrivacy. | Medium | **Removed** from redesign (treat as analytics requiring consent). Contact form EmailJS kept. | FIXED |
| M6 | **No skip-to-content link; weak focus styles; no `prefers-reduced-motion`.** Animations (marquee, ping, reveal) always on. | Medium | Skip link, visible `:focus-visible`, disable motion under reduced-motion. | FIXED |
| M7 | **Heading / landmark gaps.** One `h1` exists (good), but sections lack consistent `aria-labelledby`; nav is button-based (fine for SPA) but not semantic `<a href="#…">` for progressive enhancement. | Medium | Semantic `header`/`nav`/`main`/`section`/`footer` with `aria-labelledby`; in-page `<a href="#id">` links. | FIXED |
| M8 | **Design mismatch.** Live site is dark / burgundy / Space Grotesk “generic AI portfolio”. Approved A11 is light warm ground, orange/yellow accents, brand-first name. | Medium | Full visual rebuild to A11 design tokens. | FIXED |
| M9 | **README is stock CRA boilerplate.** No deploy, env, content-edit, or domain docs. | Medium | Rewrite README (setup, scripts, env, deploy, DNS redirects, post-deploy SEO checklist). | FIXED |
| M10 | **react-router-dom for a single `/` route** — unnecessary client router for a one-page site. | Medium | Remove; Next.js single page. | FIXED |
| M11 | **`uswa.dev` returns 500** when fetched; no verified permanent redirect to uswanasir.com. | Medium | Document DNS/hosting redirect steps; set hosting redirects if Netlify/Vercel owns the domain. | MANUAL |
| M12 | **npm audit / CRA dependency chain.** `react-scripts@5` pulls outdated webpack/babel tooling with known advisories. | Medium | Left CRA behind; Next.js 15. Remaining: Next-bundled `postcss` advisories (fix would force Next 16). Tracked as residual risk. | FIXED (CRA) / OPEN (Next postcss) |

---

## Low

| ID | Issue | Severity | Fix | Status |
|----|-------|----------|-----|--------|
| L1 | Hard-coded UI chrome mixed with content (section numbers, taglines in JSX). | Low | All copy in `content.ts`. | FIXED |
| L2 | Duplicate root `index.html` at repo root vs `public/index.html`. | Low | Remove CRA HTML files. | FIXED |
| L3 | Footer fallback `"Your Name"` if profile missing. | Low | Typed content, no fallback fluff. | FIXED |
| L4 | Unused `profile` import / dead icons in About & Contact. | Low | Clean components. | FIXED |
| L5 | No TypeScript. | Low | Strict TypeScript throughout. | FIXED |
| L6 | Contact form localStorage fallback when EmailJS unset — can hide misconfiguration in prod. | Low | Keep EmailJS; surface clear error if env missing; no silent “saved locally” in production UX. | FIXED |
| L7 | Phone field in mock (even if unused in Contact UI) — risk of accidental publish. | Low | Omit phone from content entirely. | FIXED |
| L8 | No ESLint/Prettier project standards aligned to Next. | Low | `eslint-config-next` + Prettier. | FIXED |

---

## Contact form (provider check)

- **Provider:** EmailJS (`@emailjs/browser`)
- **Config:** `REACT_APP_EMAILJS_SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY` (+ visitor template unused after redesign)
- **Payload fields:** `from_name`, `from_email`, `subject`, `message`, `timestamp`, `page_url`
- **Status:** Works when env vars are set. Not broken. Will be preserved with `NEXT_PUBLIC_EMAILJS_*` names for Next.js.
- **Assumption:** Same EmailJS service/template IDs continue to work after env rename; user must set vars in Vercel/Netlify dashboard.

---

## Domain / hosting assumptions

1. Canonical domain: **https://uswanasir.com** (no www preferred; redirect www → apex).
2. **uswa.dev** should 301 → https://uswanasir.com (owner must configure DNS + host redirects).
3. Git history mentions Netlify deploys; redesign targets **Vercel or Netlify** (documented both).

---

## Senior Associate metric assumption

Design mock shows metric **“4”** (apps). Spec asked to confirm against résumé; résumé not in repo. **Using label `Frontend refactor`** as instructed when unclear.

---

## Out of scope / not done by code alone

- Google Search Console / Bing verification & sitemap submit (**MANUAL**)
- LinkedIn Featured / headline / GitHub profile URL updates (**MANUAL**)
- DNS redirects for uswa.dev / www (**MANUAL**)
- EmailJS key rotation if desired (**MANUAL**)
- Lighthouse scores on production CDN (measured locally after build; production may differ)

---

## Fix plan (implementation order)

1. Write this audit ✓  
2. Scaffold Next.js (App Router) + TypeScript + Tailwind on `redesign`  
3. `src/data/content.ts` + A11 sections  
4. SEO (metadata, OG image, JSON-LD, sitemap, robots, icons)  
5. Port EmailJS contact form  
6. A11y + motion + README  
7. `npm run build` / lint / typecheck; commit; final report  

---

## Follow-up (CV accuracy + About layout) — 2026-12-06

Compared live `redesign` code to the follow-up brief. CV is source of truth. Design system unchanged.

| # | Area | Status before | Action |
|---|------|---------------|--------|
| 1 | About pillars + copy | **DIFFERS** — 3 generic pillar cards; heading “Systems that scale…” | Replace with 2-column layout: body copy + facts card (Based in / Studying / Core stack / Languages) |
| 2 | Education Dean’s List + certificates | **DIFFERS** — soft badge, no certificate links; honor/copy slightly off | Yellow badges + Certificate ↗ Drive links; CV wording |
| 3 | Achievements links | **DIFFERS** — Bayer card had no live/certificate links; missing “Live in production.” | Add BuildLess + Certificate links; keep NaSCon + WiC |
| 4 | Experience vs CV | **DIFFERS** — SE bullets incomplete; SAE metric was “Frontend refactor”; AE metric label thin | Align bullets/metrics to CV; SAE metric `↓` / “duplicated logic”; no “Current” |
| 5 | Unsupported claims / skills / gimmicks | **ALREADY OK** — no Terraform/Helm/JavaFX/Bootstrap/PHP/Postman/JUnit/LangChain; no résumé/phone; no Role 01/5 / PT clock / uswa.dev in UI; section numbers 01–06; “nearly 3 years” in hero | No content purge needed beyond experience wording |
| 6 | Contact form | **ALREADY OK** — EmailJS + fields + note + Send message | Leave unchanged |
| 7 | Domain | **ALREADY OK** in metadata/JSON-LD/sitemap/footer (`uswanasir.com`). README still *documents* uswa.dev→apex redirect (intentional) | Keep README redirect note |

### Still missing from CV (if present on CV but not on site)

- Exact company logos / employment letters (not requested for the page).
- Self-hosted certificate PDFs under `/public/certificates` (Drive links used for now; recommend later).
- Any CV items beyond the follow-up list were not added (no invented facts).

### Changed in this follow-up

- `src/data/content.ts` — about, achievements links, education certificates, experience bullets/metrics
- `src/components/About.tsx` — facts card layout
- `src/components/Education.tsx` — yellow badges + certificate links
- `src/components/Achievements.tsx` — external links with focus styles
- `README.md` — note to self-host certificate PDFs later

### Verification (follow-up)

- `npm run typecheck` — pass  
- `npm run lint` — pass (0 warnings)  
- `npm run build` — pass  
- Repo search: no pillars, résumé/phone, Terraform/Helm/etc., “Current”, or `uswa.dev` in `src/`  
- Lighthouse: re-run on deploy preview / production after merge (local Chrome Lighthouse not run in this pass)

