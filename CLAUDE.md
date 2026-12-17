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
- `public/` - Static assets

## UI

No custom design yet: a new one is to be built from scratch.

- shadcn/ui on Base UI (`@base-ui/react`, `base-nova` style), components in `src/components/ui/`. Add more with `pnpm dlx shadcn@latest add <name>`; config in `components.json`. Icons from `lucide-react`, `cn` from shadcn's `cn` package (re-exported in `src/lib/utils.ts`)
- Theme tokens are shadcn's default neutral palette in `globals.css` (`:root`, plus a `.dark` class variant)
- Animation: GSAP (ScrollTrigger, SplitText, `useGSAP`). Import from `@/lib/gsap`, which registers the plugins. Lenis smooth scroll (`src/components/motion/smooth-scroll.tsx`, mounted in the root layout) runs on GSAP's ticker so ScrollTrigger stays in sync. `motion` (Motion for React) is also installed. Respect `prefers-reduced-motion`
- MDX prose uses `@tailwindcss/typography`

## Conventions

- TypeScript strict mode
- Path alias: `@/` maps to `src/`
- Tailwind v4: theme is configured in CSS (`@theme` in `globals.css`), there is no `tailwind.config` file
- Prettier for formatting (`.prettierrc.json`)
- pnpm is the package manager
