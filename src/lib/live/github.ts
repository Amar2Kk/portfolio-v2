import { cacheLife } from "next/cache";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};
export type Contributions = { total: number; weeks: ContributionDay[][] };

const levels = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

type CalendarDay = {
  date: string;
  contributionCount: number;
  contributionLevel: keyof typeof levels;
};

export async function getContributions(): Promise<Contributions | null> {
  "use cache";
  cacheLife("hours");
  try {
    const token = process.env.GITHUB_TOKEN;
    if (!token) throw new Error();
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `{
        viewer { contributionsCollection { contributionCalendar {
          totalContributions
          weeks { firstDay contributionDays { date contributionCount contributionLevel } }
        } } }
      }`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error();
    const { data, errors } = await response.json();
    if (errors?.length) throw new Error();
    const calendar: {
      totalContributions: number;
      weeks: { firstDay: string; contributionDays: CalendarDay[] }[];
    } = data.viewer.contributionsCollection.contributionCalendar;
    // GitHub may omit days outside the year at either edge of the grid.
    const weeks = calendar.weeks
      .slice(-53)
      .map(({ firstDay, contributionDays }) => {
        const start = new Date(firstDay);
        start.setUTCDate(start.getUTCDate() - start.getUTCDay());
        return Array.from({ length: 7 }, (_, i): ContributionDay => {
          const date = new Date(start.getTime() + i * 86400000)
            .toISOString()
            .slice(0, 10);
          const day = contributionDays.find((d) => d.date === date);
          return {
            date,
            count: day?.contributionCount ?? 0,
            level: day ? levels[day.contributionLevel] : 0,
          };
        });
      });
    return { total: calendar.totalContributions, weeks };
  } catch {
    console.warn("GitHub contributions unavailable");
    return null;
  }
}
