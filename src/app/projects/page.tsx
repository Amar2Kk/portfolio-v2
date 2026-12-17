import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <ul className="mt-10 flex flex-col gap-8">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="group block">
              <h2 className="text-xl font-medium group-hover:underline">
                {project.title}
              </h2>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                {project.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
