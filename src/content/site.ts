// Site-wide content. Source: portfolio-content.md (facts verified 15 Dec 2026).
// Don't add numbers or claims here that aren't in that file.

export const profile = {
  name: "Ammar Abbas",
  role: "Full-Stack Engineer",
  location: "6th of October City, Egypt",
  tagline:
    "I build fast e-commerce storefronts and the systems behind them, from database to deployment.",
  intro:
    "Currently leading engineering at Sehatech, a health and wellness e-commerce brand selling in Saudi Arabia. I rebuilt its storefront and lifted mobile Lighthouse performance from 33 to 59, averaged across five key pages.",
  availability: "Open to remote roles and relocation",
  description:
    "Full-stack engineer (React, Next.js, Node.js, TypeScript) building fast e-commerce storefronts, dashboards and automation. Based in Egypt, working remotely.",
  url: "https://www.ammarabbas.com",
  // TODO: add cvUrl once the CV PDF is in public/
};

export const links = {
  email: "amarabas9733@gmail.com",
  linkedin: "https://www.linkedin.com/in/ammar2k",
  github: "https://github.com/Amar2Kk",
  blog: "https://blog.ammarabbas.com",
};

export type Highlight = { value: string; label: string };

export const highlights: Highlight[] = [
  {
    value: "33 → 59",
    label: "Mobile Lighthouse score, Sehatech storefront (5-page average)",
  },
  { value: "-45%", label: "Mobile page weight on the same rebuild" },
  {
    value: "30k+",
    label: "Unique visitors a month on Party Animals Hub (Cloudflare)",
  },
  { value: "4", label: "Merged pull requests to Medusa" },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Full Stack Engineer",
    company: "Sehatech",
    period: "Jul 2025 - Present",
    location: "Remote",
    description:
      "Health and wellness e-commerce brand selling mainly in Saudi Arabia.",
    points: [
      "Joined as the second engineer and shipped features on the custom platform (Vue, Nuxt, tRPC, Hono, Drizzle).",
      "Led the urgent migration to Salla end to end, building the store theme on Salla's Twig-based Twilight engine with all pixel and analytics integrations.",
      "Sole technical lead since Sep 2025, reporting directly to the CEO.",
      "Built and run the n8n automation layer: Salla events to Klaviyo and Triple Whale, order sync to Google Sheets, low-stock alerts.",
      "Rebuilt the storefront from scratch on Salla's server-side-rendered React/TanStack platform: mobile Lighthouse 33 → 59 and desktop 66 → 87, averaged across five key pages.",
    ],
    stack: [
      "Salla",
      "React",
      "TypeScript",
      "TanStack",
      "Vue",
      "Nuxt",
      "tRPC",
      "Hono",
      "Drizzle",
      "n8n",
      "Klaviyo",
      "Triple Whale",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Itqan Software",
    period: "May 2024 - Jul 2025",
    location: "Remote",
    description: "4-person software house building products for private clients.",
    points: [
      "Engineering agency management tool: internal dashboard for projects, time tracking, users, accounting and reporting. Led most of the work; the client still uses it daily.",
      "Ottroja e-commerce platform: storefront, admin dashboard and API covering catalog, cart, checkout, inventory and orders. Second lead.",
      "DevOps end to end: server setup, CI/CD automation and production deployment on VPS.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Prisma",
      "MySQL",
      "PostgreSQL",
      "Tailwind CSS",
      "Docker",
      "GitHub Actions",
    ],
  },
];

export type SkillGroup = { label: string; items: string[] };

export const coreSkills: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express"] },
  { label: "Data", items: ["PostgreSQL", "MySQL", "Prisma"] },
  {
    label: "CMS / commerce",
    items: ["Payload CMS", "Salla themes (Twilight/Twig and React)"],
  },
  {
    label: "DevOps",
    items: [
      "Docker",
      "GitHub Actions (CI/CD)",
      "VPS deployments",
      "Cloudflare (R2, CDN)",
    ],
  },
  { label: "Automation", items: ["n8n"] },
  { label: "AI tooling", items: ["Claude Code (daily)"] },
];

export const alsoUsedSkills = [
  "Vue",
  "Nuxt",
  "Hono",
  "tRPC",
  "Drizzle ORM",
  "TanStack Query",
  "Zod",
  "MongoDB",
];

export const domains = [
  "E-commerce: storefronts, admin dashboards, checkout, inventory and orders",
  "Internal business dashboards: project tracking, accounting, reporting",
  "Marketing-tech integrations: Klaviyo, Triple Whale, pixels and analytics",
  "Web performance (Core Web Vitals, Lighthouse) and SEO",
];

export const education = {
  degree: "Bachelor of Commerce, Accounting (English section)",
  school: "Thebes Academy, Egypt",
  period: "2018 - 2021",
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  url?: string;
  note?: string;
};

export const certifications: Certification[] = [
  {
    name: "McKinsey.org Forward Program (digital badge)",
    issuer: "McKinsey.org",
    date: "2026",
    url: "https://www.credly.com/badges/96ddcdbb-976f-41aa-bb74-8a90db4cd84e",
  },
  // TODO: add url for the two aihero.dev courses and the Route bootcamp
  {
    name: "Claude Code for Real Engineers",
    issuer: "aihero.dev (Matt Pocock)",
    date: "2026",
  },
  {
    name: "AI Coding for Real Engineers",
    issuer: "aihero.dev (Matt Pocock)",
    date: "2026",
  },
  {
    name: "Certified Full-stack Web Developer (bootcamp)",
    issuer: "Route IT Training Center",
    date: "Jun 2023",
  },
  {
    name: "Scrum Master Certification",
    issuer: "LearnQuest (Coursera)",
    date: "Jun 2022",
    note: "Credential ID KWBMZFNQA9A2",
  },
];

export const contact =
  "I'm open to remote full-stack roles, and to relocating to the Gulf, Europe, the UK or North America for the right team. The fastest way to reach me is email or LinkedIn.";
