# Tanroj Billing — Xbox 360 Dashboard Portfolio

An Xbox 360 (NXE-era) dashboard-inspired personal portfolio, built with Next.js 14,
TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Controls

- **← / →** (or the LB / RB buttons): switch dashboard channels
- **Click a channel name**: jump to it
- **Esc** (or the B button): back to home
- On the project shelf, ← / → move between projects while a cover has focus.
- Home tiles deep-link into their channels, just like the 360 dashboard.

## Structure

```
app/                 # Next.js App Router (layout, page, global styles)
components/
  dashboard/         # DashboardShell, BladeNav, GamertagBar, ContentTile, SkillTree
    channels/        # one file per channel: Home, Projects, Experience, About, Contact
  ui/                # GlowBackground, Icon
lib/                 # data.ts (resume content) + types.ts
public/              # static assets: resume.pdf, images/, demos/ (self-contained project demos)
```

## To personalize

All content lives in [`lib/data.ts`](lib/data.ts):

- Projects: the first entry in `projects` is featured on Home. Give a project an `image` for a
  screenshot cover, or just an `icon` for a plain one, and list its `links`.
- Photos and the resume live in `public/`; their paths are set at the top of `lib/data.ts`.

## Deploy (GitHub Pages)

The site is configured for static export to GitHub Pages.

1. Push to `main`. The [`Deploy to GitHub Pages`](.github/workflows/deploy.yml) workflow
   builds (`next build` → `out/`) and publishes automatically.
2. One-time setup: in the repo **Settings → Pages → Build and deployment → Source**,
   select **GitHub Actions**.

Live at `https://a-toj.github.io/TB_GameUIPortfolioWebsite/`.

Notes:
- `next.config.mjs` sets `basePath` to `/TB_GameUIPortfolioWebsite` in production (root in dev),
  so update `repo` there if the repository is renamed.
- `next build` produces a static `out/` — no Node server is needed at runtime.
