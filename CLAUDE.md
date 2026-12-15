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
- `src/mdx-components.tsx` - Global MDX component overrides (required by `@next/mdx`)
- `src/components/ui/` - shadcn/ui components (Base UI primitives, `base-nova` style). Add more with `pnpm dlx shadcn@latest add <name>`; config in `components.json`
- `public/` - Static assets

## UI

- shadcn/ui on Base UI (`@base-ui/react`), icons from `lucide-react`, `cn` from shadcn's `cn` package (re-exported in `src/lib/utils.ts`)
- Animation: GSAP (ScrollTrigger, SplitText) + Lenis smooth scroll. Import GSAP from `@/lib/gsap` (registers the plugins). `src/components/motion/page-motion.tsx` runs the home page's animations from `data-*` attributes (`data-hero`, `data-reveal`, `data-count`, `data-draw`, `data-progress`, `data-stack-card`), so sections stay server components. Everything rests under `prefers-reduced-motion`
- One dark "space" theme, no light mode: tokens in `:root` in `globals.css`, with the aurora palette `--violet` `#b07cff`, `--blue` `#5b6cff`, `--pink` `#ff7ae0` (`--brand`) on `--background` `#0b0509` (the embeds' own background). `dark:` utilities always apply. Theme helpers: `.starfield` (fixed, in the layout), `.aurora-glow` (drifting glow behind a section, colour via `--glow`, parent needs `relative isolate`), `.text-aurora` (gradient text; skipped by the letter-split reveal)
- Animated backgrounds (`src/components/animated-background.tsx`): live backgrounds.supply embeds (iframes; each look is encoded in its URL hash in `page.tsx`, with a cursor glow on mouse devices) over self-hosted MP4 fallbacks and stills in `public/backgrounds/` (`<name>.*` 16:9 at 1280px, `<name>-portrait.*` 9:16 at 720px, compressed with ffmpeg). Hero: "Violet hour 2". Contact: the same palette as an "arch" moved low with `offY: -0.6` in the hash (the editor can't set that, so its MP4s were shifted down with ffmpeg). Under reduced motion only the still shows

## Conventions

- TypeScript strict mode
- Path alias: `@/` maps to `src/`
- Tailwind v4: theme is configured in CSS (`@theme` in `globals.css`), there is no `tailwind.config` file
- Prettier for formatting (`.prettierrc.json`)
- pnpm is the package manager
