"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Star, GitFork, Sparkles } from "@/lib/icons";
import { useStore } from "@/lib/store";
import { useGitHub } from "@/lib/useGitHub";

export default function FeaturedProjects() {
  const { content } = useStore();
  const { data, loading, error } = useGitHub(content.identity.username);

  const manual = content.projects.filter((project) => project.featured).slice(0, 3);
  const repos = (data?.repos ?? []).slice(0, Math.max(0, 3 - manual.length));

  if (!loading && manual.length === 0 && repos.length === 0) {
    return (
      <div className="glass p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Project feed empty
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          {error
            ? `GitHub said: ${error}`
            : "No public repositories were found. Add a project in the Portfolio Manager or push a repository to GitHub."}
        </p>
        <Link href="/admin" className="btn btn-ghost mt-5">
          Open Portfolio Manager
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {manual.map((project, index) => (
        <Link
          key={project.id}
          href={`/projects/${project.slug}`}
          className="glass glass-hover group flex flex-col overflow-hidden"
        >
          <div className="relative h-40 overflow-hidden border-b border-white/10">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-neon/10 to-cyber/5">
                <Sparkles size={26} className="text-neon/70" />
              </div>
            )}
            <span className="absolute left-3 top-3 rounded-md border border-neon/30 bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-neon backdrop-blur">
              {index === 0 ? "featured" : project.category}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-lg font-semibold">{project.title}</h3>
            <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-muted">
              {project.tagline || project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
            <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-neon">
              Case study <ArrowUpRight size={12} />
            </span>
          </div>
        </Link>
      ))}

      {loading &&
        Array.from({ length: Math.min(3, 3 - manual.length) }).map((_, index) => (
          <div key={`skeleton-${index}`} className="glass overflow-hidden p-5">
            <div className="skeleton h-32 w-full" />
            <div className="skeleton mt-4 h-4 w-2/3" />
            <div className="skeleton mt-2 h-3 w-full" />
            <div className="skeleton mt-2 h-3 w-4/5" />
          </div>
        ))}

      {repos.map((repo) => (
        <a
          key={repo.id}
          href={repo.url}
          target="_blank"
          rel="noreferrer"
          className="glass glass-hover group flex flex-col p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-muted">
              <Github size={16} />
            </span>
            <span className="chip">live repo</span>
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold group-hover:text-neon">
            {repo.name}
          </h3>
          <p className="mt-1.5 line-clamp-3 flex-1 text-[13px] leading-relaxed text-muted">
            {repo.description || "No repository description yet."}
          </p>
          <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-neon/80" />
              {repo.language || "Mixed"}
            </span>
            <span className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Star size={11} /> {repo.stars}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork size={11} /> {repo.forks}
              </span>
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
