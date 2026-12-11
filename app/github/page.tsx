"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CircleDot,
  GitFork,
  Github,
  MapPin,
  RefreshCw,
  Star,
  Users,
} from "@/lib/icons";
import { useStore } from "@/lib/store";
import { useGitHub } from "@/lib/useGitHub";
import { SNAKE_URL, CONTRIB_URL } from "@/lib/github";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";

export default function GitHubPage() {
  const { content } = useStore();
  const username = content.identity.username;
  const { data, loading, error, reload } = useGitHub(username);
  const [snakeFailed, setSnakeFailed] = useState(false);

  const repoList = useMemo(() => data?.repos.slice(0, 12) ?? [], [data]);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="GitHub integration"
          title={
            <>
              Live signal from <span className="neon-text">GitHub</span>.
            </>
          }
          description="All numbers on this page come from the GitHub REST API. No mock data."
        />
        <button type="button" onClick={reload} className="btn btn-ghost" disabled={loading}>
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          {loading ? "Syncing…" : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="glass mt-6 border-amber-400/25 p-4 text-sm text-amber-200/90">
          {error}{" "}
          <span className="text-muted">
            Add a GITHUB_TOKEN environment variable to raise the rate limit.
          </span>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Public repos", value: data?.totals.repos ?? 0, icon: Github },
          { label: "Total stars", value: data?.totals.stars ?? 0, icon: Star },
          { label: "Followers", value: data?.profile.followers ?? 0, icon: Users },
          { label: "Languages", value: data?.totals.languages ?? 0, icon: CircleDot },
        ].map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.05}>
            <div className="glass flex items-center gap-4 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neon">
                <stat.icon size={17} />
              </span>
              <div>
                <p className="font-display text-2xl font-bold">
                  {loading && !data ? "—" : <Counter value={stat.value} />}
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Profile */}
        <div className="glass p-6">
          <div className="flex items-center gap-4">
            {data?.profile.avatarUrl ? (
              <img
                src={data.profile.avatarUrl}
                alt={username}
                className="h-16 w-16 rounded-2xl border border-neon/25 object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Github size={24} className="text-muted" />
              </div>
            )}
            <div>
              <p className="font-display text-lg font-semibold">
                {data?.profile.name || username}
              </p>
              <a
                href={data?.profile.htmlUrl || `https://github.com/${username}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] text-neon hover:underline"
              >
                @{data?.profile.login || username}
              </a>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {data?.profile.bio || content.identity.shortBio}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted">
            {(data?.profile.location || content.identity.location) && (
              <span className="inline-flex items-center gap-1">
                <MapPin size={11} /> {data?.profile.location || content.identity.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Activity size={11} />{" "}
              {data
                ? `joined ${new Date(data.profile.createdAt).getFullYear()}`
                : "syncing"}
            </span>
          </div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost mt-5 w-full"
          >
            Open GitHub profile <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Languages */}
        <div className="glass p-6">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Language distribution</p>
            <span className="font-mono text-[10px] text-muted">
              {data?.repos.length ?? 0} repos scanned
            </span>
          </div>
          {data && data.languages.length > 0 ? (
            <>
              <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                {data.languages.map((lang, index) => (
                  <div
                    key={lang.name}
                    className="h-full"
                    style={{
                      width: `${lang.percent}%`,
                      background: ["#39FF88", "#00D9FF", "#A970FF", "#F5F7F6", "#22e6a4", "#5b8cff", "#ff7ab6", "#ffcf5b"][index % 8],
                    }}
                    title={`${lang.name} ${lang.percent}%`}
                  />
                ))}
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {data.languages.map((lang, index) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2"
                  >
                    <span className="flex items-center gap-2 text-[12px]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background: ["#39FF88", "#00D9FF", "#A970FF", "#F5F7F6", "#22e6a4", "#5b8cff", "#ff7ab6", "#ffcf5b"][index % 8],
                        }}
                      />
                      {lang.name}
                    </span>
                    <span className="font-mono text-[10px] text-muted">{lang.percent}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-5 space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="skeleton h-9 w-full" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Snake + contributions */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="glass overflow-hidden p-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Contribution snake</p>
            <span className="chip">daily</span>
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-3">
            {content.settings.snakeEnabled && !snakeFailed ? (
              <img
                src={SNAKE_URL(username)}
                alt={`GitHub contribution snake for ${username}`}
                className="w-full"
                onError={() => setSnakeFailed(true)}
              />
            ) : (
              <div className="py-6 text-center">
                <p className="text-sm text-muted">
                  The snake image was not found yet.
                </p>
                <p className="mt-2 font-mono text-[11px] text-muted/80">
                  Add the included workflow to the {username}/{username} profile
                  repository. It writes to the “output” branch on a daily schedule.
                </p>
                <a
                  href={`https://github.com/${username}/${username}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost mt-4"
                >
                  Open profile repo
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="glass overflow-hidden p-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Contribution graph</p>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] text-neon hover:underline"
            >
              view on github
            </a>
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white p-3">
            <img
              src={CONTRIB_URL(username)}
              alt={`Contribution chart for ${username}`}
              className="w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Repos */}
      <div className="mt-10">
        <div className="flex items-end justify-between">
          <p className="eyebrow">Repository feed</p>
          <span className="font-mono text-[10px] text-muted">
            sorted by stars
          </span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {loading &&
            !data &&
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="glass p-5">
                <div className="skeleton h-5 w-1/3" />
                <div className="skeleton mt-3 h-3 w-full" />
                <div className="skeleton mt-2 h-3 w-2/3" />
              </div>
            ))}
          {repoList.map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="glass glass-hover group p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-sm font-semibold text-chalk group-hover:text-neon">
                  {repo.name}
                </p>
                <ArrowUpRight size={14} className="shrink-0 text-muted group-hover:text-neon" />
              </div>
              <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-muted">
                {repo.description || "No description."}
              </p>
              <div className="mt-3 flex items-center gap-4 font-mono text-[10px] text-muted">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-neon/70" />
                    {repo.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star size={10} /> {repo.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork size={10} /> {repo.forks}
                </span>
                <span className="ml-auto">
                  {new Date(repo.pushedAt).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </a>
          ))}
        </div>

        {!loading && data && data.repos.length === 0 && (
          <div className="glass mt-4 p-8 text-center text-sm text-muted">
            This account has no public repositories yet. The feed will fill when one is
            pushed.
          </div>
        )}
      </div>
    </div>
  );
}
