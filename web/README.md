# Casavera Interiors — Website

Premium Astro + React + Tailwind website for Casavera Interiors (Dubai): interior design,
architecture, turnkey fit-out and bespoke furniture.

- **Stack:** Astro 7 (static output), React 19 (islands), Tailwind CSS 4, Framer Motion
- **Live:** production deploys on Vercel from this repo (`npm run build` → `dist/`)

## Quick start

```bash
npm install
npm run dev      # local dev at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Node 22+ required (`engines` in `package.json`).

## Project structure

```
src/
  pages/        # Routes: index (3D landing), about, work, services, sectors, journal, contact, studio
  components/
    CinematicVideoHero.astro   # Reusable dual-video hero (about / work / services) — NOT the landing
    react/                     # Interactive islands: FrameSequenceCanvas, ScrollProgress, TiltCard, Magnetic, ChapterDots
  data/         # ALL editable content: site.ts, services.ts, projects.ts, sectors.ts, journal.ts
  layouts/      # Layout.astro (SEO, header/footer, theme)
  styles/       # global.css + theme tokens (light/dark via [data-theme])
public/
  videos/       # cinematic-arch-a.mp4 + cinematic-arch-b.mp4 (hero backgrounds)
  images/       # 3D scroll frames (frames_*, desktop*) + content imagery
```

## Editing content (no code needed)

- **Services / projects / sectors / journal:** edit the matching file in `src/data/`.
  Slugs in data drive the URLs (`/services/[slug]`, `/work/[slug]`), so keep slugs stable.
- **Phone, email, areas, process, testimonials:** `src/data/site.ts`.
- **Hero videos:** replace `public/videos/cinematic-arch-a.mp4` / `-b.mp4` (keep filenames).
  Used only on about / work / services pages via `CinematicVideoHero.astro`.
- **Landing 3D frames:** `public/images/frames_*` — referenced in `src/pages/index.astro`.
  Do not attach the MP4 heroes to the landing page (by design).

## Themes

Light/dark toggle flips `html[data-theme]`. The cinematic video heroes are fixed-dark
islands (identical in both modes) — see `CinematicVideoHero.astro`.

## Deploy

Vercel auto-detects Astro: build `npm run build`, output `dist/`. No environment
variables required. See `HANDOVER.md` for the client transfer checklist.
