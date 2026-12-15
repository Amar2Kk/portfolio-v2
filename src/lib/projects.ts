import { readdir } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import type { MDXContent } from "mdx/types";

export type ProjectMeta = {
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  tags?: string[];
  url?: string;
  repo?: string;
  featured?: boolean;
  role?: string; // e.g. "Sole developer"
  status?: string; // e.g. "In progress", "Offline"
};

export type Project = ProjectMeta & { slug: string };

const PROJECTS_DIR = path.join(process.cwd(), "src/content/projects");

export async function getProjectSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  const files = await readdir(PROJECTS_DIR);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function getProject(
  slug: string,
): Promise<{ meta: Project; Content: MDXContent } | null> {
  const slugs = await getProjectSlugs();
  if (!slugs.includes(slug)) return null;

  const mod = (await import(`@/content/projects/${slug}.mdx`)) as {
    default: MDXContent;
    metadata: ProjectMeta;
  };

  return { meta: { ...mod.metadata, slug }, Content: mod.default };
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("max");
  const slugs = await getProjectSlugs();
  const projects = await Promise.all(slugs.map((slug) => getProject(slug)));

  return projects
    .filter((project) => project !== null)
    .map((project) => project.meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}
