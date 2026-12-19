<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## masswetor — Christmas Sweater Evaluator (project notes)

- Stack: Next.js 16.5.3, React 19.3.1, TypeScript, App Router, MUI v9, Emotion, Biome (no ESLint)
- `@mui/material-nextjs` subpath: `v16-appRouter`
- Env: `MISTRAL_API_KEY`, `MISTRAL_BASE_URL` (`.env.local` provides them for local dev)
- No login (MVP); in-memory store in `lib/store.ts` (resets on restart)
- Mistral evaluation via `lib/mistral.ts` → Mistral Conversations API with agent `ag_01a28e26dcbe71869434f9d414fd6eea`, agentVersion 4
- Share images via `app/api/share-image/route.tsx` (`ImageResponse`, edge runtime)
- Pages: `/`, `/evaluate/single`, `/competition/new`, `/competition/[id]`
- Server actions in `app/actions.ts`; API routes in `app/api/evaluate/route.ts` and `app/api/share-image/route.tsx`
- Build/test commands: `npm run build`, `npm run lint` (biome check)
- Image upload: files saved to `public/uploads` via `app/api/upload/route.tsx`
- Pages support file input and device camera capture (MediaDevices API)
