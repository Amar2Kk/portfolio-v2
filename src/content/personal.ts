// Personal, non-work content for the bento tiles. Edit freely.

export type Hobby = { name: string; note: string; emoji: string };

export const hobbies: Hobby[] = [
  { name: "Gaming", note: "Hero shooters and anything new on Steam", emoji: "🎮" },
  { name: "Building PCs", note: "Picking parts, cable management, the lot", emoji: "🖥️" },
  { name: "Swimming", note: "The one place without a screen", emoji: "🏊" },
  { name: "Books", note: "Always one in progress", emoji: "📚" },
];

// Steam Replay 2026 (store.steampowered.com/replay/76561198370705174/2026)
export const steamReplay = {
  year: 2026,
  url: "https://store.steampowered.com/replay/76561198370705174/2026",
  gamesPlayed: 55,
  achievements: 333,
  longestStreakDays: 63,
  sessions: 1288,
  topGame: { name: "Marvel Rivals", share: 21, hours: 659, appId: 2767030 },
};

export const steamProfile = {
  name: "Pizza Time",
  url: "https://steamcommunity.com/profiles/76561198370705174",
};

// "Currently" tile. Keep each line short.
export const currently = {
  updated: "Dec 2026",
  building: "This portfolio, again",
  learning: "Agentic coding workflows",
  playing: "Deadlock and ROB RUN",
};

// Accounting → code timeline (facts from portfolio-content.md).
export type Milestone = { year: string; title: string; detail: string };

export const journey: Milestone[] = [
  { year: "2018", title: "Commerce degree", detail: "Accounting, Thebes Academy" },
  { year: "2023", title: "Full-stack bootcamp", detail: "Route IT Training Center" },
  { year: "2024", title: "First dev job", detail: "Itqan Software" },
  { year: "2025", title: "Sole engineer", detail: "Sehatech, reporting to the CEO" },
];
