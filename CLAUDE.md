# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website built with Next.js (App Router), TypeScript and Tailwind CSS v4. No CMS or database: content lives in the repo.

## Commands

- `pnpm dev` - Start the dev server at <http://localhost:3000>
- `pnpm build` - Production build
- `pnpm start` - Serve the production build
- `pnpm lint` - Run ESLint

## Structure

- `src/app/` - App Router routes, layouts and `globals.css`
- `src/content/projects/*.mdx` - One file per project. Each exports a `metadata` object (`title`, `summary`, `date`, optional `tags`, `url`, `repo`); the filename is the URL slug
- `src/lib/projects.ts` - Reads the project files (cached with `"use cache"` + `cacheLife("max")`, required because `cacheComponents` is on)
- `src/app/projects/` - Projects list and `[slug]` detail page (statically generated)
- `src/mdx-components.tsx` - Global MDX component overrides (required by `@next/mdx`)
- `public/` - Static assets

## Conventions

- TypeScript strict mode
- Path alias: `@/` maps to `src/`
- Tailwind v4: theme is configured in CSS (`@theme` in `globals.css`), there is no `tailwind.config` file
- Prettier for formatting (`.prettierrc.json`)
- pnpm is the package manager
