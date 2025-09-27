# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Payload CMS website template built with Next.js App Router, featuring a full-stack content management system with a production-ready frontend. The project combines Payload CMS as the backend with Next.js for the frontend, served as a single application.

## Development Commands

### Essential Commands
- `pnpm dev` - Start development server (includes both Payload admin and frontend at http://localhost:3000)
- `pnpm build` - Build for production (runs Next.js build + sitemap generation)
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Run ESLint with auto-fix

### Testing
- `pnpm test` - Run all tests (integration + e2e)
- `pnpm test:int` - Run integration tests with Vitest
- `pnpm test:e2e` - Run end-to-end tests with Playwright

### Payload-Specific Commands
- `pnpm payload` - Run Payload CLI commands
- `pnpm generate:types` - Generate TypeScript types from Payload config
- `pnpm generate:importmap` - Generate import map for Payload admin

### Database Commands (Postgres)
- `pnpm payload migrate:create` - Create new database migration
- `pnpm payload migrate` - Run pending migrations

## Architecture

### Core Structure
- **Frontend**: Next.js App Router with TypeScript, TailwindCSS, and shadcn/ui components
- **Backend**: Payload CMS with PostgreSQL database
- **Deployment**: Single application serving both admin panel and website

### Key Directories
- `src/app/(frontend)/` - Public website pages and components
- `src/app/(payload)/` - Payload admin panel routes
- `src/collections/` - Payload CMS collections (Pages, Posts, Media, Categories, Users)
- `src/blocks/` - Layout builder blocks (Hero, Content, Media, CTA, Archive, etc.)
- `src/components/` - Reusable UI components
- `src/heros/` - Hero section variants (HighImpact, MediumImpact, LowImpact, PostHero)
- `src/providers/` - React context providers (Theme, HeaderTheme)

### Configuration Files
- `src/payload.config.ts` - Main Payload CMS configuration
- `next.config.js` - Next.js configuration with Payload integration
- `src/globals/Header.ts` & `src/globals/Footer.ts` - Global content configurations

### Features Implementation
- **Layout Builder**: Flexible page building using blocks system
- **Draft Preview**: Built-in preview system for unpublished content
- **Live Preview**: Real-time editing preview in admin panel
- **SEO**: Integrated with @payloadcms/plugin-seo
- **Search**: Server-side search with @payloadcms/plugin-search
- **Redirects**: URL redirect management with @payloadcms/plugin-redirects
- **Form Builder**: Dynamic forms with @payloadcms/plugin-form-builder

### Code Conventions
- TypeScript strict mode enabled
- Prettier for code formatting with format-on-save
- ESLint with Next.js and TypeScript rules
- Path aliases: `@/` maps to `src/`
- Component co-location: Related files in same directory
- Payload generates types automatically in `src/payload-types.ts`

### Environment Setup
- Requires Node.js 18.20.2+ or 20.9.0+
- Uses pnpm as package manager
- PostgreSQL database (configured via DATABASE_URI)
- Environment variables in `.env` (copy from `.env.example`)

### Testing Strategy
- Integration tests with Vitest for business logic
- E2E tests with Playwright for user workflows
- Test configuration in `vitest.config.mts` and `playwright.config.ts`

### Deployment Notes
- Built for Payload Cloud, Vercel, or self-hosting
- Supports both cloud and on-premise databases
- Includes Docker configuration for local development
- Migrations required for schema changes in production