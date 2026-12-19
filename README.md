# masswetor — Christmas Sweater Evaluator

A Next.js app to evaluate Christmas sweaters using Mistral vision AI. Create competitions, add contestants with sweater images, get scores + catch phrases, finalize rankings, and generate shareable result images.

## Stack

- Next.js 16.5.3, React 19.3.1, TypeScript, App Router
- MUI v9 + Emotion (mobile-first, Christmas theme)
- Biome (lint/format, no ESLint)
- Mistral (`pixtral-12b-2409`) for sweater evaluation
- `ImageResponse` (Next.js `next/og`) for share images

## Getting Started

1. Copy env vars:
   ```bash
   cp .env.example .env.local
   # edit .env.local with your MISTRAL_API_KEY and MISTRAL_BASE_URL
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the dev server:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. Lint:
   ```bash
   npm run lint   # biome check
   npm run format # biome format --write
   ```

5. Build:
   ```bash
   npm run build
   ```

## Features

- **No login (MVP)** — create competitions instantly
- **Single evaluation** — submit a sweater image URL, get score (0-100) + festive catch phrase
- **Competitions** — create a competition, add multiple contestants (name + image URL), evaluate each, finalize a ranking sorted by score
- **Share images** — generate a 1200×1200 Christmas-themed result image per contestant (position badge, name, score, catch phrase, sweater photo)

## Project Structure

```
app/
  page.tsx                      # Landing: single eval, new competition, recent list
  evaluate/single/page.tsx      # Single sweater evaluation
  competition/new/page.tsx      # Create a new competition
  competition/[id]/page.tsx     # Competition detail: add/evaluate/finalize/share
  actions.ts                    # Server actions
  api/evaluate/route.ts         # POST → Mistral evaluation
  api/share-image/route.tsx     # GET → ImageResponse share graphic
  layout.tsx                    # MUI ThemeProvider + AppRouterCacheProvider
  globals.css                   # Christmas background variables
lib/
  store.ts                      # In-memory Map store
  mistral.ts                    # Mistral client + evaluateSweater()
  theme.ts                      # MUI Christmas theme
.env.example                    # Env var template
biome.json                      # Biome configuration
```

## Notes

- No database; in-memory store resets on server restart (acceptable for MVP).
- Images are passed as URLs; no file upload storage in MVP.
- Mistral API key + base URL come from `MISTRAL_API_KEY` / `MISTRAL_BASE_URL` env vars.
- `@mui/material-nextjs` subpath used: `v16-appRouter`.
