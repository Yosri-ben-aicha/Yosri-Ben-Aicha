# yosri-portfolio-v2

Personal portfolio of **Yosri Ben Aicha**, AI engineer (agentic systems, MCP, RAG).
Bilingual (English at `/`, French at `/fr`), statically prerendered, deployed on Vercel.

- **Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4
- **Pages:** `/` · `/work` · `/about` · `/contact` · `/privacy` · `/colophon` (and the same under `/fr`)
- **Server code:** only `POST /api/contact`. Everything else is static HTML.
- **Lighthouse (mobile, throttled, local prod build):** Performance 96–98 · Accessibility 100 · Best Practices 100 · SEO 100, in light and dark mode.

---

## Local development

Requires Node.js ≥ 20.9.

```bash
npm install
npm run dev          # http://localhost:3000 (draft projects are visible here)
npm run build        # production build (drafts are hidden)
npm start            # serve the production build
```

Quality gates:

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint (next/core-web-vitals + typescript)
npm run format       # Prettier (+ Tailwind class sorting)
npm run check        # typecheck + lint + format:check + build
```

Copy `.env.example` to `.env.local` if you want to test the contact form with Resend locally.

---

## Editing content

All copy lives in typed files under [`content/`](content). Components never hardcode text.

| File                    | What it holds                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| `content/site.ts`       | Name, links, email, CV paths, availability line, footer slogan, per-page `<title>` + description     |
| `content/home.ts`       | Hero, stat callout, about teaser, work-grid heading, philosophy + approach, code-block captions, CTA |
| `content/experience.ts` | The four case studies (also used for the home cards) + `/work` headings                              |
| `content/projects.ts`   | "Selected projects" on `/work`                                                                       |
| `content/about.ts`      | Bio, timeline, skills, languages, certifications                                                     |
| `content/contact.ts`    | Contact page and form strings                                                                        |
| `content/legal.ts`      | Privacy notice and colophon                                                                          |
| `content/code.ts`       | The diff shown on the home page                                                                      |
| `content/ui.ts`         | Navigation and interface labels                                                                      |

Every string is an `L10n` pair: `{ en: "…", fr: "…" }`. TypeScript fails the build if a
translation is missing.

**Drafts.** A project with `draft: true` is shown in `npm run dev` with a dashed border and
a "Draft" badge, and is left out of production builds. Fill in the missing facts, then
remove `draft: true`.

**Add an experience.** Append an object to `experience` in `content/experience.ts`. The
`id` becomes the `/work#id` anchor, and the home grid and the "Jump to" list pick it up
automatically.

**English CV.** Put the file at `public/cv/yosri-ben-aicha-cv-en.pdf` and set `site.cv.en`
in `content/site.ts`. The download links appear on `/contact` and `/about`.

**Portrait.** `public/portrait.jpg` (4:5, about 900 px wide is plenty). `next/image` serves
AVIF/WebP at the right size.

---

## How it is built

### i18n without a proxy

`app/(en)/layout.tsx` and `app/fr/layout.tsx` are two **root layouts**, so each language
gets the right `<html lang>` with fully static pages and no proxy or middleware. Each route
file is a few lines that render a shared view from `components/views/*` with a `locale`
prop. The `EN | FR` switch links to the same page in the other language, which is a full
page load because it crosses root layouts. URLs that match neither tree are handled by
`app/global-not-found.tsx` (`experimental.globalNotFound`).

Every page declares `canonical` plus `hreflang` alternates (`en`, `fr`, `x-default`), and
`sitemap.xml` lists both languages.

### Design tokens

Defined once in [`app/globals.css`](app/globals.css) (`@theme`). The palette, type scale,
radii and motion were measured from the reference site's CSS, and every text/background
pair used on the site was checked for WCAG AA contrast (all ≥ 4.5:1), in both modes.

Sections don't sit on flat bands: each one has a vertical gradient (`bg-spine-*`
utilities: cream → olive mist → peach → olive → cream on the home page) that starts where
the previous one ends, so the page reads as one continuous surface. The header is fixed
and sits on a soft fade, so those gradients run underneath it.

| Token                                | Value                                                           |
| ------------------------------------ | --------------------------------------------------------------- |
| `bg` / `paper` / `card`              | `#faf6ee` / `#f3ecdd` / `#fffdf8`                               |
| `ink` / `ink-2` / `ink-3`            | `#1a1c13` / `#272a1e` / `#3d422c`                               |
| `accent` (labels only)               | `#6b2a11`                                                       |
| `diff-add` / `diff-del` / `diff-ctx` | `#00722a` / `#b32322` / `#6b6961`                               |
| Fonts                                | Geist + Geist Mono via `next/font` (self-hosted)                |
| `text-display-xl`                    | `clamp(2.6rem, 6vw, 5.5rem)` / 1.05 / −0.02em                   |
| `text-display-l`                     | `clamp(2rem, 4vw, 3.8rem)` / 1.1                                |
| `text-label`                         | Mono, 0.8125rem, uppercase, +0.12em                             |
| Radius                               | 20 px, 24 px from 768 px up                                     |
| Layout                               | max width 1400 px, gutters 16 / 24 / 40 px                      |
| Dark mode                            | `#07090f` / `#0d1117` surfaces, `#f2efe9` ink, `#9dbfe3` accent |

### Light / dark mode

The switch in the header sets `data-mode="dark"` on `<html>`; dark values are CSS
variable overrides in `globals.css` (`:root[data-mode="dark"]`), so components only use
tokens (`bg-bg`, `text-ink`, …) plus the `dark:` variant where a shape changes.
A tiny inline script in each root layout's `<head>` ([`lib/theme.ts`](lib/theme.ts))
applies the mode before the first paint: a saved choice (`localStorage`) wins, otherwise
the OS setting is used and followed live. No cookie, pages stay fully static.

### Motion

Motion is limited to: the typed prompt line, hero details fading in, sections revealing on
scroll, and arrows nudging on hover. The scroll reveal uses CSS scroll-driven animations
(`animation-timeline: view()`), so it needs no JavaScript and content is never hidden where
those animations aren't supported. Everything is gated by
`prefers-reduced-motion: no-preference`.

### Contact form

`components/contact/ContactForm.tsx` → `app/api/contact/route.ts`

- Works without JavaScript: a plain form post redirects back to `/contact#form-sent` (or
  `#form-error`, etc.), and the message is shown with CSS `:target`.
- With JavaScript it posts JSON and shows the result inline (`role="status"`).
- **Honeypot** field `website`: bots that fill it get a fake success.
- **Rate limit:** 5 messages per 10 minutes per IP, held in memory. This is best-effort on
  serverless (each warm instance keeps its own counter). If spam ever becomes a problem,
  move it to Vercel KV or Upstash.
- Cross-origin posts are rejected (`Origin` must match the host).
- **Sending:** uses the Resend HTTP API (no SDK) when `RESEND_API_KEY` and
  `CONTACT_FROM_EMAIL` are set. Without them the API answers `503` and the browser opens
  the visitor's mail client with the message pre-filled, so the form keeps working with no
  setup.

| Variable               | Purpose                                                                    |
| ---------------------- | -------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, no trailing slash (canonical URLs, OG images, sitemap)   |
| `RESEND_API_KEY`       | Resend API key (optional)                                                  |
| `CONTACT_FROM_EMAIL`   | e.g. `Portfolio <contact@your-domain.com>`, on a domain verified in Resend |
| `CONTACT_TO_EMAIL`     | Where messages arrive (defaults to the email in `content/site.ts`)         |

### SEO & sharing

- Per-route `metadata` (title, description, canonical, hreflang, OpenGraph, Twitter card).
- Per-route OpenGraph image (`opengraph-image.tsx` → `lib/og.tsx`), rendered **at build
  time** with the vendored Geist TTFs in `assets/fonts` (SIL OFL 1.1).
- `app/icon.svg`, `app/apple-icon.tsx`, `app/sitemap.ts`, `app/robots.ts`.

---

## Deploy (Vercel)

```bash
npm i -g vercel          # or prefix the commands below with npx
vercel login
vercel link              # create or link the Vercel project (framework: Next.js)

# environment variables (Production; repeat with "preview" if you want them there too)
vercel env add NEXT_PUBLIC_SITE_URL production    # e.g. https://yosribenaicha.dev
vercel env add RESEND_API_KEY production          # optional
vercel env add CONTACT_FROM_EMAIL production      # optional
vercel env add CONTACT_TO_EMAIL production        # optional

vercel                   # preview deployment
vercel --prod            # production deployment
```

`vercel.json` pins functions (the contact route) to **`cdg1` (Paris)**, so form data is
processed in the EU.

Pushing the repo to GitHub and importing it at <https://vercel.com/new> works too: every
push to `main` then deploys to production and every PR gets a preview URL.

### Custom domain

1. Vercel → Project → **Settings → Domains → Add** (or `vercel domains add your-domain.com`).
2. At your registrar, create the DNS records Vercel shows. Usually that is an `A` record
   for the apex pointing to `76.76.21.21` and a `CNAME` for `www` pointing to
   `cname.vercel-dns.com`, but use the exact values from the dashboard.
3. Pick one canonical host (apex or `www`) and let Vercel redirect the other one.
4. Set `NEXT_PUBLIC_SITE_URL` to that canonical origin and redeploy, so canonical URLs,
   the sitemap and OG images use the real domain.
5. For the contact form, verify the same domain in Resend (it gives you SPF/DKIM records)
   and use an address on it for `CONTACT_FROM_EMAIL`.

---

## Credits

Layout, section rhythm and terminal-style motifs are inspired by
[akshaydongare.com](https://akshaydongare.com). All copy, the `[ YB ]` monogram, the code
and the content are original. Geist and Geist Mono are © The Geist Project Authors, SIL
Open Font License 1.1 (`assets/fonts/OFL.txt`).
