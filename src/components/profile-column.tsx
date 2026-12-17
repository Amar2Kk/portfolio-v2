import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { AaMark } from "@/components/brand/aa-mark";
import { Chat } from "@/components/chat/chat";
import type { ProjectSummary } from "@/components/chat/canned";
import { ProfileDrawer } from "@/components/profile-drawer";
import { ProfileStats } from "@/components/profile-stats";
import { profile } from "@/content/site";

// The résumé button downloads once a PDF is dropped at public/cv.pdf;
// until then it shows a "coming soon" toast.
const CV_PATH = "/cv.pdf";
const hasCv = existsSync(path.join(process.cwd(), "public", CV_PATH));

/** Left column: a profile card on top and the chat card filling the rest. */
export function ProfileColumn({ projects }: { projects: ProjectSummary[] }) {
  return (
    <aside className="flex flex-col gap-4 pt-6 pb-4 lg:sticky lg:top-0 lg:h-dvh lg:py-14">
      <div data-hero>
        <ProfileDrawer cvUrl={hasCv ? CV_PATH : null}>
          <section
            aria-label="About"
            className="flex flex-col gap-4 rounded-[28px] bg-background p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] ring-1 ring-black/5 dark:ring-white/8"
          >
            <div className="flex items-center gap-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-[22px] shadow-[0_10px_24px_-8px_rgb(0_0_0/0.45),0_2px_6px_-2px_rgb(0_0_0/0.2)] md:size-22 dark:shadow-[0_10px_28px_-6px_color-mix(in_oklab,var(--brand)_22%,transparent),0_2px_6px_-2px_rgb(0_0_0/0.6)]">
                <Image
                  src="/me.webp"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="88px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-[28px] leading-tight font-bold tracking-tight">
                  {profile.name}
                </h1>
                <p className="font-medium text-muted-foreground">
                  {profile.role}
                </p>
              </div>
              <AaMark
                data-aa-target
                className="w-7 shrink-0 self-start text-foreground"
              />
            </div>
            <p className="text-sm text-pretty text-muted-foreground">
              {profile.tagline}
            </p>
            <ProfileStats />
            <p className="inline-flex items-center gap-2 self-start rounded-full bg-brand/12 px-3 py-1.5 text-[13px] font-medium ring-1 ring-brand/25">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              {profile.availability}
            </p>
          </section>
        </ProfileDrawer>
      </div>

      <div data-hero className="flex min-h-0 flex-col lg:flex-1">
        <Chat projects={projects} />
      </div>
    </aside>
  );
}
