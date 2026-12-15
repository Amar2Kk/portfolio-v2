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
- `public/` - Static assets

## Conventions

- TypeScript strict mode
- Path alias: `@/` maps to `src/`
- Tailwind v4: theme is configured in CSS (`@theme` in `globals.css`), there is no `tailwind.config` file
- Prettier for formatting (`.prettierrc.json`)
- pnpm is the package manager
