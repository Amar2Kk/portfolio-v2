import { Tile, TileLabel } from "@/components/bento/tile";
import { GitHubMark } from "@/components/brand-marks";
import { links } from "@/content/site";
import { getContributions } from "@/lib/live/github";

const levelClass = [
  "bg-foreground/7",
  "bg-brand/30",
  "bg-brand/55",
  "bg-brand/80",
  "bg-brand",
];

export async function GitHubTile() {
  const data = await getContributions();

  return (
    <Tile size="full" tint="white" href={links.github} label="GitHub activity">
      <div className="flex items-baseline justify-between gap-4">
        <TileLabel icon={<GitHubMark />}>GitHub activity</TileLabel>
        {data && (
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground tabular-nums">
              {data.total.toLocaleString("en-US")}
            </span>{" "}
            contributions<span className="max-md:hidden"> this year</span>
          </p>
        )}
      </div>
      {data ? (
        // Newest weeks on the right; narrow screens clip the oldest ones.
        <div
          className="mt-auto grid auto-cols-fr grid-flow-col gap-[3px] pt-4"
          aria-hidden
        >
          {data.weeks.map((week, w) => (
            <div
              key={w}
              className={`flex flex-col gap-[3px] ${w < data.weeks.length - 26 ? "max-md:hidden" : ""}`}
            >
              {week.map((day) => (
                <span
                  key={day.date}
                  title={`${day.count} on ${day.date}`}
                  className={`aspect-square w-full rounded-[3px] ${levelClass[day.level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-auto text-sm text-muted-foreground">
          Activity is taking a nap. See it on GitHub.
        </p>
      )}
    </Tile>
  );
}

export function GitHubTileSkeleton() {
  return (
    <Tile size="full" tint="white" label="GitHub activity">
      <TileLabel icon={<GitHubMark />}>GitHub activity</TileLabel>
      <div className="mt-auto h-[95px] animate-pulse rounded-lg bg-foreground/5" />
    </Tile>
  );
}
