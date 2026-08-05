# Rui Min — Visual & UI Designer

Portfolio site for Toh Rui Min, a Visual and UI Designer based in Singapore.

Built with [Next.js 16](https://nextjs.org) (App Router), React 19, and Tailwind CSS 4. All pages prerender to static HTML.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  layout.tsx           Root layout
  page.tsx             Home
  globals.css          Tailwind + global styles
  SiteHeader.tsx       Nav with live local-time clock
  InteractiveShell.tsx Client-side page transitions / cursor
  HeroCanvas.tsx       Animated hero
  project-data.ts      Project content (single source of truth)
  work/[slug]/         Case study pages, generated from project-data.ts
  art/                 Art gallery
  certificates/        Certificates
public/                Static assets — images, fonts, favicon
```

To add or edit a case study, update `app/project-data.ts`. The routes under `app/work/[slug]/` are generated from it via `generateStaticParams`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Deploying

See [DOWNLOAD-README.md](./DOWNLOAD-README.md) for Vercel deployment steps.
