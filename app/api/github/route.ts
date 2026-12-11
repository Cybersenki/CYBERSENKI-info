import { NextResponse } from "next/server";
import type { GitHubData, GitHubRepo } from "@/lib/github";

export const revalidate = 900;

type ApiRepo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  updated_at: string;
  pushed_at: string;
  archived: boolean;
  fork: boolean;
};

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("user") || "Cybersenki";
  const user = raw.replace(/[^a-zA-Z0-9-]/g, "");
  if (!user) {
    return NextResponse.json({ error: "Invalid username" }, { status: 400 });
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Cybersenki-HQ",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`, {
        headers,
        next: { revalidate },
      }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate },
      }),
    ]);

    if (!profileRes.ok) {
      return NextResponse.json(
        {
          error:
            profileRes.status === 404
              ? `GitHub user "${user}" was not found.`
              : `GitHub API error (${profileRes.status}).`,
        },
        { status: profileRes.status === 404 ? 404 : 502 },
      );
    }

    const profile = await profileRes.json();
    const rawRepos: ApiRepo[] = reposRes.ok ? await reposRes.json() : [];

    const repos: GitHubRepo[] = rawRepos
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        url: repo.html_url,
        homepage: repo.homepage,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        topics: repo.topics ?? [],
        updatedAt: repo.updated_at,
        pushedAt: repo.pushed_at,
        archived: repo.archived,
        fork: repo.fork,
      }))
      .sort((a, b) => b.stars - a.stars || +new Date(b.pushedAt) - +new Date(a.pushedAt));

    const languageMap = new Map<string, number>();
    for (const repo of rawRepos) {
      if (repo.language) {
        languageMap.set(repo.language, (languageMap.get(repo.language) ?? 0) + 1);
      }
    }
    const langTotal = [...languageMap.values()].reduce((sum, n) => sum + n, 0) || 1;
    const languages = [...languageMap.entries()]
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / langTotal) * 1000) / 10,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const data: GitHubData = {
      profile: {
        login: profile.login,
        name: profile.name,
        bio: profile.bio,
        avatarUrl: profile.avatar_url,
        htmlUrl: profile.html_url,
        followers: profile.followers,
        following: profile.following,
        publicRepos: profile.public_repos,
        location: profile.location,
        company: profile.company,
        blog: profile.blog,
        createdAt: profile.created_at,
      },
      repos,
      languages,
      totals: {
        repos: repos.length,
        stars: repos.reduce((sum, repo) => sum + repo.stars, 0),
        forks: repos.reduce((sum, repo) => sum + repo.forks, 0),
        languages: languageMap.size,
      },
      rateLimit: profileRes.headers.get("x-ratelimit-remaining")
        ? {
            remaining: Number(profileRes.headers.get("x-ratelimit-remaining")),
            reset: Number(profileRes.headers.get("x-ratelimit-reset")),
          }
        : undefined,
    };

    return NextResponse.json(data, {
      headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600" },
    });
  } catch {
    return NextResponse.json(
      { error: "Could not reach the GitHub API. Check the network or add GITHUB_TOKEN." },
      { status: 502 },
    );
  }
}
