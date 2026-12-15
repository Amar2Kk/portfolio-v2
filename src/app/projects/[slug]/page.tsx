import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, getProjectSlugs } from '@/lib/projects'

export async function generateStaticParams() {
  const slugs = await getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}

  return { title: project.meta.title, description: project.meta.summary }
}

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const { meta, Content } = project

  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-6 pt-32 pb-16">
      <Link href="/projects" className="text-sm text-muted-foreground hover:underline">
        ← All projects
      </Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">{meta.title}</h1>
      <p className="mt-2 text-muted-foreground">{meta.summary}</p>
      {(meta.url || meta.repo) && (
        <div className="mt-4 flex gap-4 text-sm">
          {meta.url && (
            <a href={meta.url} className="underline">
              Live site
            </a>
          )}
          {meta.repo && (
            <a href={meta.repo} className="underline">
              Source
            </a>
          )}
        </div>
      )}
      <article className="prose prose-invert mt-10 prose-a:text-violet">
        <Content />
      </article>
    </main>
  )
}
