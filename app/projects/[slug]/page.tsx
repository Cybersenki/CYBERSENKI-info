"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, Sparkles } from "@/lib/icons";
import { useStore } from "@/lib/store";

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const { content, hydrated } = useStore();
  const project = content.projects.find((item) => item.slug === params.slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 pt-40 pb-20 text-center">
        <p className="eyebrow">404 // signal lost</p>
        <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
          {hydrated ? "This case study is not in the archive." : "Loading case study…"}
        </h1>
        {hydrated && (
          <>
            <p className="mt-3 text-sm text-muted">
              It may have been renamed or removed in the Portfolio Manager.
            </p>
            <Link href="/projects" className="btn btn-primary mt-7">
              <ArrowLeft size={14} /> Back to projects
            </Link>
          </>
        )}
      </div>
    );
  }

  const related = content.projects
    .filter((item) => item.id !== project.id && item.category === project.category)
    .slice(0, 3);
  const paragraphs = (project.description || project.tagline).split("\n").filter(Boolean);

  return (
    <div className="mx-auto max-w-5xl px-5 pt-32 pb-10">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition hover:text-neon"
      >
        <ArrowLeft size={13} /> back to archive
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="chip border-neon/30 bg-neon/10 text-neon">{project.category}</span>
        {project.featured && <span className="chip">featured</span>}
        <span className="chip">{project.year || "current"}</span>
      </div>

      <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-3 max-w-2xl text-base text-muted">{project.tagline}</p>

      <div className="mt-6 flex flex-wrap gap-2.5">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Github size={15} /> Repository
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
            Live demo <ArrowUpRight size={15} />
          </a>
        )}
      </div>

      <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/12">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="aspect-[16/9] w-full object-cover"
          />
        ) : (
          <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-neon/10 via-transparent to-cyber/10 sm:h-64">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
              <Sparkles size={16} className="text-neon/70" /> case study
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_260px]">
        <div className="prose-cyber">
          <p className="eyebrow">Case study</p>
          <div className="mt-4 space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line text-[15px] leading-8 text-[#b9c4bf]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="glass p-5">
            <p className="eyebrow">Stack</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.length > 0
                ? project.tech.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))
                : <span className="text-xs text-muted">Not listed</span>}
            </div>
          </div>
          <div className="glass p-5 font-mono text-[11px]">
            <p className="eyebrow">Meta</p>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between gap-3">
                <span className="text-muted">category</span>
                <span className="text-right">{project.category}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">year</span>
                <span>{project.year || "—"}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">links</span>
                <span>
                  {[project.github, project.demo].filter(Boolean).length} attached
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <p className="eyebrow">Related work</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.slug}`}
                className="glass glass-hover group p-4"
              >
                <p className="font-display text-sm font-semibold group-hover:text-neon">
                  {item.title}
                </p>
                <p className="mt-1.5 line-clamp-2 text-[12px] text-muted">{item.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
