export type GitHubRepo = {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string;
  pushedAt: string;
  archived: boolean;
  fork: boolean;
};

export type GitHubData = {
  profile: {
    login: string;
    name: string | null;
    bio: string | null;
    avatarUrl: string;
    htmlUrl: string;
    followers: number;
    following: number;
    publicRepos: number;
    location: string | null;
    company: string | null;
    blog: string | null;
    createdAt: string;
  };
  repos: GitHubRepo[];
  languages: { name: string; count: number; percent: number }[];
  totals: { stars: number; forks: number; repos: number; languages: number };
  rateLimit?: { remaining: number; reset: number };
};

export const SNAKE_URL = (user: string) =>
  `https://raw.githubusercontent.com/${user}/${user}/output/snake.svg`;

export const CONTRIB_URL = (user: string) =>
  `https://ghchart.rshah.org/39FF88/${user}`;
