# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website built with Next.js (App Router), TypeScript and Tailwind CSS v4. No CMS or database: content lives in the repo.

## Commands

- `pnpm dev` - Start the dev server at <http://localhost:3000>
- `pnpm dev:lan` - Same, but reachable from other devices on the network (e.g. a phone at `http://<this machine's LAN IP>:3000`)
- `pnpm build` - Production build
- `pnpm start` - Serve the production build
- `pnpm lint` - Run ESLint

## Structure

- `src/app/` - App Router routes, layouts and `globals.css`
- `src/content/projects/*.mdx` - One file per project. Each exports a `metadata` object (`title`, `summary`, `date`, optional `tags`, `url`, `repo`); the filename is the URL slug
- `src/lib/projects.ts` - Reads the project files (cached with `"use cache"` + `cacheLife("max")`, required because `cacheComponents` is on)
- `src/app/projects/` - Projects list and `[slug]` detail page (statically generated)
- `src/components/ui/` - shadcn/ui components
- `src/mdx-components.tsx` - Global MDX component overrides (required by `@next/mdx`)
- `src/content/site.ts` and `src/content/about.mdx` - Site-wide copy (profile, links, about), sourced from `portfolio-content.md`
- `src/content/personal.ts` - Hobbies, Steam Replay stats, the "Currently" tile and the accounting → code timeline
- `src/components/bento/` - Home page bento tiles (`tile.tsx` has the `Tile` base, sizes and tints); live tiles: GitHub, location/weather, Spotify and Steam (`now-tiles.tsx` polls `/api/now`)
- `src/components/chat/` - Chat card: suggestion chips and follow-ups (`canned.tsx`), built-in answers that type themselves out (`reveal.tsx`), AI answers streamed from `/api/chat`, the cycling heading, easter eggs ("gg", "pizza time", Konami → RGB mode)
- `src/components/profile-column.tsx` - Left column: profile card (with `profile-stats.tsx` numbers and the `profile-drawer.tsx` quick-actions tray) above the chat
- `src/components/brand/aa-mark.tsx` - The double-A logo mark (`AaMark`, `AA_PATHS`); favicon in `src/app/icon.svg`
- `src/components/motion/intro.tsx` - First-visit intro (mark draws, fills, flies into the profile card); `bento-motion.tsx` waits for its `INTRO_REVEAL` event
- `src/components/theme/` - next-themes provider, the one-button theme toggle (circular View Transition reveal) and the Ding toaster
- `src/lib/live/` - Server data: GitHub contributions, Steam, Spotify, Open-Meteo weather (fail soft, return null)
- `src/lib/chat/` - Chat system prompt built from the content files, plus in-memory rate limits
- `scripts/spotify-token.mjs` - One-time Spotify login that saves `SPOTIFY_REFRESH_TOKEN`
- `public/` - Static assets

## UI

The design system (tokens, tints, type, radii, components, motion, voice, accessibility) is documented in `DESIGN.md`; keep it in step with the code.

bento.me-style layout: sticky profile column (photo, bio, chat) beside a 4-column bento grid of tinted tiles. Light and dark via `next-themes` (class strategy), green `--brand` accent, Inter.

- shadcn/ui on Base UI (`@base-ui/react`, `base-nova` style), components in `src/components/ui/`. Add more with `pnpm dlx shadcn@latest add <name>`; config in `components.json`. Icons from `lucide-react`, `cn` from shadcn's `cn` package (re-exported in `src/lib/utils.ts`)
- Micro-interactions: prefer Interior (interior.dev) components, vendored in `src/components/interior/` via `pnpm dlx shadcn@latest add @interior/<name>` (registry in `components.json`). They depend only on `motion`. Local edits are marked with a comment (tooltip left/right sides); ESLint's React Compiler rules are off for that folder only
- AI chat UI: Kokonut UI's free AI components (kokonutui.com/docs/ai, MIT; not the paid Pro), vendored in `src/components/kokonutui/` via `pnpm dlx shadcn@latest add https://kokonutui.com/r/<name>.json`. In use: `ai-suggestions` (chips + composer; local edits: nullable greeting, `disabled`, typed `placeholders`, brand green) and `ai-text-loading`
- Toasts: Ding (`@yusufceng1z/ding-react`). `<Toaster />` from `src/components/theme/toaster.tsx` is mounted in the root layout and follows the next-themes theme; fire with `toast.success/error/info(...)` imported from `@yusufceng1z/ding-react`
- Theme tokens are shadcn's default neutral palette in `globals.css` (`:root`, plus a `.dark` class variant)
- Animation: GSAP (ScrollTrigger, SplitText, `useGSAP`). Import from `@/lib/gsap`, which registers the plugins. Lenis smooth scroll (`src/components/motion/smooth-scroll.tsx`, mounted in the root layout) runs on GSAP's ticker so ScrollTrigger stays in sync. `motion` (Motion for React) is also installed. Respect `prefers-reduced-motion`
- MDX prose uses `@tailwindcss/typography`

## Environment

`.env.local` (never committed): `OPENAI_API_KEY` (optional `OPENAI_MODEL`, default `gpt-5.4-mini`), `GITHUB_TOKEN`, `STEAM_API_KEY`, `STEAM_ID`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`. Every live tile degrades gracefully when a key is missing.

## Conventions

- TypeScript strict mode
- Path alias: `@/` maps to `src/`
- Tailwind v4: theme is configured in CSS (`@theme` in `globals.css`), there is no `tailwind.config` file
- Prettier for formatting (`.prettierrc.json`)
- pnpm is the package manager
