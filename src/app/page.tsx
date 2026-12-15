import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import About from '@/content/about.mdx'
import {
  alsoUsedSkills,
  certifications,
  contact,
  coreSkills,
  domains,
  education,
  experience,
  highlights,
  links,
  profile,
} from '@/content/site'
import { getProjects, type Project } from '@/lib/projects'
import { AnimatedBackground } from '@/components/animated-background'
import { LocalTime } from '@/components/local-time'
import { Marquee } from '@/components/motion/marquee'
import { PageMotion } from '@/components/motion/page-motion'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'

// Live embed of the hero background. The look's settings (shape, colours, cursor glow) are
// encoded in the hash; re-copy it from the editor's Export > Code tab to change the look.
const heroBackgroundEmbed =
  'https://backgrounds.supply/tools/animated-background/embed#s=eyJ2IjozLCJwIjp7InNoYXBlIjoic3dvb3NoIiwibW9kZSI6ImVkZ2UiLCJmbGlwIjp0cnVlLCJjb2xvcnMiOlsiI2IwN2NmZiIsIiM1YjZjZmYiLCIjZmY3YWUwIl0sImJnIjoiIzBiMDUwOSIsInNhdHVyYXRpb24iOjEuMTgsInRoaWNrbmVzcyI6MC4zNSwiZ2xvdyI6MC40NSwidmVpbCI6MC41LCJwcmlzbSI6MC42LCJwb3NpdGlvbiI6MCwic2NhbGUiOjAuNSwic3RpcHBsZSI6MC4zNiwic3BlY2siOjAuMzUsInNwcmVhZCI6MC40NSwic3BhcmtsZSI6MC40NSwiZ3JhaW4iOjAuMjUsInNwZWVkIjoxLCJ3b2JibGUiOjAuNSwic2Vjb25kYXJ5IjowLjUsInRyYXZlbCI6MC40LCJtYXNrIjoibm9uZSIsIm1hc2tTaXplIjowLjUsIm1hc2tTb2Z0IjowLjUsImxlbnMiOiJub25lIiwibGVuc0Ftb3VudCI6MC41LCJ2aWduZXR0ZSI6MC4zNSwiZnJhbWVTaGFwZSI6InJlY3QiLCJtYXJnaW4iOjAsInNlZWQiOjQ2LCJ3aWR0aCI6MC40NSwic2hlZXQiOjAuNTUsInNwbGl0IjowLjQ3LCJiYWxDUiI6MCwiYmFsQlkiOjAsInBoYXNlT2ZmIjowLCJvZmZYIjowLCJvZmZZIjowLCJyb3RhdGUiOjAsInN0cmV0Y2giOjEsIm1hc2tYIjowLCJtYXNrWSI6MCwibWFza0FzcGVjdCI6MSwiZmxhcmUiOjAsImNvaGVzaW9uIjowLCJwaW5jaCI6MH0sIm0iOiJnbG93IiwiZiI6eyJkYXJrIjoxLCJpbnRlbnNpdHkiOjEsInJhZGl1cyI6MSwic29mdG5lc3MiOjAuNCwiaW5lcnRpYSI6MC43Mn19'

// Same palette with the "arch" shape moved low (offY -0.6 in the hash): a planet's horizon
// glowing along the bottom of the contact section. The editor can't set that offset, so the
// MP4 fallbacks were shifted down with ffmpeg to match.
const contactBackgroundEmbed =
  'https://backgrounds.supply/tools/animated-background/embed#s=eyJ2IjozLCJwIjp7InNoYXBlIjoiYXJjaCIsIm1vZGUiOiJlZGdlIiwiZmxpcCI6dHJ1ZSwiY29sb3JzIjpbIiNiMDdjZmYiLCIjNWI2Y2ZmIiwiI2ZmN2FlMCJdLCJiZyI6IiMwYjA1MDkiLCJzYXR1cmF0aW9uIjoxLjE4LCJ0aGlja25lc3MiOjAuMzUsImdsb3ciOjAuNDUsInZlaWwiOjAuNSwicHJpc20iOjAuNiwicG9zaXRpb24iOjAsInNjYWxlIjowLjUsInN0aXBwbGUiOjAuMzYsInNwZWNrIjowLjM1LCJzcHJlYWQiOjAuNDUsInNwYXJrbGUiOjAuNDUsImdyYWluIjowLjI1LCJzcGVlZCI6MSwid29iYmxlIjowLjUsInNlY29uZGFyeSI6MC41LCJ0cmF2ZWwiOjAuNCwibWFzayI6Im5vbmUiLCJtYXNrU2l6ZSI6MC41LCJtYXNrU29mdCI6MC41LCJsZW5zIjoibm9uZSIsImxlbnNBbW91bnQiOjAuNSwidmlnbmV0dGUiOjAuMzUsImZyYW1lU2hhcGUiOiJyZWN0IiwibWFyZ2luIjowLCJzZWVkIjo0Niwid2lkdGgiOjAuNDUsInNoZWV0IjowLjU1LCJzcGxpdCI6MC40NywiYmFsQ1IiOjAsImJhbEJZIjowLCJwaGFzZU9mZiI6MCwib2ZmWCI6MCwib2ZmWSI6LTAuNiwicm90YXRlIjowLCJzdHJldGNoIjoxLCJtYXNrWCI6MCwibWFza1kiOjAsIm1hc2tBc3BlY3QiOjEsImZsYXJlIjowLCJjb2hlc2lvbiI6MCwicGluY2giOjB9LCJtIjoiZ2xvdyIsImYiOnsiZGFyayI6MSwiaW50ZW5zaXR5IjoxLCJyYWRpdXMiOjEsInNvZnRuZXNzIjowLjQsImluZXJ0aWEiOjAuNzJ9fQ'

const tickerSkills = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Salla',
  'Tailwind CSS',
  'n8n',
  'Docker',
]

// Each featured card is tinted with one colour of the aurora palette, in turn.
const cardTints = ['var(--color-violet)', 'var(--color-blue)', 'var(--color-pink)']

const year = (project: Project) => project.date.slice(0, 4)
const pad = (n: number) => String(n).padStart(2, '0')

function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('mx-auto w-full max-w-[90rem] px-5 md:px-10', className)}>{children}</div>
  )
}

function SectionHeading({
  id,
  index,
  label,
  title,
}: {
  id: string
  index: number
  label: string
  title: string
}) {
  return (
    <div>
      <div data-draw className="h-px bg-border" />
      <div className="grid gap-6 pt-6 md:grid-cols-12">
        <p className="font-mono text-xs uppercase text-muted-foreground md:col-span-3">
          ({pad(index)}) {label}
        </p>
        <h2
          id={id}
          data-reveal="lines"
          className="text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.05em] md:col-span-9"
        >
          {title}
        </h2>
      </div>
    </div>
  )
}

/** Renders a highlight value with each number counted up on scroll. */
function CountUp({ value }: { value: string }) {
  return value.split(/(\d+)/).map((part, i) =>
    /^\d+$/.test(part) ? (
      <span key={i} data-count>
        {part}
      </span>
    ) : (
      part
    ),
  )
}

function FeaturedCard({
  project,
  index,
  total,
}: {
  project: Project
  index: number
  total: number
}) {
  return (
    <li
      data-stack-card
      className="sticky"
      style={
        {
          top: `calc(5rem + ${index * 1.25}rem)`,
          '--tint': cardTints[index % cardTints.length],
        } as React.CSSProperties
      }
    >
      {/* Opaque on purpose: the stacked cards must not show through each other. */}
      <Link
        href={`/projects/${project.slug}`}
        className="group relative flex min-h-[60svh] origin-top flex-col overflow-hidden rounded-3xl border border-border bg-[radial-gradient(90%_70%_at_100%_0%,color-mix(in_oklab,var(--tint)_22%,transparent),transparent_70%),linear-gradient(180deg,#150c19,#0e0711)] p-6 transition-[translate,box-shadow,border-color] duration-500 hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--tint)_45%,transparent)] hover:shadow-[0_0_80px_-30px_var(--tint)] md:p-10"
      >
        {/* A thin lit edge along the top. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[var(--tint)] to-transparent opacity-70"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-4 -bottom-[0.18em] text-[clamp(9rem,26vw,24rem)] leading-none font-semibold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_color-mix(in_oklab,var(--tint)_35%,transparent)]"
        >
          {pad(index + 1)}
        </span>

        <div className="relative flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase text-muted-foreground">
          <span>
            {pad(index + 1)} / {pad(total)}
          </span>
          {project.role && <span>{project.role}</span>}
          <span>{year(project)}</span>
          {project.status && <span>{project.status}</span>}
        </div>

        <h3 className="relative mt-auto max-w-5xl pt-16 text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
          {project.title}
        </h3>

        <div className="relative mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg text-muted-foreground md:col-span-7">{project.summary}</p>
          <div className="flex items-end justify-between gap-6 md:col-span-5">
            {project.tags && (
              <ul className="flex flex-wrap gap-2">
                {project.tags.slice(0, 4).map((tag) => (
                  <li key={tag}>
                    <Badge variant="outline">{tag}</Badge>
                  </li>
                ))}
              </ul>
            )}
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-[rotate,scale,box-shadow] duration-500 group-hover:scale-110 group-hover:rotate-45 group-hover:shadow-[0_0_32px_-4px_var(--tint)]">
              <ArrowUpRight className="size-6" />
              <span className="sr-only">Read the case study</span>
            </span>
          </div>
        </div>
      </Link>
    </li>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <li>
      <Link
        href={`/projects/${project.slug}`}
        className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 overflow-hidden border-b border-border py-6 before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-[linear-gradient(90deg,rgb(176_124_255/18%),rgb(91_108_255/12%),rgb(255_122_224/18%))] before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.65,0,0.35,1)] hover:before:scale-y-100 md:grid-cols-[4rem_1fr_14rem_5rem_auto] md:py-8"
      >
        <span className="relative font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground md:pl-3">
          {pad(index + 1)}
        </span>
        <span className="relative">
          <span className="block text-2xl font-semibold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 md:text-4xl">
            {project.title}
            {project.status && (
              <span className="ml-3 align-middle font-mono text-xs font-normal uppercase opacity-60">
                {project.status}
              </span>
            )}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground transition-colors group-hover:text-foreground md:hidden">
            {project.role ?? year(project)}
          </span>
        </span>
        <span className="relative hidden text-sm text-muted-foreground transition-colors group-hover:text-foreground md:block">
          {project.role}
        </span>
        <span className="relative hidden font-mono text-sm md:block">{year(project)}</span>
        <ArrowUpRight className="relative size-6 transition-[rotate,color] duration-500 group-hover:rotate-45 group-hover:text-pink md:mr-3" />
      </Link>
    </li>
  )
}

export default async function Home() {
  const projects = await getProjects()
  const featured = projects.filter((project) => project.featured)
  const others = projects.filter((project) => !project.featured)
  const [firstName, ...lastName] = profile.name.split(' ')

  return (
    <PageMotion>
      <main id="main" className="overflow-x-clip">
        {/* Hero */}
        <section
          id="top"
          data-hero
          aria-label="Introduction"
          className="relative isolate flex min-h-svh flex-col pt-24 pb-10"
        >
          {/* "Violet hour 2" from the backgrounds.supply Animated Background editor (free export). */}
          <AnimatedBackground embed={heroBackgroundEmbed} video="/backgrounds/hero" />
          {/* Lets the cursor reach the background's glow; links and buttons stay clickable. */}
          <Container className="pointer-events-none flex flex-1 flex-col [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
            <div
              data-hero-fade
              className="grid grid-cols-2 gap-4 font-mono text-xs uppercase text-muted-foreground md:grid-cols-12"
            >
              <p className="md:col-span-3">{profile.role}</p>
              <p className="md:col-span-4">{profile.location}</p>
              <p className="col-span-2 flex items-center gap-2 md:col-span-5 md:justify-end">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand" />
                </span>
                {profile.availability}
              </p>
            </div>

            <h1
              data-hero-name-wrap
              className="mt-auto pt-12 text-[clamp(5rem,24vw,16rem)] leading-[0.82] font-semibold tracking-[-0.065em]"
            >
              <span data-hero-name className="block">
                {firstName}
              </span>
              <span
                data-hero-name
                className="block pr-[0.1em] font-serif font-normal tracking-[-0.03em] italic md:pl-[22vw]"
              >
                {lastName.join(' ')}
                <span className="text-brand">.</span>
              </span>
            </h1>

            <div data-hero-fade className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
              <p className="text-2xl leading-tight tracking-[-0.02em] md:col-span-6 md:text-3xl">
                {profile.tagline}
              </p>
              <div className="md:col-span-5 md:col-start-8">
                <p className="text-muted-foreground">{profile.intro}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#work"
                    className={cn(
                      buttonVariants(),
                      'group h-12 rounded-full px-6 text-base hover:-translate-y-0.5 hover:shadow-[0_0_40px_-6px_var(--color-violet)]',
                    )}
                  >
                    See selected work
                    <ArrowDownRight className="transition-transform duration-300 group-hover:rotate-45" />
                  </a>
                  {/* TODO: "Download CV" button once the PDF is in public/ */}
                  <a
                    href={`mailto:${links.email}`}
                    className={cn(
                      buttonVariants({ variant: 'outline' }),
                      'h-12 rounded-full border-white/15 bg-white/5 px-6 text-base backdrop-blur hover:-translate-y-0.5',
                    )}
                  >
                    Email me
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Highlights */}
        <section aria-label="Highlights" className="relative isolate py-24 md:py-32">
          <div
            aria-hidden
            className="aurora-glow top-0 left-1/3 h-[28rem] w-[60rem] [--glow:var(--color-blue)]"
          />
          <Container>
            <dl className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((highlight) => (
                <div key={highlight.label} className="flex flex-col">
                  <dt className="order-3 mt-3 max-w-[16rem] text-sm text-muted-foreground">
                    {highlight.label}
                  </dt>
                  <dd className="order-2 bg-gradient-to-b from-foreground to-[#cbb6ff] bg-clip-text text-[clamp(3rem,5.5vw,5rem)] leading-none font-semibold tracking-[-0.05em] text-transparent tabular-nums">
                    <CountUp value={highlight.value} />
                  </dd>
                  <div data-draw aria-hidden className="order-1 mb-6 h-px bg-border" />
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Selected work */}
        <section aria-labelledby="work" className="relative isolate py-24 md:py-32">
          <div
            aria-hidden
            className="aurora-glow top-40 -right-40 size-[48rem] [--glow:var(--color-violet)]"
          />
          <div
            aria-hidden
            className="aurora-glow bottom-0 -left-60 size-[40rem] [--glow:var(--color-pink)]"
          />
          <Container>
            <SectionHeading id="work" index={1} label="Work" title="Selected work" />
            <ol className="mt-16 flex flex-col gap-[10svh]">
              {featured.map((project, i) => (
                <FeaturedCard
                  key={project.slug}
                  project={project}
                  index={i}
                  total={featured.length}
                />
              ))}
            </ol>
          </Container>
        </section>

        {/* More projects */}
        <section aria-labelledby="projects" className="py-24 md:py-32">
          <Container>
            <SectionHeading id="projects" index={2} label="Index" title="More projects" />
            <ol className="mt-12 border-t border-border">
              {others.map((project, i) => (
                <ProjectRow key={project.slug} project={project} index={i} />
              ))}
            </ol>
          </Container>
        </section>

        {/* Experience */}
        <section aria-labelledby="experience" className="relative isolate py-24 md:py-32">
          <div
            aria-hidden
            className="aurora-glow top-1/4 -left-80 size-[44rem] [--glow:var(--color-blue)]"
          />
          <Container>
            <SectionHeading
              id="experience"
              index={3}
              label="Experience"
              title="Where I've worked"
            />
            <ol className="mt-16 flex flex-col gap-24">
              {experience.map((job) => (
                <li key={job.company} className="grid gap-10 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <div className="md:sticky md:top-24">
                      <p className="font-mono text-xs uppercase text-muted-foreground">
                        {job.period} · {job.location}
                      </p>
                      <h3 className="mt-3 text-5xl font-semibold tracking-[-0.045em] md:text-6xl">
                        {job.company}
                      </h3>
                      <p className="mt-2 font-serif text-2xl italic">{job.role}</p>
                      <p className="mt-6 max-w-sm text-muted-foreground">{job.description}</p>
                    </div>
                  </div>
                  <div className="relative md:col-span-7 md:col-start-6">
                    <div aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-border">
                      <div
                        data-progress
                        className="h-full w-full bg-gradient-to-b from-violet via-blue to-pink"
                      />
                    </div>
                    <ol className="flex flex-col gap-8 pl-8">
                      {job.points.map((point, i) => (
                        <li
                          key={point}
                          className="grid grid-cols-[2.5rem_1fr] text-lg leading-relaxed"
                        >
                          <span className="pt-1.5 font-mono text-xs text-muted-foreground">
                            {pad(i + 1)}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ol>
                    <ul className="mt-10 flex flex-wrap gap-2 pl-8">
                      {job.stack.map((tech) => (
                        <li key={tech}>
                          <Badge variant="secondary">{tech}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Skills */}
        <section aria-labelledby="skills" className="relative isolate pt-24 md:pt-32">
          <div
            aria-hidden
            className="aurora-glow top-1/3 left-1/4 h-[30rem] w-[70rem] [--glow:var(--color-pink)]"
          />
          <Container>
            <SectionHeading id="skills" index={4} label="Skills" title="What I work with" />
          </Container>
          <Marquee items={tickerSkills} />
          <Container>
            <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {coreSkills.map((group) => (
                <div key={group.label}>
                  <div data-draw aria-hidden className="h-px bg-border" />
                  <dt className="mt-4 font-mono text-xs uppercase text-muted-foreground">
                    {group.label}
                  </dt>
                  <dd className="mt-2 text-lg">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-16 grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <h3 className="font-mono text-xs uppercase text-muted-foreground">
                  Also used in production
                </h3>
                <p className="mt-3 text-lg">{alsoUsedSkills.join(', ')}</p>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <h3 className="font-mono text-xs uppercase text-muted-foreground">Domains</h3>
                <ul className="mt-3 flex flex-col gap-2 text-lg">
                  {domains.map((domain) => (
                    <li key={domain}>{domain}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* About */}
        <section aria-labelledby="about" className="relative isolate py-24 md:py-32">
          <div
            aria-hidden
            className="aurora-glow top-20 -right-60 size-[42rem] [--glow:var(--color-violet)]"
          />
          <Container>
            <SectionHeading id="about" index={5} label="About" title="A bit about me" />
            <div className="mt-12 grid gap-14 md:grid-cols-12">
              <div className="prose prose-lg prose-invert prose-a:text-violet md:col-span-7 md:col-start-4">
                <About />
              </div>
              <div className="md:col-span-9 md:col-start-4">
                <h3 className="font-mono text-xs uppercase text-muted-foreground">
                  Certifications &amp; education
                </h3>
                <ul className="mt-4 border-t border-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex flex-col gap-1 border-b border-border py-4 md:flex-row md:items-baseline md:justify-between"
                    >
                      <span className="font-medium">
                        {cert.url ? (
                          <a href={cert.url} className="link-draw">
                            {cert.name}
                          </a>
                        ) : (
                          cert.name
                        )}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {cert.issuer} · {cert.date}
                        {cert.note && ` · ${cert.note}`}
                      </span>
                    </li>
                  ))}
                  <li className="flex flex-col gap-1 border-b border-border py-4 md:flex-row md:items-baseline md:justify-between">
                    <span className="font-medium">{education.degree}</span>
                    <span className="text-sm text-muted-foreground">
                      {education.school} · {education.period}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Contact */}
        <section
          aria-labelledby="contact"
          className="relative isolate flex min-h-svh flex-col pt-24 md:pt-32"
        >
          <AnimatedBackground
            embed={contactBackgroundEmbed}
            video="/backgrounds/contact"
            veil="horizon"
            lazy
          />
          {/* Lets the cursor reach the glow; links stay clickable. */}
          <Container className="pointer-events-none flex flex-1 flex-col [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
            <p className="font-mono text-xs uppercase text-muted-foreground">(06) Contact</p>
            <h2
              id="contact"
              data-reveal="chars"
              className="mt-6 text-[clamp(3.5rem,11vw,11rem)] leading-[0.88] font-semibold tracking-[-0.06em]"
            >
              Let&apos;s build something{' '}
              <span className="text-aurora pr-[0.05em] font-serif font-normal tracking-[-0.03em] italic">
                fast.
              </span>
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-12">
              <p className="text-lg text-muted-foreground md:col-span-5">{contact}</p>
              <div className="md:col-span-6 md:col-start-7">
                <a
                  href={`mailto:${links.email}`}
                  className="text-[clamp(1.5rem,3.6vw,3.25rem)] font-semibold tracking-[-0.03em] break-all underline decoration-1 underline-offset-[0.2em] transition-colors hover:text-violet"
                >
                  {links.email}
                </a>
                <ul className="mt-8 flex flex-wrap gap-x-4">
                  {[
                    { href: links.linkedin, label: 'LinkedIn' },
                    { href: links.github, label: 'GitHub' },
                    { href: links.blog, label: 'Blog' },
                  ].map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="link-draw inline-flex min-h-11 items-center gap-1 text-lg"
                      >
                        {link.label}
                        <ArrowUpRight className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <footer className="mt-auto flex flex-col gap-2 border-t border-white/15 py-6 pt-6 font-mono text-xs uppercase text-foreground/80 sm:flex-row sm:items-center sm:justify-between">
              <span>{profile.name}</span>
              <LocalTime />
              <a href="#top" className="link-draw inline-flex min-h-11 items-center">
                Back to top
              </a>
            </footer>
          </Container>
        </section>
      </main>
    </PageMotion>
  )
}
