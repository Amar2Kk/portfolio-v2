# Portfolio Content - Ammar Abbas

Source of truth for building ammarabbas.com. Everything under **Facts** comes from the
verified candidate profile in this repo (CLAUDE.md / `01-candidate-profile.md`), dated
15 Dec 2026. Sections marked **Suggested copy** are draft wording you can edit freely.
Items marked `TODO` are things only you can fill in (screenshots, links, details the
profile doesn't record). Nothing here is invented: if a number isn't in this file,
don't put it on the site.

---

## 1. Identity & links (Facts)

| Field | Value |
|---|---|
| Name | Ammar Abbas |
| Role | Full-Stack Engineer |
| Location | 6th of October City, Egypt (works remotely) |
| Email | amarabas9733@gmail.com |
| LinkedIn | https://www.linkedin.com/in/ammar2k |
| GitHub | https://github.com/Amar2Kk |
| Website | https://www.ammarabbas.com |
| Blog | https://blog.ammarabbas.com ("Code with Ammar") |
| Discord | @ammar2k (already on the current site) |
| Languages | Arabic (native), English (professional working, C1) |

**LinkedIn headline (current):**
> Full-Stack Engineer | React/Next.js & Vue/Nuxt.js | Node.js • TypeScript | Crafting Secure, High-Performance Web Applications

---

## 2. Hero section (Suggested copy)

**Title:** Ammar Abbas - Full-Stack Engineer

**Tagline options (pick one):**
- I build fast e-commerce storefronts and the systems behind them, from database to deployment.
- Full-stack engineer focused on performance, e-commerce and shipping end to end.
- React, Next.js and Node.js engineer who owns products from first commit to production.

**Supporting line:**
> Currently the only engineer at Sehatech, a health and wellness e-commerce brand selling in Saudi Arabia. I rebuilt its storefront and lifted mobile Lighthouse performance from 33 to 59, averaged across five key pages.

**CTAs:** View my work · Download CV · Contact me

**Availability badge (optional):** "Open to remote roles and relocation"

---

## 3. About (Suggested copy, built from facts)

> I came to software from accounting. After a Bachelor of Commerce in Accounting, I
> retrained through a full-stack bootcamp in 2023 and have been building production web
> apps ever since: professionally since May 2024, and through freelance and personal
> projects before that.
>
> Today I'm a Full Stack Engineer at Sehatech, a health and wellness e-commerce brand
> selling in Saudi Arabia. I joined as the second engineer, led the company's urgent
> migration to Salla, and have been its only engineer since September 2025,
> reporting directly to the CEO. I've since rebuilt the storefront from scratch on
> Salla's new React platform and run the automation layer that connects the store to
> marketing and analytics tools.
>
> I like owning things end to end (code, infrastructure, deployment and the numbers
> afterwards), working in small teams, and solving hard technical problems. My
> accounting background means I'm comfortable with business logic, finance features and
> the people who use them. I use Claude Code across all my daily work.

**Short version (for meta description / cards, ~155 chars):**
> Full-stack engineer (React, Next.js, Node.js, TypeScript) building fast e-commerce storefronts, dashboards and automation. Based in Egypt, working remotely.

---

## 4. Experience (Facts)

### Full Stack Engineer - Sehatech
**Jul 2025 - Present · Remote**
Health and wellness e-commerce brand selling mainly in Saudi Arabia.

- Joined as the second engineer alongside the CTO and shipped features on the custom platform (Vue, Nuxt, Tailwind CSS, tRPC, Hono, Drizzle ORM, TanStack Query, Zod).
- Led the urgent migration from the custom platform to **Salla** (triggered by checkout problems) end to end, building the store theme on Salla's Twig-based **Twilight** engine, including all pixel and analytics integrations.
- **Sole engineer since Sep 2025**, reporting directly to the CEO.
- Built and runs the **n8n automation layer**: Salla events to Klaviyo and Triple Whale, order sync to Google Sheets, low-stock inventory alerts.
- **Rebuilt the storefront from scratch** on Salla's new server-side-rendered React/TanStack theme platform (live Dec 2026). Lighthouse, averaged across 5 key pages:

| Metric | Mobile before → after | Desktop before → after |
|---|---|---|
| Performance score | 33 → 59 | 66 → 87 |
| First Contentful Paint | 4.0 s → 1.7 s | 1.3 s → 0.6 s |
| Largest Contentful Paint | 14.0 s → 7.3 s | 5.1 s → 1.3 s |
| Total Blocking Time | 1,498 ms → 576 ms (-62%) | 47 ms → 8 ms |
| Page weight | 5.0 MB → 2.8 MB (-45%) | 5.1 MB → 3.2 MB |

Single-page highlights:
- Product page (mobile): 14 → 56, layout shift (CLS) 0.76 → 0.14
- Category page (mobile): 38 → 84, LCP 29 s → 3.4 s
- Cart: mobile 28 → 62, desktop 55 → 91
- Bundle page (desktop): 58 → 86, LCP 11.0 s → 1.1 s

**Stack:** Salla (Twilight/Twig, React/TanStack themes), React, TypeScript, Vue, Nuxt, tRPC, Hono, Drizzle, n8n, Klaviyo, Triple Whale, Claude Code

### Full Stack Developer - Itqan Software
**May 2024 - Jul 2025 · Remote**
4-person software house building products for private clients.

- **Engineering agency management tool** (Next.js 14, React, TypeScript, Node.js, Tailwind CSS, Prisma, MySQL): internal dashboard covering project and time tracking, user management, accounting, reporting and data visualisation. Led most of the work as a team member; **the client still uses it daily**.
- **Ottroja e-commerce platform** (Next.js 15, React, TypeScript, Node.js, Tailwind CSS, Prisma, PostgreSQL): customer storefront, admin dashboard and API covering catalog, cart, accounts, checkout, inventory and orders. **Second lead** on the project.
- **DevOps end to end:** server setup, CI/CD automation and production deployment on VPS.

**Stack:** Next.js, React, TypeScript, Node.js, Prisma, MySQL, PostgreSQL, Tailwind CSS, Docker, GitHub Actions, VPS

---

## 5. Projects (Facts)

### Party Animals Hub (featured)
- **Live:** https://partyanimalshub.com
- **Role:** Sole developer (design, build, hosting, SEO)
- **What it is:** Unofficial community wiki for the game *Party Animals*: news, patch notes, characters, maps and in-game item databases, plus progression tools (shop trackers, challenge helpers).
- **Stack:** Next.js 15, React, Payload CMS, PostgreSQL, Tailwind CSS, Cloudflare R2, Cloudflare
- **Results:** **30k+ unique visitors a month** (30.56k unique visitors, 6 Nov - 6 Dec 2026, per Cloudflare analytics); 800-3.5k daily, spiking around game updates. Google organic search alone peaked at about 1k visitors a month. Traffic was higher at the game's peak (no exact figure recorded, so don't state one).
- **Angle:** built for speed and SEO; a real product with real users that I run on my own.
- `TODO:` screenshots (home, item database, a tracker tool), Lighthouse score of the live site, repo link if public

### Sehatech storefront rebuild (case study)
- Use the Lighthouse table from section 4 as the centrepiece.
- `TODO:` describe **what you changed** to get those gains (e.g. images, scripts, rendering, fonts, third-party pixels). The profile doesn't record the techniques, and a case study without them reads as numbers only.
- `TODO:` before/after screenshots or Lighthouse report captures. Check with Sehatech before publishing internal screenshots.

### Salla migration (case study, optional)
- Context: urgent move off a custom platform after checkout problems; led end to end two months after joining.
- Built the Twilight (Twig) theme with all pixel and analytics integrations.
- `TODO:` timeline, what was migrated (products, customers, orders?) and how you kept tracking intact. Add only what's true.

### n8n automation layer (optional card)
- Salla events → Klaviyo and Triple Whale; orders → Google Sheets; low-stock alerts.
- `TODO:` a sanitised workflow diagram screenshot (no customer data, no keys).

### Engineering agency management tool (Itqan)
- Next.js 14, Prisma, MySQL. Project and time tracking, users, accounting, reporting. Still in daily use by the client.
- `TODO:` anonymised screenshots only if the client allows it; otherwise a text card.

### Ottroja e-commerce platform (Itqan)
- Next.js 15, Prisma, PostgreSQL. Storefront, admin dashboard and API. Second lead.
- `TODO:` live link if the store is public and you're allowed to list it.

### Dar Al-Bashir Bookstore (freelance, 2024)
- First freelance project: full e-commerce storefront and admin dashboard in Next.js and TypeScript.
- Went live; the client later took it down for business reasons (decided not to sell online), not technical ones.
- `TODO:` screenshots if you kept any.

### Open source: Medusa
- **4 merged documentation PRs** to medusajs/medusa (open-source headless commerce), May - Jun 2025: fixed code-sample typos, a missing component export, a wrong module reference and a broken env example.
- `TODO:` link the 4 PRs (GitHub → Pull requests → author:Amar2Kk repo:medusajs/medusa is:merged).

### Earlier projects (2023)
| Project | Link | What it is | Stack |
|---|---|---|---|
| Ziscord | https://ziscord.ammarabbas.com | Discord-style real-time chat | Next.js 13, React, Socket.io, Prisma, MySQL, Tailwind |
| PromptLab | https://promptlab.ammarabbas.com | Open-source app to discover, create and share AI prompts | `TODO:` stack |
| E-Commerce API | https://e-commerce-api.ammarabbas.com | Open-source Node.js e-commerce REST API | Node.js `TODO:` rest of stack |

`TODO:` confirm all three subdomains still load before linking them.

### In progress
- **RigX**: used-computer marketplace (OLX / Facebook Marketplace style) with Meilisearch, Docker and CI. Not live yet, so show it as "In progress" or leave it off until it launches.

---

## 6. Skills (Facts)

Show **Core** prominently; label **Also used in production** honestly (no expert claims).

**Core**
- Languages: TypeScript, JavaScript
- Frontend: React, Next.js, Tailwind CSS
- Backend: Node.js, Express
- Data: PostgreSQL, MySQL, Prisma
- CMS / commerce: Payload CMS, Salla themes (Twilight/Twig and React)
- DevOps: Docker, GitHub Actions (CI/CD), VPS deployments, Cloudflare (R2, CDN)
- Automation: n8n
- AI tooling: Claude Code (daily)

**Also used in production**
- Vue, Nuxt, Hono, tRPC, Drizzle ORM, TanStack Query, Zod, MongoDB

**Domains**
- E-commerce (storefronts, admin dashboards, checkout, inventory and orders)
- Internal business dashboards (project tracking, accounting, reporting)
- Marketing-tech integrations (Klaviyo, Triple Whale, pixels and analytics)
- Web performance (Core Web Vitals, Lighthouse) and SEO

**Ways of working**
- Git, Agile/Scrum, end-to-end ownership, async remote work

**Do not list:** NestJS, Swift/iOS (not production experience).

---

## 7. Education & certifications (Facts)

**Education**
- Bachelor of Commerce, Accounting (English section) - Thebes Academy, Egypt - Sep 2018 - Jun 2021

**Certifications & badges**
| Name | Issuer | Date | Link |
|---|---|---|---|
| McKinsey.org Forward Program (digital badge) | McKinsey.org | 2026 | https://www.credly.com/badges/96ddcdbb-976f-41aa-bb74-8a90db4cd84e |
| Claude Code for Real Engineers | aihero.dev (Matt Pocock) | 2026 | `TODO:` link |
| AI Coding for Real Engineers | aihero.dev (Matt Pocock) | 2026 | `TODO:` link |
| Certified Full-stack Web Developer (bootcamp) | Route IT Training Center | Jun 2023 | `TODO:` link |
| Scrum Master Certification | LearnQuest (Coursera) | Jun 2022 | Credential ID KWBMZFNQA9A2 |

Wording rule: call Forward a **digital badge**, not a certificate. Its modules were Adaptability & Resilience, Problem Solving, Communicating for Impact, Relationships & Well-being, and Digital and AI Essentials.

---

## 8. Highlights strip / stat cards (Facts, ready to use)

- **59** mobile Lighthouse, up from 33 (Sehatech storefront, 5-page average)
- **-45%** mobile page weight
- **30k+** unique visitors a month on Party Animals Hub (Cloudflare)
- **4** merged PRs to Medusa
- **Sole engineer** at an e-commerce brand since Sep 2025
- **2.5+ years** shipping production web apps professionally (since May 2024)

---

## 9. Contact section (Suggested copy)

> I'm open to remote full-stack roles, and to relocating to the Gulf, Europe, the UK or
> North America for the right team. The fastest way to reach me is email or LinkedIn.

Links: Email · LinkedIn · GitHub · Download CV

---

## 10. Suggested site structure

1. **Hero** (section 2) with CTAs and the availability badge
2. **Highlights strip** (section 8)
3. **Featured work**: Sehatech storefront case study, Party Animals Hub, Salla migration
4. **Experience** timeline (section 4)
5. **More projects** grid (section 5: agency tool, Ottroja, Dar Al-Bashir, Medusa, 2023 projects)
6. **Skills** (section 6)
7. **About** (section 3)
8. **Certifications & education** (section 7)
9. **Blog**: latest posts from blog.ammarabbas.com (only if it's active)
10. **Contact** (section 9)

**Practise what you preach:** your pitch is performance and SEO, so the portfolio itself should score high on Lighthouse (aim for 95+ on mobile), have proper meta tags, Open Graph images and a sitemap, and be fully readable without JavaScript. Recruiters and ATS crawlers often don't run JS. The current site's server-rendered HTML doesn't include your experience section.

---

## 11. SEO / meta (Suggested)

- **Title:** Ammar Abbas - Full-Stack Engineer (React, Next.js, Node.js)
- **Description:** use the short About from section 3
- **Open Graph image:** name, role and one headline stat (e.g. "Mobile Lighthouse 33 → 59")
- **JSON-LD:** `Person` schema with name, jobTitle "Full-Stack Engineer", url, sameAs (LinkedIn, GitHub), address locality "6th of October City", country "EG"
- **CV download:** link the PDF generated from this repo (`cv/` folder) and keep it current. The CV a recruiter downloads must match the one you send.

---

## 12. Keep OFF the public site

These are in the private profile but don't belong on a portfolio:
- Salary expectations or minimum pay
- Visa / work-authorization details beyond "open to relocation"
- Why you're looking (the role drifting into non-engineering work); keep that for interviews
- Anything negative about the CTO leaving; just say "sole engineer since Sep 2025"
- Internal Sehatech or client data, dashboards or customer info without permission
- Phone number: optional. Email plus LinkedIn is enough and keeps spam down
- Gloscale (never list it: contract signed, no work done)
- Claims beyond the facts: no "Tech Lead" or "technical lead" title (Ammar is not a lead), no expert-level Vue/Nuxt/tRPC, no invented traffic peaks
