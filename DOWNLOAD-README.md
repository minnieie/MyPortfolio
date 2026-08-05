# Rui Min Portfolio — Deploying to Vercel

A Next.js 16 (App Router) site. Every page prerenders to static HTML, so it runs on Vercel's free tier with no configuration.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

### Option A — GitHub (recommended, gives you auto-deploy on every push)

1. Create a new empty repo on GitHub.
2. In this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```

3. Go to https://vercel.com/new, import the repo, and click **Deploy**.

Vercel auto-detects Next.js. Leave every field on its default — no build command, output directory, or environment variables to set.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

## Custom domain

Vercel dashboard → your project → **Settings → Domains** → add your domain, then point its DNS at Vercel per the instructions shown.

## Notes

This project was originally exported from ChatGPT Sites and built for Cloudflare Workers via `vinext`. It has been converted to a standard Next.js app. The removed pieces (Cloudflare Worker entry, D1 database, Drizzle ORM, ChatGPT auth helper) were all unused by the site.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build locally |
| `npm run lint` | ESLint |
