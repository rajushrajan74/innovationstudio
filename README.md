# Innovations Architectural Studio website

A static website built with Astro 7, TypeScript and Tailwind CSS 4, deployed to Cloudflare Pages.

## Requirements

- Node.js 22.12 or newer (see `.nvmrc`)
- npm

## Commands

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm install`     | Install dependencies                                |
| `npm run dev`     | Local preview at http://localhost:4321              |
| `npm run build`   | Type-check, then build the static site into `dist/` |
| `npm run preview` | Serve the built `dist/` folder locally              |

## Where things live

| What                                        | Where                              |
| ------------------------------------------- | ---------------------------------- |
| Phone, email, WhatsApp, address, social     | `src/data/business.ts`             |
| Navigation links                            | `src/data/navigation.ts`           |
| Team / founder details (hidden while empty) | `src/data/team.ts`                 |
| Service pages (text, FAQs, benefits)        | `src/content/services/*.md`        |
| Projects                                    | `src/content/projects/*.md`        |
| Guides (articles)                           | `src/content/guides/*.md`          |
| Analytics, ads, Search Console IDs          | `src/data/marketing.ts`            |
| Kochi landing page                          | `src/pages/house-design-kochi.astro` |
| Marketing plan                              | `docs/DIGITAL-MARKETING-PLAN.md`   |
| Project images                              | `src/assets/projects/`             |
| Content schema (allowed fields)             | `src/content.config.ts`            |
| Colours, fonts, type scale                  | `src/styles/global.css`            |
| Security and cache headers                  | `public/_headers`                  |

See `CONTENT-GUIDE.md` for adding projects and editing text.

## Production domain

The domain is set with the `SITE_URL` environment variable, e.g. `https://www.example.com` (no trailing slash).
While it is unset, the build leaves out canonical URLs, `og:url`, absolute social images, breadcrumb
structured data and the sitemap, so a placeholder domain is never published.

## Deploying to Cloudflare Pages

This is a fully static site, so no Cloudflare adapter is needed.

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard go to **Workers & Pages → Create application → Pages → Import an existing Git repository** and pick the repository.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Under **Environment variables**, add `NODE_VERSION` = `22` and, once the domain is confirmed, `SITE_URL`.
5. Save and deploy. Every push to the main branch redeploys automatically.
6. Add the custom domain under the project's **Custom domains** tab.

Cloudflare now also offers Workers with static assets for new projects. Pages remains supported for
static sites; moving later only changes the hosting settings, not the site code.

## Technology decisions

- **Astro 7.4, static output.** Pages are plain HTML with very little JavaScript: the mobile menu, header
  scroll state, project filter and image viewer are small scripts, and everything works without them.
- **TypeScript 6** is pinned because `@astrojs/check` does not yet support TypeScript 7.
- **Fonts:** Cormorant Garamond (headings) and Manrope (body), self-hosted from Fontsource packages (SIL Open Font Licence).
- **Images:** Astro's image pipeline creates AVIF and WebP in several widths with explicit dimensions.
  The hero image loads eagerly with high fetch priority; the rest lazy-load.
- **Enquiry form opens WhatsApp.** It pre-fills a message and stores nothing, so no backend is needed.
  A server-side form (Cloudflare Pages Functions with Turnstile and an email service) remains optional.
- **Analytics are opt-in by config.** Nothing third-party loads until an ID is set in `src/data/marketing.ts`.
