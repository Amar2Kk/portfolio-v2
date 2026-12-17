import Link from "next/link";
import {
  ArrowUpRightIcon,
  CodeXmlIcon,
  FolderOpenIcon,
  Gamepad2Icon,
  MailIcon,
  SmileIcon,
} from "lucide-react";
import type { Suggestion } from "@/components/kokonutui/ai-suggestions";
import { GitHubMark, LinkedInMark } from "@/components/brand-marks";
import { Reveal } from "@/components/chat/reveal";
import { currently, hobbies, steamReplay } from "@/content/personal";
import {
  alsoUsedSkills,
  contact,
  coreSkills,
  experience,
  links,
  profile,
} from "@/content/site";

export type CannedTopic = "me" | "projects" | "skills" | "fun" | "contact";

export type ProjectSummary = {
  slug: string;
  title: string;
  summary: string;
  role?: string;
};

export const quickQuestions: { topic: CannedTopic; label: string; ask: string }[] = [
  { topic: "me", label: "Me", ask: "Who are you?" },
  { topic: "projects", label: "Projects", ask: "What have you built?" },
  { topic: "skills", label: "Skills", ask: "What's your stack?" },
  { topic: "fun", label: "Fun", ask: "What do you do for fun?" },
  { topic: "contact", label: "Contact", ask: "How can I reach you?" },
];

const topicLook: Record<CannedTopic, Pick<Suggestion, "icon" | "tint">> = {
  me: { icon: <SmileIcon />, tint: "text-sky-600 dark:text-sky-400" },
  projects: { icon: <FolderOpenIcon />, tint: "text-brand" },
  skills: { icon: <CodeXmlIcon />, tint: "text-violet-600 dark:text-violet-400" },
  fun: { icon: <Gamepad2Icon />, tint: "text-orange-600 dark:text-orange-400" },
  contact: { icon: <MailIcon />, tint: "text-pink-600 dark:text-pink-400" },
};

/** A quick topic as a suggestion chip: short label, full question. */
export function topicChip(topic: CannedTopic): Suggestion {
  const q = quickQuestions.find((x) => x.topic === topic)!;
  return { text: q.ask, label: q.label, ...topicLook[topic] };
}

/** The built-in topic a question belongs to, if it is one of the chips. */
export function topicFor(text: string): CannedTopic | undefined {
  return quickQuestions.find((q) => q.ask === text)?.topic;
}

/**
 * Follow-ups offered under each built-in answer. Built-in topics answer
 * instantly; the rest go to the AI, so they only ask what the portfolio
 * content covers.
 */
const followUps: Record<CannedTopic, (CannedTopic | string)[]> = {
  me: ["skills", "projects", "Why did you switch from accounting to code?"],
  projects: [
    "Tell me about the Sehatech storefront rebuild",
    "What is Party Animals Hub?",
    "contact",
  ],
  skills: ["Which of your projects use Next.js?", "projects", "contact"],
  fun: ["What do you do at Sehatech?", "projects", "contact"],
  contact: ["Are you open to relocation?", "me", "projects"],
};

const isTopic = (x: string): x is CannedTopic =>
  quickQuestions.some((q) => q.topic === x);

/**
 * Chips to show now: every topic in an empty chat, follow-ups after a
 * built-in answer, and the topics not asked yet after anything else.
 */
export function suggestionsFor(
  lastTopic: CannedTopic | undefined,
  asked: Set<CannedTopic>,
  empty: boolean,
): Suggestion[] {
  const all = quickQuestions.map((q) => q.topic);
  if (empty) return all.map(topicChip);
  if (lastTopic) {
    return followUps[lastTopic].map((x) =>
      isTopic(x) ? topicChip(x) : { text: x },
    );
  }
  const fresh = all.filter((t) => !asked.has(t));
  return (fresh.length ? fresh : all).slice(0, 3).map(topicChip);
}

/** Plain-text version of each card, sent to the AI as conversation history. */
export function cannedText(topic: CannedTopic, projects: ProjectSummary[]) {
  switch (topic) {
    case "me":
      return `${profile.intro} ${profile.availability}.`;
    case "projects":
      return `Projects: ${projects.map((p) => p.title).join(", ")}.`;
    case "skills":
      return `Core skills: ${coreSkills.map((g) => g.items.join(", ")).join("; ")}.`;
    case "fun":
      return `Hobbies: ${hobbies.map((h) => h.name).join(", ")}.`;
    case "contact":
      return contact;
  }
}

export function CannedCard({
  topic,
  projects,
}: {
  topic: CannedTopic;
  projects: ProjectSummary[];
}) {
  switch (topic) {
    case "me": {
      const job = experience[0];
      return (
        <Reveal
          steps={[
            {
              text: `I'm ${profile.name.split(" ")[0]}, a ${profile.role.toLowerCase()} in ${profile.location}. ${profile.tagline}`,
            },
            { text: profile.intro },
            {
              block: (
                <div className="rounded-2xl bg-muted p-3">
                  <p className="text-xs text-muted-foreground">Now</p>
                  <p className="font-medium">
                    {job.role} · {job.company}
                  </p>
                  <p className="text-xs text-muted-foreground">{job.period}</p>
                </div>
              ),
            },
            {
              text: `${profile.availability}.`,
              className: "text-muted-foreground",
            },
          ]}
        />
      );
    }
    case "projects":
      return (
        <Reveal
          steps={[
            { text: "Here's what I've built. Tap one for the full story." },
            {
              className: "space-y-1.5",
              items: projects.map((p) => ({
                key: p.slug,
                node: (
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group -mx-2 flex items-start justify-between gap-3 rounded-xl p-2 hover:bg-muted"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium">{p.title}</span>
                      <span className="line-clamp-1 text-xs text-muted-foreground">
                        {p.summary}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
                  </Link>
                ),
              })),
            },
          ]}
        />
      );
    case "skills":
      return (
        <Reveal
          steps={[
            { text: "Here's what I reach for most." },
            {
              as: "div",
              className: "space-y-2.5",
              items: coreSkills.map((g) => ({
                key: g.label,
                node: (
                  <>
                    <p className="text-xs text-muted-foreground">{g.label}</p>
                    <p className="mt-1 flex flex-wrap gap-1.5">
                      {g.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </p>
                  </>
                ),
              })),
            },
            {
              text: `Also used: ${alsoUsedSkills.join(", ")}.`,
              className: "text-xs text-muted-foreground",
            },
          ]}
        />
      );
    case "fun":
      return (
        <Reveal
          steps={[
            {
              className: "grid grid-cols-2 gap-2",
              items: hobbies.map((h) => ({
                key: h.name,
                node: (
                  <div className="h-full rounded-2xl bg-muted p-3">
                    <span aria-hidden className="text-xl">
                      {h.emoji}
                    </span>
                    <p className="mt-1 font-medium">{h.name}</p>
                    <p className="text-xs text-muted-foreground">{h.note}</p>
                  </div>
                ),
              })),
            },
            {
              text: `On Steam I'm \u201cPizza Time\u201d: ${steamReplay.gamesPlayed} games and ${steamReplay.achievements} achievements in ${steamReplay.year}, mostly ${steamReplay.topGame.name}. Lately: ${currently.playing}.`,
            },
          ]}
        />
      );
    case "contact":
      return (
        <Reveal
          steps={[
            { text: contact },
            {
              as: "div",
              className: "flex flex-wrap gap-2",
              items: [
                { href: `mailto:${links.email}`, label: "Email", icon: <MailIcon /> },
                { href: links.linkedin, label: "LinkedIn", icon: <LinkedInMark /> },
                { href: links.github, label: "GitHub", icon: <GitHubMark /> },
              ].map((l) => ({
                key: l.label,
                node: (
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background hover:opacity-85 [&_svg]:size-3.5"
                  >
                    {l.icon}
                    {l.label}
                  </a>
                ),
              })),
            },
          ]}
        />
      );
  }
}
