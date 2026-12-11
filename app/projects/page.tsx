"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  GitFork,
  Github,
  Search,
  SlidersHorizontal,
  Star,
  Sparkles,
} from "@/lib/icons";
import { useStore } from "@/lib/store";
import { useGitHub } from "@/lib/useGitHub";
import SectionHeading from "@/components/SectionHeading";

export default function ProjectsPage() {
  const { content } = useStore();
  const { data, loading, error } = useGitHub(content.identity.username);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [tech, setTech] = useState("All");
  const reduce = useReducedMotion();

  const manual = content.projects;
  const repos = data?.repos ?? [];

  const categories = useMemo(
    () => ["All", "Featured", ...Array.from(new Set(manual.map((p) => p.category)))],
    [manual],
  );

  const techs = useMemo(() => {
    const set = new Set<string>();
    manual.forEach((project) => project.tech.forEach((item) => set.add(item)));
    repos.forEach((repo) => repo.language && set.add(repo.language));
    return ["All", ...Array.from(set).sort()];
  }, [manual, repos]);

  const filteredManual = manual.filter((project) => {
    const inQuery = `${project.title} ${project.tagline} ${project.description} ${project.tech.join(" ")}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const inCategory =
      category === "All" ||
      (category === "Featured" ? project.featured : project.category === category);
    const inTech = tech === "All" || project.tech.includes(tech);
    return inQuery && inCategory && inTech;
  });

  const filteredRepos = repos.filter((repo) => {
    const inQuery = `${repo.name} ${repo.description ?? ""} ${repo.topics.join(" ")}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const inCategory = category === "All" || category === "Featured";
    const inTech = tech === "All" || repo.language === tech;
    return inQuery && inCategory && inTech;
  });

  const total = filteredManual.length + filteredRepos.length;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10">
      <SectionHeading
        eyebrow="Work archive"
        title={
          <>
            Systems, experiments and <span className="neon-text">shipped things</span>.
          </>
        }
        description="Case studies live here in the HQ. Public repositories load live from the GitHub API, so the list stays current."
      />

      <div className="mt-8 flex flex-col gap-3">
        <div className="glass flex items-center gap-2 px-3.5 py-2">
          <Search size={15} className="text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, tech and topics…"
            aria-label="Search projects"
            className="w-full bg-transparent py-1 text-sm outline-none placeholder:text-muted/70"
          />
          <span className="shrink-0 font-mono text-[10px] text-muted">{total} results</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal size={13} className="text-muted" />
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-lg border px-3 py-1.5 text-[12px] transition ${
                category === item
                  ? "border-neon/50 bg-neon/10 text-neon"
                  : "border-white/12 bg-white/[0.03] text-muted hover:text-chalk"
              }`}
            >
              {item}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <label htmlFor="tech-filter" className="font-mono text-[10px] uppercase tracking-widest text-muted">
              tech
            </label>
            <select
              id="tech-filter"
              value={tech}
              onChange={(event) => setTech(event.target.value)}
              className="input !w-auto !py-1.5 text-[12px]"
            >
              {techs.map((item) => (
                <option key={item} value={item} className="bg-[#0D1210]">
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && !loading && (
        <div className="glass mt-6 border-amber-400/25 p-4 text-sm text-amber-200/90">
          GitHub feed: {error} Case studies still work.
        </div>
      )}

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredManual.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.18) }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="glass glass-hover group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10">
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
                  {project.featured && (
                    <span className="absolute left-3 top-3 rounded-md border border-neon/40 bg-black/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-neon backdrop-blur">
                      featured
                    </span>
                  )}
                  <span className="absolute right-3 top-3 chip border-white/20 bg-black/50 backdrop-blur">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-lg font-semibold group-hover:text-neon">
                    {project.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-muted">
                    {project.tagline || project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neon">
                    open case study <ArrowUpRight size={12} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}

          {filteredRepos.map((repo, index) => (
            <motion.a
              key={`repo-${repo.id}`}
              layout
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.18) }}
              className="glass glass-hover group flex h-full flex-col p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-muted group-hover:text-neon">
                  <Github size={16} />
                </span>
                <span className="chip">github</span>
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold group-hover:text-neon">
                {repo.name}
              </h2>
              <p className="mt-1.5 line-clamp-3 flex-1 text-[13px] leading-relaxed text-muted">
                {repo.description || "No repository description yet."}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {repo.language && <span className="chip">{repo.language}</span>}
                {repo.topics.slice(0, 2).map((topic) => (
                  <span key={topic} className="chip">
                    {topic}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-muted">
                <span className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star size={11} /> {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork size={11} /> {repo.forks}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-neon/80">
                  repository <ArrowUpRight size={11} />
                </span>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>

      {loading && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="glass p-5">
              <div className="skeleton h-9 w-9" />
              <div className="skeleton mt-4 h-5 w-2/3" />
              <div className="skeleton mt-3 h-3 w-full" />
              <div className="skeleton mt-2 h-3 w-4/5" />
              <div className="skeleton mt-5 h-4 w-24" />
            </div>
          ))}
        </div>
      )}

      {!loading && total === 0 && (
        <div className="glass mt-8 p-12 text-center">
          <p className="font-display text-lg font-semibold">No results</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Change the filters or add a case study in the Portfolio Manager.
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setTech("All");
              }}
              className="btn btn-ghost"
            >
              Clear filters
            </button>
            <Link href="/admin" className="btn btn-primary">
              Add project
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
