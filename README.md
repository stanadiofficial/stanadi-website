# STANADI — Luxury Video Production Website

Minimal, cinematic marketing site built with **Next.js 15**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**. Static export is configured for **Cloudflare Pages**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Static files are written to the `out/` directory (`output: "export"` in `next.config.ts`).

## Deploy to Cloudflare Pages

1. Push this repository to GitHub (or GitLab).
2. In Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. **Build settings:**
   - **Framework preset:** Next.js (Static HTML Export) or None
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Node.js version:** 20 or 22 (set in Environment variables as `NODE_VERSION=20`)
4. Deploy. Cloudflare will serve the static `out/` folder globally.

Optional: add a `_redirects` or `_headers` file under `public/` if you need SPA-style fallbacks (not required for this multi-page static export).

## Project structure

| Path | Purpose |
|------|---------|
| `src/app/` | App Router pages (Home, Portfolio, Services, About, Contact) |
| `src/components/` | Layout, sections, motion UI |
| `src/lib/content.ts` | Copy, nav, portfolio & services data |
| `next.config.ts` | Static export + image domains for Unsplash placeholders |

## Customize

- Replace placeholder images and copy in `src/lib/content.ts` and section components.
- Update contact email/phone in `siteConfig`.
- Wire the contact form to Formspree, Resend, or your API (currently client-side demo submit).

## Tech notes

- **Trailing slashes** enabled for consistent static hosting paths.
- **Images** use `unoptimized: true` for static export compatibility.
- **Fonts:** Geist (UI) + Cormorant Garamond (display headings).
