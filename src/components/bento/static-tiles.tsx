import Image from "next/image";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  FlameIcon,
  FolderOpenIcon,
  Gamepad2Icon,
  HammerIcon,
  MailIcon,
  PenLineIcon,
  SparklesIcon,
  TrophyIcon,
} from "lucide-react";
import { Tile, TileLabel, type TileTint } from "@/components/bento/tile";
import { GitHubMark, LinkedInMark, SteamMark } from "@/components/brand-marks";
import { currently, hobbies, journey, steamReplay } from "@/content/personal";
import { links } from "@/content/site";
import type { Project } from "@/lib/projects";

function Corner() {
  return (
    <ArrowUpRightIcon className="absolute top-4 right-4 size-5 text-(--tile-ink) opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
  );
}

/* ---------- Links ---------- */

const linkTiles = [
  {
    href: links.github,
    title: "GitHub",
    handle: "@Amar2Kk",
    tint: "white" as const,
    icon: <GitHubMark className="size-9" />,
  },
  {
    href: links.linkedin,
    title: "LinkedIn",
    handle: "in/ammar2k",
    tint: "blue" as const,
    icon: <LinkedInMark className="size-9 text-[#0a66c2] dark:text-[#5ea8ff]" />,
  },
  {
    href: links.blog,
    title: "Blog",
    handle: "blog.ammarabbas.com",
    tint: "orange" as const,
    icon: <PenLineIcon className="size-9 text-(--tile-ink)" />,
  },
  {
    href: `mailto:${links.email}`,
    title: "Email",
    handle: "Say hello",
    tint: "pink" as const,
    icon: <MailIcon className="size-9 text-(--tile-ink)" />,
  },
];

export function LinkTiles() {
  return linkTiles.map((l) => (
    <Tile key={l.title} href={l.href} tint={l.tint} label={l.title}>
      <Corner />
      {l.icon}
      <div className="mt-auto">
        <p className="font-semibold tracking-tight">{l.title}</p>
        <p className="truncate text-sm text-muted-foreground">{l.handle}</p>
      </div>
    </Tile>
  ));
}

/* ---------- Projects ---------- */

const projectTints: TileTint[] = ["green", "violet", "sky", "yellow"];

export function ProjectTiles({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {featured.map((p, i) => (
        <Tile
          key={p.slug}
          href={`/projects/${p.slug}`}
          size={i === 0 ? "lg" : "wide"}
          tint={projectTints[i % projectTints.length]}
          label={p.title}
        >
          <Corner />
          <TileLabel icon={<FolderOpenIcon />}>
            {p.role ?? "Project"}
          </TileLabel>
          <div className="mt-auto">
            <h3
              className={
                i === 0
                  ? "text-3xl font-semibold tracking-tight text-balance md:text-4xl"
                  : "text-xl font-semibold tracking-tight text-balance"
              }
            >
              {p.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm text-pretty text-muted-foreground">
              {p.summary}
            </p>
            {i === 0 && p.tags && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.slice(0, 4).map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-background/70 px-2.5 py-1 text-xs font-medium"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Tile>
      ))}
      <Tile href="/projects" tint="white" label="All projects">
        <Corner />
        <p className="text-5xl font-semibold tracking-tighter tabular-nums">
          {projects.length}
        </p>
        <p className="mt-auto font-semibold tracking-tight">All projects</p>
        <p className="text-sm text-muted-foreground">Work, freelance and side</p>
      </Tile>
    </>
  );
}

/* ---------- Accounting → code ---------- */

export function JourneyTile() {
  return (
    <Tile size="lg" tint="yellow" label="From accounting to code">
      <TileLabel icon={<SparklesIcon />}>From accounting to code</TileLabel>
      <ol className="relative mt-5 flex flex-1 flex-col justify-between gap-3 border-l border-(--tile-ink)/25 pl-5">
        {journey.map((m, i) => (
          <li key={m.year} className="relative">
            <span
              className={
                "absolute top-1.5 -left-[25px] size-2.5 rounded-full ring-4 ring-(--tile) " +
                (i === journey.length - 1 ? "bg-brand" : "bg-(--tile-ink)")
              }
            />
            <p className="font-mono text-xs text-(--tile-ink)">{m.year}</p>
            <p className="font-semibold tracking-tight">{m.title}</p>
            <p className="text-sm text-muted-foreground">{m.detail}</p>
          </li>
        ))}
      </ol>
    </Tile>
  );
}

/* ---------- Steam Replay ---------- */

export function SteamReplayTile() {
  const r = steamReplay;
  return (
    <Tile
      size="lg"
      tint="violet"
      href={r.url}
      label={`Steam Replay ${r.year}`}
      className="p-0"
    >
      <div className="relative h-28 shrink-0 overflow-hidden md:h-32">
        <Image
          src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${r.topGame.appId}/header.jpg`}
          alt=""
          fill
          sizes="(min-width: 768px) 400px, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-(--tile) via-(--tile)/30 to-transparent" />
        <TileLabel
          icon={<SteamMark />}
          className="absolute top-4 left-5 rounded-full bg-black/45 px-2.5 py-1 text-white backdrop-blur"
        >
          Steam Replay {r.year}
        </TileLabel>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-2">
        <p className="text-sm text-muted-foreground">Main game</p>
        <p className="text-xl font-semibold tracking-tight">
          {r.topGame.name}{" "}
          <span className="text-(--tile-ink)">
            · {r.topGame.hours} hrs
          </span>
        </p>
        <dl className="mt-auto grid grid-cols-3 gap-3 pt-4">
          {[
            { icon: <Gamepad2Icon />, value: r.gamesPlayed, label: "games" },
            { icon: <TrophyIcon />, value: r.achievements, label: "achievements" },
            { icon: <FlameIcon />, value: r.longestStreakDays, label: "day streak" },
          ].map((s) => (
            <div key={s.label}>
              <dt className="flex items-center gap-1 text-xs text-muted-foreground [&_svg]:size-3.5">
                {s.icon}
                {s.label}
              </dt>
              <dd
                data-count={s.value}
                className="text-3xl font-semibold tracking-tighter tabular-nums md:text-4xl"
              >
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Tile>
  );
}

/* ---------- Hobbies ---------- */

export function HobbiesTile() {
  return (
    <Tile size="wide" tint="sky" label="Hobbies">
      <TileLabel icon={<HammerIcon />}>Off the clock</TileLabel>
      <ul className="mt-auto grid grid-cols-2 gap-x-4 gap-y-3 pt-4">
        {hobbies.map((h) => (
          <li key={h.name} className="flex items-start gap-2.5">
            <span aria-hidden className="text-2xl leading-none">
              {h.emoji}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-tight">{h.name}</p>
              <p className="text-xs text-pretty text-muted-foreground">
                {h.note}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

/* ---------- Currently ---------- */

export function CurrentlyTile() {
  const rows = [
    { icon: <HammerIcon />, label: "Building", value: currently.building },
    { icon: <BookOpenIcon />, label: "Learning", value: currently.learning },
    { icon: <Gamepad2Icon />, label: "Playing", value: currently.playing },
  ];
  return (
    <Tile size="wide" tint="green" label="Currently">
      <TileLabel>
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2 rounded-full bg-brand" />
        </span>
        Currently · {currently.updated}
      </TileLabel>
      <dl className="mt-auto space-y-2 pt-4">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline gap-3">
            <dt className="flex w-24 shrink-0 items-center gap-1.5 text-sm text-muted-foreground [&_svg]:size-3.5">
              {r.icon}
              {r.label}
            </dt>
            <dd className="min-w-0 truncate font-medium">{r.value}</dd>
          </div>
        ))}
      </dl>
    </Tile>
  );
}
