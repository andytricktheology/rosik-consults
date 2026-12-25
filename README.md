# Build & Deploy

This is an [Astro](https://astro.build) static site — no WordPress, no PHP, no theme/plugin dependency.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist
npm run preview    # preview the production build
```

## Deploy to Cloudflare (Workers + static assets)

The Cloudflare project for this repo is a **Workers** project (git integration) — not a
Pages project. The build runs `npm run build` (Astro → `dist/`), then the deploy command
`npx wrangler deploy` reads `wrangler.jsonc`:

- `main: "src/worker.ts"` — the Worker entry that adds the legacy-URL 301s, the security
  headers, and the `/api/refer-a-debt` form endpoint
- `assets: { directory: "dist" }` — serves the static Astro build (unknown paths fall back
  to `404.html`)

### Option A — Git integration (recommended)

1. Push this folder to a GitHub/GitLab repository.
2. In the Cloudflare dashboard → **Workers & Pages** → your project (**Workers** type) →
   build settings:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Node version:** the `.node-version` file in the repo pins the build to Node 22
     (Astro 7 requires Node ≥ 22.23.4 — do NOT set a `NODE_VERSION` variable below 22;
     if one is already set in the dashboard, delete it or set it to `22`)

   > [!IMPORTANT]
   > `wrangler.jsonc` deploys the Worker **and** the static assets from `dist/` in one
   > step. This project type has no Pages-style settings: `public/_redirects` and
   > `public/_headers` are inert here — the same redirects/headers are implemented in
   > `src/worker.ts`.
3. In **Settings → Variables and Secrets** (on the Worker) add the variables listed in
   [FORM-SETUP.md](./FORM-SETUP.md).
4. Attach the custom domain `rosikconsultsltd.com` to the Worker.

### Option B — CLI deploy (from a machine with Cloudflare credentials)

```bash
npm run build
npx wrangler deploy
```

The `name` in `wrangler.jsonc` (`rosik-consults-limited`) must match the Worker's name in the
dashboard — otherwise the deploy updates a different Worker than the one your domain is
bound to.

## What lives where

| Path | Purpose |
| --- | --- |
| `src/pages/` | Every route (mirrors the old WordPress permalinks exactly) |
| `src/components/` | Header, Footer, HeroSlider, CtaBand, PageHero, Icon |
| `src/data/site.ts` | All content, nav, slides, stats, services, posts in one place |
| `src/styles/global.css` | Design system: brand palette, typography, animations |
| `public/images/` | 24 original brand & editorial images pulled from the old site |
| `public/docs/` | `ways-of-enforcing-court-judgement.pdf` (original, byte-identical) |
| `wrangler.jsonc` | Worker + static-assets config (read by `npx wrangler deploy`) |
| `src/worker.ts` | Worker entry: legacy 301s, security headers, form endpoint, static fall-through |
| `src/shared/refer-a-debt.ts` | Form handler logic (used by the Worker and by local dev) |
| `functions/api/refer-a-debt.ts` | Thin Astro Pages Function wrapper for `astro dev` only |
| `public/_redirects`, `public/_headers` | Reference for legacy 301s & headers — implemented in `src/worker.ts` |
| `.node-version` | Pins the Cloudflare build to Node 22 (Astro 7 requires Node ≥ 22.23.4) |

## Notes / follow-ups

- **Videos:** `Rosikconsultslimited-Video.mp4` (Awards) was re-encoded to 19.6 MB and lives in `public/videos/`, playing on the `/videos/` page. The second video (TV ad) is still a styled placeholder — re-upload that MP4 to `public/videos/` (or Cloudflare Stream / YouTube) and swap the placeholder block.
- **Executive Director portrait:** the WordPress upload 404s; the copy in `public/images/director-rosabella.jpg` was sourced from the surviving `slider7` original.
- **Privacy Policy / Terms:** placeholder pages exist at `/privacy-policy/` and `/terms-and-conditions/` — replace the starter copy with the official text.
- **Social links:** all four icons still point to `#` (as they did on the WordPress site). Add the real profile URLs in `src/data/site.ts`.
