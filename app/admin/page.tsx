"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  FileText,
  Github,
  Image as ImageIcon,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Palette,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  Wrench,
} from "@/lib/icons";
import { useStore } from "@/lib/store";
import {
  AboutPanel,
  DesignsPanel,
  GitHubPanel,
  IdentityPanel,
  OverviewPanel,
  ProjectsPanel,
  ReadmePanel,
  SettingsPanel,
  SkillsPanel,
} from "@/components/admin/panels";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "identity", label: "Identity", icon: User },
  { id: "about", label: "About", icon: FileText },
  { id: "projects", label: "Projects", icon: Sparkles },
  { id: "designs", label: "Design Studio", icon: Palette },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "github", label: "GitHub", icon: Github },
  { id: "readme", label: "README", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function AdminPage() {
  const { authed, hydrated, login, logout, saveState, content } = useStore();
  const [tab, setTab] = useState("overview");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-5 pt-36">
        <div className="skeleton h-8 w-56" />
        <div className="skeleton mt-6 h-96 w-full" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="glass relative overflow-hidden p-7"
        >
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-neon/10 blur-2xl" />
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon/30 bg-neon/10">
            <LockKeyhole size={18} className="text-neon" />
          </span>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
            secure zone
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold">Portfolio Manager</h1>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Enter the admin PIN to edit the portfolio, projects, design studio and settings.
          </p>

          <form
            className="mt-6"
            onSubmit={(event) => {
              event.preventDefault();
              if (login(pin)) {
                setPin("");
                setError("");
              } else {
                setError("Wrong PIN. Try again.");
              }
            }}
          >
            <label htmlFor="admin-pin" className="label">
              Access PIN
            </label>
            <input
              id="admin-pin"
              type="password"
              value={pin}
              onChange={(event) => {
                setPin(event.target.value);
                setError("");
              }}
              placeholder="••••••••"
              autoComplete="current-password"
              className="input"
            />
            {error && <p className="mt-2 text-[12px] text-rose-300">{error}</p>}
            <button type="submit" className="btn btn-primary mt-4 w-full">
              <ShieldCheck size={15} /> Unlock dashboard
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <p className="font-mono text-[10px] leading-relaxed text-muted">
              Default PIN: <span className="text-chalk">cybersenki</span>
              <br />
              Change it after the first login.
            </p>
            <Link href="/" className="text-[11px] text-muted transition hover:text-neon">
              Back to site
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const activeTab = tabs.find((item) => item.id === tab) ?? tabs[0];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-10 sm:px-5">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Command deck</p>
          <h1 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
            Portfolio <span className="neon-text">Manager</span>
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" />
            {saveState === "saved" ? "saved" : saveState === "saving" ? "saving" : "auto-save"}
          </span>
          <Link href="/" className="btn btn-ghost !py-1.5 !text-[11px]">
            <ArrowLeft size={12} /> Site
          </Link>
          <button type="button" onClick={logout} className="btn btn-ghost !py-1.5 !text-[11px]">
            <LogOut size={12} /> Lock
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <nav className="glass flex gap-1 overflow-x-auto p-2 lg:flex-col" aria-label="Admin sections">
            {tabs.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-left text-[12.5px] transition ${
                    active
                      ? "bg-neon/10 text-neon"
                      : "text-muted hover:bg-white/5 hover:text-chalk"
                  }`}
                >
                  <item.icon size={14} />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="glass mt-3 hidden p-4 lg:block">
            <div className="flex items-center gap-2">
              <img
                src={content.identity.avatar || "/art/mascot.jpg"}
                alt=""
                className="h-8 w-8 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-[12px] font-medium">{content.identity.brand}</p>
                <p className="truncate font-mono text-[9px] text-muted">
                  @{content.identity.username}
                </p>
              </div>
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-muted">
              Content is stored in this browser. Export a backup from Settings.
            </p>
          </div>
        </aside>

        <section className="glass min-w-0 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3 lg:hidden">
            <activeTab.icon size={13} className="text-neon" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {activeTab.label}
            </span>
          </div>

          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {tab === "overview" && <OverviewPanel onNavigate={setTab} />}
            {tab === "identity" && <IdentityPanel />}
            {tab === "about" && <AboutPanel />}
            {tab === "projects" && <ProjectsPanel />}
            {tab === "designs" && <DesignsPanel />}
            {tab === "skills" && <SkillsPanel />}
            {tab === "github" && <GitHubPanel />}
            {tab === "readme" && <ReadmePanel />}
            {tab === "settings" && <SettingsPanel />}
          </motion.div>
        </section>
      </div>
    </div>
  );
}
