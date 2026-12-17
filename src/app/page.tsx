import { Suspense } from "react";
import { GitHubTile, GitHubTileSkeleton } from "@/components/bento/github-tile";
import { LocationTile, LocationTileSkeleton } from "@/components/bento/location-tile";
import { SpotifyTile } from "@/components/bento/now-tiles";
import {
  CurrentlyTile,
  HobbiesTile,
  JourneyTile,
  LinkTiles,
  ProjectTiles,
  SteamReplayTile,
} from "@/components/bento/static-tiles";
import { SteamNowTile } from "@/components/bento/steam-tile";
import { AskTile } from "@/components/bento/ask-tile";
import { BentoGrid } from "@/components/bento/tile";
import { BentoMotion } from "@/components/motion/bento-motion";
import { ProfileColumn } from "@/components/profile-column";
import { getProjects } from "@/lib/projects";

export default async function Home() {
  const projects = await getProjects();
  const summaries = projects.map(({ slug, title, summary, role }) => ({
    slug,
    title,
    summary,
    role,
  }));

  return (
    <BentoMotion>
      <main className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:grid lg:grid-cols-[minmax(320px,380px)_1fr] lg:gap-14 lg:px-20">
        <ProfileColumn projects={summaries} />

        <div className="pb-16 lg:py-14">
          <BentoGrid>
            <ProjectTiles projects={projects} />
            <Suspense fallback={<LocationTileSkeleton />}>
              <LocationTile />
            </Suspense>
            <SpotifyTile />
            <Suspense fallback={<GitHubTileSkeleton />}>
              <GitHubTile />
            </Suspense>
            <SteamReplayTile />
            <JourneyTile />
            <LinkTiles />
            <AskTile />
            <Suspense fallback={null}>
              <SteamNowTile />
            </Suspense>
            <CurrentlyTile />
            <HobbiesTile />
          </BentoGrid>
          <footer className="mt-10 text-sm text-muted-foreground">
            Built with Next.js, by hand and with a little help from AI. Psst: try
            typing &ldquo;gg&rdquo; in the chat.
          </footer>
        </div>
      </main>
    </BentoMotion>
  );
}
