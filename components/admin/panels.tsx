"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  GripVertical,
  Plus,
  Save,
  Trash2,
  Upload,
  Workflow,
} from "@/lib/icons";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/Toast";
import { ImageField, Modal, PanelHeader, TextArea, TextField, Toggle } from "./fields";
import type { Content, Design, JourneyItem, Project, Skill } from "@/lib/content";
import { projectCategories } from "@/lib/content";
import { SNAKE_URL } from "@/lib/github";
import { SNAKE_WORKFLOW } from "@/lib/snake";

const uid = () => Math.random().toString(36).slice(2, 10);
const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const PRESETS = [
  "/art/mascot.jpg",
  "/art/hero-banner.jpg",
  "/art/design-logo.jpg",
  "/art/design-brand.jpg",
  "/art/design-collage.jpg",
];

/* ------------------------------------------------------------------ */
/* OVERVIEW                                                            */
/* ------------------------------------------------------------------ */

export function OverviewPanel({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { content, saveState } = useStore();
  const stats = [
    { label: "Case studies", value: content.projects.length, tab: "projects" },
    { label: "Design pieces", value: content.designs.length, tab: "designs" },
    { label: "Skills", value: content.skills.length, tab: "skills" },
    {
      label: "Featured",
      value: content.projects.filter((project) => project.featured).length,
      tab: "projects",
    },
  ];

  return (
    <div>
      <PanelHeader
        title={`Welcome back, ${content.identity.brand}`}
        description="Everything here saves to this browser immediately. Use Export in Settings to keep a backup."
        action={
          <span className="chip border-neon/30 bg-neon/10 text-neon">
            {saveState === "saved" ? "saved" : saveState === "saving" ? "saving…" : "auto-save on"}
          </span>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => onNavigate(stat.tab)}
            className="glass glass-hover p-5 text-left"
          >
            <p className="font-display text-3xl font-bold text-neon">{stat.value}</p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              {stat.label}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="glass p-5">
          <p className="eyebrow">Identity snapshot</p>
          <div className="mt-4 flex items-center gap-3">
            <img
              src={content.identity.avatar || "/art/mascot.jpg"}
              alt=""
              className="h-14 w-14 rounded-xl border border-neon/25 object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold">
                {content.identity.brand}
              </p>
              <p className="truncate font-mono text-[10px] text-muted">
                @{content.identity.username}
              </p>
            </div>
          </div>
          <p className="mt-4 line-clamp-2 text-[13px] text-muted">{content.identity.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate("identity")}
              className="btn btn-ghost !py-1.5 !text-[12px]"
            >
              Edit identity
            </button>
            <Link href="/" className="btn btn-ghost !py-1.5 !text-[12px]">
              View site <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

        <div className="glass p-5">
          <p className="eyebrow">GitHub sync</p>
          <a
            href={`https://github.com/${content.identity.username}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-neon/35"
          >
            <Github size={18} className="text-neon" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm">github.com/{content.identity.username}</span>
              <span className="font-mono text-[10px] text-muted">
                live data on the public GitHub page
              </span>
            </span>
            <ExternalLink size={13} className="text-muted" />
          </a>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate("github")}
              className="btn btn-ghost !py-1.5 !text-[12px]"
            >
              <Workflow size={12} /> Integrations
            </button>
            <button
              type="button"
              onClick={() => onNavigate("readme")}
              className="btn btn-ghost !py-1.5 !text-[12px]"
            >
              <FileText size={12} /> README
            </button>
          </div>
        </div>
      </div>

      <div className="glass mt-5 border-cyber/20 p-5">
        <p className="text-[13px] leading-relaxed text-muted">
          <span className="font-semibold text-chalk">How saving works:</span> changes persist in
          this browser. To move the content to another machine, open{" "}
          <button
            type="button"
            onClick={() => onNavigate("settings")}
            className="text-cyber underline underline-offset-2"
          >
            Settings → Export data
          </button>{" "}
          and import the JSON file there.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* IDENTITY                                                            */
/* ------------------------------------------------------------------ */

export function IdentityPanel() {
  const { content, update } = useStore();
  const identity = content.identity;
  const set = (patch: Partial<typeof identity>) =>
    update({ identity: { ...identity, ...patch } });

  return (
    <div>
      <PanelHeader
        title="Identity"
        description="Brand name, GitHub username and contact details. The username drives every GitHub call on the site."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Brand name" value={identity.brand} onChange={(v) => set({ brand: v })} />
        <TextField
          label="GitHub username"
          value={identity.username}
          onChange={(v) => set({ username: v.replace(/\s/g, "") })}
          hint="Used by the GitHub API, snake image and README generator."
        />
        <TextField
          label="Profile URL"
          value={identity.profileUrl}
          onChange={(v) => set({ profileUrl: v })}
        />
        <TextField
          label="Contact email"
          value={identity.email}
          onChange={(v) => set({ email: v })}
          placeholder="you@example.com"
          hint="Required for the contact form to open a mail client."
        />
        <TextField label="Status" value={identity.status} onChange={(v) => set({ status: v })} />
        <TextField
          label="Location"
          value={identity.location}
          onChange={(v) => set({ location: v })}
        />
      </div>

      <div className="mt-4 space-y-4">
        <TextField label="Tagline" value={identity.tagline} onChange={(v) => set({ tagline: v })} />
        <TextField label="Headline" value={identity.headline} onChange={(v) => set({ headline: v })} />
        <TextArea label="Short bio" rows={2} value={identity.shortBio} onChange={(v) => set({ shortBio: v })} />
        <TextArea label="Full bio" rows={4} value={identity.bio} onChange={(v) => set({ bio: v })} />
        <TextField
          label="Typing roles"
          value={identity.roles.join(", ")}
          onChange={(v) =>
            set({ roles: v.split(",").map((item) => item.trim()).filter(Boolean) })
          }
          hint="Comma separated. These rotate in the hero headline."
        />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <ImageField
          label="Mascot / avatar"
          value={identity.mascot}
          onChange={(v) => set({ mascot: v, avatar: v })}
          presets={PRESETS}
        />
        <ImageField
          label="Hero banner"
          value={identity.banner}
          onChange={(v) => set({ banner: v })}
          presets={PRESETS}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ABOUT                                                               */
/* ------------------------------------------------------------------ */

export function AboutPanel() {
  const { content, update } = useStore();
  const about = content.about;
  const set = (patch: Partial<typeof about>) => update({ about: { ...about, ...patch } });

  const setJourney = (id: string, patch: Partial<JourneyItem>) =>
    set({
      journey: about.journey.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    });

  return (
    <div>
      <PanelHeader
        title="About page"
        description="Introduction, builder log entries, interests and the operating principle quote."
      />
      <div className="space-y-4">
        <TextArea label="Introduction" rows={4} value={about.intro} onChange={(v) => set({ intro: v })} />
        <TextArea
          label="Philosophy quote"
          rows={3}
          value={about.philosophy}
          onChange={(v) => set({ philosophy: v })}
        />
        <TextField
          label="Interests"
          value={about.interests.join(", ")}
          onChange={(v) =>
            set({ interests: v.split(",").map((item) => item.trim()).filter(Boolean) })
          }
          hint="Comma separated."
        />
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <p className="eyebrow">Builder log</p>
          <button
            type="button"
            onClick={() =>
              set({ journey: [...about.journey, { id: uid(), title: "New entry", text: "" }] })
            }
            className="btn btn-ghost !py-1.5 !text-[12px]"
          >
            <Plus size={12} /> Add entry
          </button>
        </div>
        <div className="space-y-3">
          {about.journey.map((item, index) => (
            <div key={item.id} className="glass-soft p-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-neon">0{index + 1}</span>
                <input
                  value={item.title}
                  onChange={(event) => setJourney(item.id, { title: event.target.value })}
                  className="input !py-1.5 flex-1 !text-[13px]"
                  aria-label="Entry title"
                />
                <button
                  type="button"
                  onClick={() => set({ journey: about.journey.filter((j) => j.id !== item.id) })}
                  aria-label="Delete entry"
                  className="rounded-lg border border-white/10 p-2 text-muted transition hover:border-rose-400/40 hover:text-rose-400"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <textarea
                value={item.text}
                onChange={(event) => setJourney(item.id, { text: event.target.value })}
                rows={2}
                aria-label="Entry text"
                className="input mt-2 resize-y !text-[12px]"
              />
            </div>
          ))}
          {about.journey.length === 0 && (
            <p className="glass-soft p-6 text-center text-sm text-muted">
              No entries yet. Add one to build the log.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PROJECTS                                                            */
/* ------------------------------------------------------------------ */

const emptyProject = (): Project => ({
  id: uid(),
  slug: "",
  title: "New project",
  tagline: "",
  description: "",
  category: "Web App",
  tech: [],
  image: "",
  github: "",
  demo: "",
  featured: false,
  year: String(new Date().getFullYear()),
});

export function ProjectsPanel() {
  const { content, update } = useStore();
  const { push } = useToast();
  const [draft, setDraft] = useState<Project | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const save = () => {
    if (!draft) return;
    if (!draft.title.trim()) {
      push("Give the project a title.", "error");
      return;
    }
    const clean: Project = {
      ...draft,
      slug: slugify(draft.slug || draft.title) || draft.id,
    };
    const exists = content.projects.some((project) => project.id === clean.id);
    const projects = exists
      ? content.projects.map((project) => (project.id === clean.id ? clean : project))
      : [...content.projects, clean];
    update({ projects });
    setDraft(null);
    push(exists ? "Project updated." : "Project added.");
  };

  const reorder = (from: number, to: number) => {
    const next = [...content.projects];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    update({ projects: next });
  };

  return (
    <div>
      <PanelHeader
        title="Projects"
        description="Case studies for the archive. Drag the handle to set the order. Live GitHub repositories show separately on the public page."
        action={
          <button
            type="button"
            onClick={() => {
              setDraft(emptyProject());
              setIsNew(true);
            }}
            className="btn btn-primary !py-2 !text-[12px]"
          >
            <Plus size={14} /> New project
          </button>
        }
      />

      <div className="space-y-2.5">
        {content.projects.map((project, index) => (
          <div
            key={project.id}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (dragIndex !== null && dragIndex !== index) reorder(dragIndex, index);
              setDragIndex(null);
            }}
            className={`glass flex items-center gap-3 p-3 transition ${
              dragIndex === index ? "border-neon/40 opacity-70" : ""
            }`}
          >
            <button
              type="button"
              aria-label="Drag to reorder"
              className="cursor-grab touch-none rounded-md p-1 text-muted hover:text-neon active:cursor-grabbing"
            >
              <GripVertical size={15} />
            </button>
            <div className="h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/5">
              {project.image ? (
                <img src={project.image} alt="" className="h-full w-full object-cover" />
              ) : (
                <span className="flex h-full items-center justify-center font-mono text-[9px] text-muted">
                  no img
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{project.title}</p>
              <p className="truncate font-mono text-[10px] text-muted">
                /{project.slug} · {project.category}
              </p>
            </div>
            {project.featured && <span className="chip hidden border-neon/30 text-neon sm:inline-flex">featured</span>}
            <button
              type="button"
              onClick={() => {
                setDraft(project);
                setIsNew(false);
              }}
              className="btn btn-ghost !px-3 !py-1.5 !text-[12px]"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                update({ projects: content.projects.filter((item) => item.id !== project.id) });
                push("Project deleted.", "info");
              }}
              aria-label={`Delete ${project.title}`}
              className="rounded-lg border border-white/10 p-2 text-muted transition hover:border-rose-400/40 hover:text-rose-400"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
        {content.projects.length === 0 && (
          <div className="glass p-10 text-center">
            <p className="text-sm text-muted">
              No case studies yet. Create one, or let the GitHub feed fill the page.
            </p>
            <button
              type="button"
              onClick={() => {
                setDraft(emptyProject());
                setIsNew(true);
              }}
              className="btn btn-ghost mt-4"
            >
              <Plus size={14} /> Add the first project
            </button>
          </div>
        )}
      </div>

      <Modal
        open={draft !== null}
        title={isNew ? "New project" : "Edit project"}
        onClose={() => setDraft(null)}
        wide
        footer={
          <>
            <button type="button" onClick={() => setDraft(null)} className="btn btn-ghost">
              Cancel
            </button>
            <button type="button" onClick={save} className="btn btn-primary">
              <Save size={14} /> Save project
            </button>
          </>
        }
      >
        {draft && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Title"
                value={draft.title}
                onChange={(v) => setDraft({ ...draft, title: v })}
              />
              <TextField
                label="Slug"
                value={draft.slug}
                onChange={(v) => setDraft({ ...draft, slug: v })}
                hint="Leave blank to build it from the title."
              />
            </div>
            <TextField
              label="Tagline"
              value={draft.tagline}
              onChange={(v) => setDraft({ ...draft, tagline: v })}
            />
            <TextArea
              label="Description"
              rows={6}
              value={draft.description}
              onChange={(v) => setDraft({ ...draft, description: v })}
              hint="Each new line becomes a paragraph on the case study page."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="label">Category</span>
                <select
                  value={draft.category}
                  onChange={(event) => setDraft({ ...draft, category: event.target.value })}
                  className="input"
                >
                  {projectCategories
                    .filter((item) => item !== "All")
                    .map((item) => (
                      <option key={item} value={item} className="bg-[#0D1210]">
                        {item}
                      </option>
                    ))}
                </select>
              </div>
              <TextField
                label="Year"
                value={draft.year}
                onChange={(v) => setDraft({ ...draft, year: v })}
              />
            </div>
            <TextField
              label="Tech stack"
              value={draft.tech.join(", ")}
              onChange={(v) =>
                setDraft({
                  ...draft,
                  tech: v.split(",").map((item) => item.trim()).filter(Boolean),
                })
              }
              hint="Comma separated. Used by the tech filter."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="GitHub URL"
                value={draft.github}
                onChange={(v) => setDraft({ ...draft, github: v })}
                placeholder="https://github.com/…"
              />
              <TextField
                label="Live demo URL"
                value={draft.demo}
                onChange={(v) => setDraft({ ...draft, demo: v })}
                placeholder="https://…"
              />
            </div>
            <ImageField
              label="Cover image"
              value={draft.image}
              onChange={(v) => setDraft({ ...draft, image: v })}
              presets={PRESETS}
            />
            <Toggle
              label="Featured"
              description="Featured projects appear in the home page selection."
              checked={draft.featured}
              onChange={(checked) => setDraft({ ...draft, featured: checked })}
            />
          </>
        )}
      </Modal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DESIGNS                                                             */
/* ------------------------------------------------------------------ */

const emptyDesign = (): Design => ({
  id: uid(),
  title: "New design",
  category: "Logo Design",
  tool: "Illustrator",
  description: "",
  image: "",
  year: String(new Date().getFullYear()),
});

export function DesignsPanel() {
  const { content, update } = useStore();
  const { push } = useToast();
  const [draft, setDraft] = useState<Design | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const save = () => {
    if (!draft) return;
    if (!draft.title.trim()) {
      push("Give the design a title.", "error");
      return;
    }
    const exists = content.designs.some((item) => item.id === draft.id);
    update({
      designs: exists
        ? content.designs.map((item) => (item.id === draft.id ? draft : item))
        : [...content.designs, draft],
    });
    setDraft(null);
    push(exists ? "Design updated." : "Design added.");
  };

  const reorder = (from: number, to: number) => {
    const next = [...content.designs];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    update({ designs: next });
  };

  return (
    <div>
      <PanelHeader
        title="Design studio"
        description="Graphic work for the public studio page, with category and tool filters."
        action={
          <button
            type="button"
            onClick={() => setDraft(emptyDesign())}
            className="btn btn-primary !py-2 !text-[12px]"
          >
            <Plus size={14} /> New design
          </button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {content.designs.map((design, index) => (
          <div
            key={design.id}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (dragIndex !== null && dragIndex !== index) reorder(dragIndex, index);
              setDragIndex(null);
            }}
            className={`glass group overflow-hidden ${
              dragIndex === index ? "border-neon/40 opacity-70" : ""
            }`}
          >
            <div className="relative aspect-[4/3] bg-white/5">
              {design.image ? (
                <img src={design.image} alt="" className="h-full w-full object-cover" />
              ) : (
                <span className="flex h-full items-center justify-center font-mono text-[10px] text-muted">
                  no image
                </span>
              )}
              <span className="absolute left-2 top-2 cursor-grab rounded-md bg-black/55 p-1.5 text-white/80 backdrop-blur">
                <GripVertical size={12} />
              </span>
            </div>
            <div className="p-3.5">
              <p className="truncate text-sm font-medium">{design.title}</p>
              <p className="mt-0.5 font-mono text-[10px] text-muted">
                {design.category} · {design.tool}
              </p>
              <div className="mt-2.5 flex gap-2">
                <button
                  type="button"
                  onClick={() => setDraft(design)}
                  className="btn btn-ghost flex-1 !py-1.5 !text-[11px]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    update({ designs: content.designs.filter((item) => item.id !== design.id) });
                    push("Design deleted.", "info");
                  }}
                  aria-label={`Delete ${design.title}`}
                  className="rounded-lg border border-white/10 px-2.5 text-muted transition hover:border-rose-400/40 hover:text-rose-400"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {content.designs.length === 0 && (
          <div className="glass col-span-full p-10 text-center text-sm text-muted">
            The studio is empty. Add the first piece.
          </div>
        )}
      </div>

      <Modal
        open={draft !== null}
        title={draft && content.designs.some((item) => item.id === draft.id) ? "Edit design" : "New design"}
        onClose={() => setDraft(null)}
        wide
        footer={
          <>
            <button type="button" onClick={() => setDraft(null)} className="btn btn-ghost">
              Cancel
            </button>
            <button type="button" onClick={save} className="btn btn-primary">
              <Save size={14} /> Save design
            </button>
          </>
        }
      >
        {draft && (
          <>
            <TextField
              label="Title"
              value={draft.title}
              onChange={(v) => setDraft({ ...draft, title: v })}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField
                label="Category"
                value={draft.category}
                onChange={(v) => setDraft({ ...draft, category: v })}
                hint="Logo Design, Brand Identity, Photoshop Art…"
              />
              <TextField
                label="Tool"
                value={draft.tool}
                onChange={(v) => setDraft({ ...draft, tool: v })}
              />
              <TextField
                label="Year"
                value={draft.year}
                onChange={(v) => setDraft({ ...draft, year: v })}
              />
            </div>
            <TextArea
              label="Description"
              rows={3}
              value={draft.description}
              onChange={(v) => setDraft({ ...draft, description: v })}
            />
            <ImageField
              label="Artwork"
              value={draft.image}
              onChange={(v) => setDraft({ ...draft, image: v })}
              presets={PRESETS}
            />
          </>
        )}
      </Modal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SKILLS                                                              */
/* ------------------------------------------------------------------ */

export function SkillsPanel() {
  const { content, update } = useStore();
  const { push } = useToast();

  const setSkill = (id: string, patch: Partial<Skill>) =>
    update({
      skills: content.skills.map((skill) => (skill.id === id ? { ...skill, ...patch } : skill)),
    });

  return (
    <div>
      <PanelHeader
        title="Skills"
        description="Names, categories and levels. The public Skills page builds itself from this list."
        action={
          <button
            type="button"
            onClick={() =>
              update({
                skills: [
                  ...content.skills,
                  {
                    id: uid(),
                    name: "New skill",
                    level: 70,
                    category: "Development",
                    note: "",
                  },
                ],
              })
            }
            className="btn btn-primary !py-2 !text-[12px]"
          >
            <Plus size={14} /> Add skill
          </button>
        }
      />

      <div className="space-y-3">
        {content.skills.map((skill) => (
          <div key={skill.id} className="glass p-4">
            <div className="grid gap-3 sm:grid-cols-[1.4fr_0.8fr_auto]">
              <TextField
                label="Skill name"
                value={skill.name}
                onChange={(v) => setSkill(skill.id, { name: v })}
              />
              <TextField
                label="Category"
                value={skill.category}
                onChange={(v) => setSkill(skill.id, { category: v })}
              />
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => {
                    update({ skills: content.skills.filter((item) => item.id !== skill.id) });
                    push("Skill removed.", "info");
                  }}
                  aria-label={`Delete ${skill.name}`}
                  className="mb-0.5 rounded-lg border border-white/10 p-2.5 text-muted transition hover:border-rose-400/40 hover:text-rose-400"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="mt-3 grid items-end gap-3 sm:grid-cols-[1fr_2fr]">
              <div>
                <span className="label">Level — {skill.level}%</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={skill.level}
                  onChange={(event) => setSkill(skill.id, { level: Number(event.target.value) })}
                  aria-label={`${skill.name} level`}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-[#39FF88]"
                />
              </div>
              <TextField
                label="Note"
                value={skill.note}
                onChange={(v) => setSkill(skill.id, { note: v })}
              />
            </div>
          </div>
        ))}
        {content.skills.length === 0 && (
          <div className="glass p-10 text-center text-sm text-muted">
            No skills yet. Add one to start the matrix.
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* GITHUB                                                              */
/* ------------------------------------------------------------------ */

export function GitHubPanel() {
  const { content, update } = useStore();
  const { push } = useToast();
  const [copied, setCopied] = useState(false);

  const copyWorkflow = async () => {
    try {
      await navigator.clipboard.writeText(SNAKE_WORKFLOW);
      setCopied(true);
      push("Workflow YAML copied. Paste it into the profile repo.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      push("Copy failed. Select the YAML manually.", "error");
    }
  };

  return (
    <div>
      <PanelHeader
        title="GitHub integration"
        description="Connect the site to the GitHub account and enable the daily contribution snake."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="GitHub username"
          value={content.identity.username}
          onChange={(v) =>
            update({ identity: { ...content.identity, username: v.replace(/\s/g, "") } })
          }
          hint="The public GitHub page, project feed and snake all use this name."
        />
        <div>
          <span className="label">Profile repository</span>
          <div className="flex gap-2">
            <input
              readOnly
              value={`${content.identity.username}/${content.identity.username}`}
              className="input !text-[12px] text-muted"
            />
            <a
              href={`https://github.com/${content.identity.username}/${content.identity.username}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost !px-3"
              aria-label="Open profile repository"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <Toggle
          label="Contribution snake"
          description="Show the animated snake from the output branch of the profile repository."
          checked={content.settings.snakeEnabled}
          onChange={(checked) =>
            update({ settings: { ...content.settings, snakeEnabled: checked } })
          }
        />
        <Toggle
          label="Show GitHub section"
          description="Show the GitHub link in the main navigation."
          checked={content.settings.showGitHub}
          onChange={(checked) =>
            update({ settings: { ...content.settings, showGitHub: checked } })
          }
        />
      </div>

      <div className="glass mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <Workflow size={15} className="text-neon" />
            <p className="text-sm font-medium">Daily snake workflow</p>
          </div>
          <button type="button" onClick={copyWorkflow} className="btn btn-ghost !py-1.5 !text-[11px]">
            <Copy size={12} /> {copied ? "Copied" : "Copy YAML"}
          </button>
        </div>
        <div className="max-h-72 overflow-auto bg-black/30">
          <pre className="p-4 font-mono text-[11px] leading-relaxed text-muted">
            <code>{SNAKE_WORKFLOW}</code>
          </pre>
        </div>
      </div>

      <ol className="mt-4 space-y-1.5 pl-5 text-[12px] leading-relaxed text-muted">
        <li className="list-decimal">
          Open the profile repository <span className="font-mono text-chalk">{content.identity.username}/{content.identity.username}</span>.
        </li>
        <li className="list-decimal">
          Add the file <span className="font-mono text-chalk">.github/workflows/snake.yml</span> with the YAML above.
        </li>
        <li className="list-decimal">
          Run the workflow once from the Actions tab. It writes to the{" "}
          <span className="font-mono text-chalk">output</span> branch, then repeats daily.
        </li>
        <li className="list-decimal">
          The site reads{" "}
          <span className="break-all font-mono text-[10px] text-chalk">{SNAKE_URL(content.identity.username)}</span>.
        </li>
      </ol>

      <div className="glass mt-4 border-cyber/20 p-4 text-[12px] leading-relaxed text-muted">
        <span className="font-semibold text-chalk">Rate limits:</span> the public GitHub API allows
        60 requests per hour per IP. Set a{" "}
        <span className="font-mono text-cyber">GITHUB_TOKEN</span> environment variable on the
        server to raise it. Reponses are cached for 15 minutes.
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* README                                                              */
/* ------------------------------------------------------------------ */

export function ReadmePanel() {
  const { content } = useStore();
  const { push } = useToast();
  const { identity, about, skills, projects, designs, settings } = content;

  const markdown = useMemo(() => {
    const roleLine = identity.roles.join(" · ");
    const skillBullets = skills
      .map((skill) => `- **${skill.name}** — ${skill.level}% · ${skill.category}`)
      .join("\n");
    const projectBlock =
      projects.length > 0
        ? projects
            .map(
              (project) =>
                `- [**${project.title}**](${project.github || identity.profileUrl}) — ${
                  project.tagline || project.description.split("\n")[0]
                }${project.demo ? ` · [live demo](${project.demo})` : ""}`,
            )
            .join("\n")
        : `- See pinned repositories at [github.com/${identity.username}](${identity.profileUrl})`;
    const designBlock =
      designs.length > 0
        ? designs
            .map((design) => `- **${design.title}** — ${design.category} · ${design.tool} (${design.year})`)
            .join("\n")
        : "- Design portfolio available on request.";

    return `# ${identity.brand}

### ${identity.tagline}

${identity.bio}

**${identity.status}** · ${identity.location}

${roleLine}

---

## About

${about.intro}

> ${about.philosophy}

**Focus areas:** ${about.interests.join(" · ")}

---

## Skills

${skillBullets || "- Add skills in the Portfolio Manager."}

---

## Projects

${projectBlock}

---

## Design work

${designBlock}

---

## GitHub

[![GitHub](https://img.shields.io/badge/GitHub-${identity.username}-39FF88?style=flat-square&logo=github&logoColor=black)](${identity.profileUrl})

${
  settings.snakeEnabled
    ? `![Contribution snake](${SNAKE_URL(identity.username)})`
    : ""
}

---

## Contact

- GitHub: [@${identity.username}](${identity.profileUrl})
${identity.email ? `- Email: [${identity.email}](mailto:${identity.email})` : ""}

<sub>${settings.footerNote}</sub>
`;
  }, [identity, about, skills, projects, designs, settings]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      push("README copied to the clipboard.");
    } catch {
      push("Copy failed. Select the text manually.", "error");
    }
  };

  const download = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "README.md";
    link.click();
    URL.revokeObjectURL(url);
    push("README.md downloaded.");
  };

  return (
    <div>
      <PanelHeader
        title="README generator"
        description="Builds a profile README from the current content. Copy it or download it, then paste it into the profile repository."
        action={
          <div className="flex gap-2">
            <button type="button" onClick={copy} className="btn btn-ghost !py-2 !text-[12px]">
              <Copy size={13} /> Copy
            </button>
            <button type="button" onClick={download} className="btn btn-primary !py-2 !text-[12px]">
              <Download size={13} /> Download
            </button>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <FileText size={13} className="text-neon" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              README.md
            </span>
          </div>
          <textarea
            readOnly
            value={markdown}
            rows={26}
            aria-label="Generated README markdown"
            className="w-full resize-y bg-transparent p-4 font-mono text-[11px] leading-relaxed text-muted outline-none"
          />
        </div>

        <div className="glass overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <Upload size={13} className="text-cyber" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              preview
            </span>
          </div>
          <div className="max-h-[36rem] space-y-4 overflow-y-auto p-5">
            <h1 className="font-display text-2xl font-bold">{identity.brand}</h1>
            <p className="font-mono text-[11px] text-neon">{identity.tagline}</p>
            <p className="text-[13px] leading-relaxed text-muted">{identity.bio}</p>
            <div className="border-t border-white/10 pt-3">
              <p className="eyebrow">Projects</p>
              <ul className="mt-2 space-y-1 text-[12px] text-muted">
                {projects.slice(0, 5).map((project) => (
                  <li key={project.id}>• {project.title}</li>
                ))}
                {projects.length === 0 && <li>• Live GitHub repositories</li>}
              </ul>
            </div>
            <div className="border-t border-white/10 pt-3">
              <p className="eyebrow">Skills</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {skills.slice(0, 8).map((skill) => (
                  <span key={skill.id} className="chip">
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SETTINGS                                                            */
/* ------------------------------------------------------------------ */

export function SettingsPanel() {
  const { content, update, replace, reset, logout } = useStore();
  const { push } = useToast();
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");

  const changePin = () => {
    if (pin.trim().length < 4) {
      push("Use at least 4 characters for the PIN.", "error");
      return;
    }
    if (pin !== confirm) {
      push("The two PIN fields do not match.", "error");
      return;
    }
    update({ settings: { ...content.settings, adminPin: pin.trim() } });
    setPin("");
    setConfirm("");
    push("Admin PIN changed.");
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cybersenki-content.json";
    link.click();
    URL.revokeObjectURL(url);
    push("Content exported.");
  };

  const importData = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object" || !parsed.identity) {
        throw new Error("bad file");
      }
      replace(parsed as Content);
      push("Content imported.");
    } catch {
      push("That file is not a valid content export.", "error");
    }
  };

  return (
    <div>
      <PanelHeader
        title="Settings"
        description="Access PIN, integrations, data backup and the factory reset."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="glass p-5">
          <p className="text-sm font-semibold">Admin PIN</p>
          <p className="mt-1 text-[12px] text-muted">
            Local access only. This is a client-side gate, not server security.
          </p>
          <div className="mt-4 space-y-3">
            <TextField
              label="New PIN"
              type="password"
              value={pin}
              onChange={setPin}
              placeholder="••••••"
            />
            <TextField
              label="Confirm PIN"
              type="password"
              value={confirm}
              onChange={setConfirm}
              placeholder="••••••"
            />
            <div className="flex gap-2">
              <button type="button" onClick={changePin} className="btn btn-primary !py-2 !text-[12px]">
                <Save size={13} /> Update PIN
              </button>
              <button type="button" onClick={logout} className="btn btn-ghost !py-2 !text-[12px]">
                Lock dashboard
              </button>
            </div>
          </div>
        </div>

        <div className="glass p-5">
          <p className="text-sm font-semibold">Footer note</p>
          <p className="mt-1 text-[12px] text-muted">
            Used at the bottom of the generated README.
          </p>
          <div className="mt-4">
            <TextField
              label="Note"
              value={content.settings.footerNote}
              onChange={(v) =>
                update({ settings: { ...content.settings, footerNote: v } })
              }
            />
          </div>
          <div className="mt-4 grid gap-2">
            <button type="button" onClick={exportData} className="btn btn-ghost !text-[12px]">
              <Download size={13} /> Export content JSON
            </button>
            <label className="btn btn-ghost cursor-pointer !text-[12px]">
              <Upload size={13} /> Import content JSON
              <input
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) importData(file);
                  event.target.value = "";
                }}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="glass mt-5 border-rose-400/25 p-5">
        <p className="text-sm font-semibold text-rose-300">Danger zone</p>
        <p className="mt-1 text-[12px] text-muted">
          Reset every change and return to the shipped content. Export first if you want a copy.
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Reset all content to the defaults? This cannot be undone.")) {
              reset();
              push("Content reset to defaults.", "info");
            }
          }}
          className="btn btn-ghost mt-4 !border-rose-400/30 !text-[12px] !text-rose-300 hover:!bg-rose-400/10"
        >
          <Trash2 size={13} /> Reset all content
        </button>
      </div>
    </div>
  );
}
