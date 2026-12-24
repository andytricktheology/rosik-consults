# Build & Deploy

This is an [Astro](https://astro.build) static site — no WordPress, no PHP, no theme/plugin dependency.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist
npm run preview    # preview the production build
```

## Deploy to Cloudflare Pages

### Option A — Git integration (recommended)

1. Push this folder to a GitHub/GitLab repository.
2. In the Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Deploy command:** *(leave blank — Pages projects have no deploy command; do NOT add `wrangler deploy` here)*
   - **Node version:** the `.node-version` file in the repo pins the build to Node 22 (Astro 7 requires Node ≥ 22.23.4 — do NOT set a `NODE_VERSION` variable below 22; if one is already set in the dashboard, delete it or set it to `22`)

   > [!IMPORTANT]
   > The repo root contains `wrangler.jsonc` for **local** `wrangler pages dev` only. It must NOT run in the Pages build — that only happens if `npx wrangler deploy` is set as the Deploy command. Keep the Deploy command field empty; the `functions/` folder (the refer-a-debt form handler) is deployed automatically with the site.
4. In **Settings → Functions → Bindings** add the variables listed in [FORM-SETUP.md](./FORM-SETUP.md).
5. Add the custom domain `rosikconsultsltd.com`.

### Option B — Direct upload with Wrangler

```bash
npm run build
npx wrangler pages deploy dist --project-name rosik-consults
```

## What lives where

| Path | Purpose |
| --- | --- |
| `src/pages/` | Every route (mirrors the old WordPress permalinks exactly) |
| `src/components/` | Header, Footer, HeroSlider, CtaBand, PageHero, Icon |
| `src/data/site.ts` | All content, nav, slides, stats, services, posts in one place |
| `src/styles/global.css` | Design system: brand palette, typography, animations |
| `public/images/` | 24 original brand & editorial images pulled from the old site |
| `public/docs/` | `ways-of-enforcing-court-judgement.pdf` (original, byte-identical) |
| `functions/api/refer-a-debt.ts` | Cloudflare Pages Function → emails the form to info@rosikconsultsltd.com |
| `public/_redirects` | 301s for legacy WordPress URLs |
| `.node-version` | Pins the Cloudflare Pages build to Node 22 (Astro 7 requires Node ≥ 22.23.4) |

## Notes / follow-ups

- **Videos:** both original MP4s (`Rosikconsultslimited-Video.mp4`, `WhatsApp-Video-2025-03-16-at-10.07.30-AM.mp4`) return **HTTP 404** on the WordPress server, so the `/videos/` page shows styled placeholders. Re-upload the MP4s to `public/videos/` (or Cloudflare Stream / YouTube) and swap the placeholder blocks.
- **Executive Director portrait:** the WordPress upload 404s; the copy in `public/images/director-rosabella.jpg` was sourced from the surviving `slider7` original.
- **Privacy Policy / Terms:** placeholder pages exist at `/privacy-policy/` and `/terms-and-conditions/` — replace the starter copy with the official text.
- **Social links:** all four icons still point to `#` (as they did on the WordPress site). Add the real profile URLs in `src/data/site.ts`.
