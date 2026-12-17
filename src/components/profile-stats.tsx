import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { experience } from "@/content/site";
import { getContributions } from "@/lib/live/github";
import { getProjects } from "@/lib/projects";

/** Years since the earliest job's start month, rounded down to the half
 * year ("2.5+"). Cached for a day so it moves on by itself. */
async function yearsInProduction() {
  "use cache";
  cacheLife("days");
  const starts = experience.map((job) => new Date(`1 ${job.period.split(" - ")[0]}`));
  const first = Math.min(...starts.map((d) => d.getTime()));
  const years = (Date.now() - first) / (365.25 * 24 * 3600 * 1000);
  const half = Math.floor(years * 2) / 2;
  return `${half}+`;
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-2xl bg-foreground/4 px-3 py-2.5 dark:bg-white/5">
      <span className="text-xl leading-none font-bold tracking-tight tabular-nums">
        {value}
      </span>
      <span className="text-[11px] leading-tight text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

async function Contributions() {
  const data = await getContributions();
  return data ? data.total.toLocaleString("en-US") : "–";
}

/** At-a-glance numbers under the bio: years shipping, projects, commits. */
export async function ProfileStats() {
  const [years, projects] = await Promise.all([
    yearsInProduction(),
    getProjects(),
  ]);

  return (
    <div className="grid grid-cols-3 gap-2">
      <Stat value={years} label="Years in production" />
      <Stat value={projects.length} label="Projects shipped" />
      <Stat
        value={
          <Suspense fallback={<span className="text-muted-foreground/50">…</span>}>
            <Contributions />
          </Suspense>
        }
        label="Contributions this year"
      />
    </div>
  );
}
