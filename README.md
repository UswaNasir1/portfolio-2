# Uswa Nasir — Portfolio

Personal portfolio for **Uswa Nasir**, Full Stack Software Engineer in Turku, Finland.  
Live site: [https://uswanasir.com](https://uswanasir.com)

Built with **Next.js (App Router)**, TypeScript, Tailwind CSS. Pages are **statically generated** so content is readable with JavaScript disabled.

## Stack

- Next.js 15 + React 19 + TypeScript (strict)
- Tailwind CSS (A11 light design system)
- `next/font`: Bricolage Grotesque + Inter
- EmailJS for the contact form (same service as before)
- Deploy: Vercel (recommended) or Netlify

## Setup

```bash
npm install
cp .env.example .env.local
# fill NEXT_PUBLIC_EMAILJS_* values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local development |
| `npm run build` | Production SSG build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier |

## Environment variables

Copy `.env.example` → `.env.local` (never commit `.env` / `.env.local`).

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | Contact form template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `NEXT_PUBLIC_SITE_URL` | Optional; defaults to `https://uswanasir.com` |

These map 1:1 from the old CRA `REACT_APP_EMAILJS_*` values. Payload fields are unchanged: `from_name`, `from_email`, `subject`, `message`, `timestamp`, `page_url`.

## Editing content

All copy lives in **`src/data/content.ts`**. Components only render that data. Update experience, skills, achievements, etc. there, then rebuild.

## Design tokens

Defined as CSS variables in `src/app/globals.css` and Tailwind theme:

- Ground `#F6F5F1`, Surface `#FFFFFF`, Ink `#1C1B1A`, Muted `#5E5B55`
- Accent orange `#E85D3F` (always use **ink** text on orange, never white)
- Accent yellow `#FFE45E`

## Deploy

### Vercel (recommended)

1. Push the `redesign` branch (or merge to `main`).
2. Import the repo in [vercel.com](https://vercel.com).
3. Add the `NEXT_PUBLIC_EMAILJS_*` env vars.
4. Framework preset: Next.js. Build: `npm run build`.
5. Assign custom domain `uswanasir.com` (+ `www`).

### Netlify

This repo includes `netlify.toml` that sets:
- Build command: `npm run build`
- Publish directory: `.next`
- Plugin: `@netlify/plugin-nextjs`

Set the same `NEXT_PUBLIC_EMAILJS_*` env vars in Site settings → Environment variables.  
If the Netlify UI still shows publish directory `build` (old CRA setting), the `netlify.toml` file overrides it.

### Domain / DNS (canonical)

**Canonical domain:** `https://uswanasir.com`

If you still own `uswa.dev` (or any other domain):

1. In DNS, point that domain to the same host (Vercel/Netlify).
2. In the host dashboard, add the domain and enable a **permanent 301 redirect** to `https://uswanasir.com`.
3. Do not serve duplicate content on both hosts.

Documented also in `AUDIT.md` (H4).

## SEO checklist (after deploy)

1. [Google Search Console](https://search.google.com/search-console) — add `uswanasir.com`, verify, submit `https://uswanasir.com/sitemap.xml`.
2. [Bing Webmaster Tools](https://www.bing.com/webmasters) — same sitemap.
3. [Rich Results Test](https://search.google.com/test/rich-results) — Person / WebSite JSON-LD.
4. LinkedIn share preview — paste `https://uswanasir.com` (or re-add Featured link to refresh cache).
5. Facebook Sharing Debugger / Twitter Card Validator for OG image.
6. Update LinkedIn headline to:  
   `Full Stack Software Engineer | TypeScript, React, Node.js, NestJS | Turku, Finland`
7. Put `https://uswanasir.com` on LinkedIn and GitHub profile websites.

## Certificates

Dean’s List and hackathon certificates currently open as Google Drive links from the Education and Achievements sections. Prefer self-hosting the PDFs later under `public/certificates/` and updating the URLs in `src/data/content.ts`.

## Audit

See **`AUDIT.md`** for the pre-redesign issue list, fix status, and the **Follow-up** section.

## License

Private portfolio site. All rights reserved.
