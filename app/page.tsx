"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Github,
  Layers,
  Mail,
  Palette,
  Sparkles,
  TerminalSquare,
  Zap,
} from "@/lib/icons";
import Typing from "@/components/Typing";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import FeaturedProjects from "@/components/FeaturedProjects";
import Terminal from "@/components/Terminal";
import { useStore } from "@/lib/store";
import { useGitHub } from "@/lib/useGitHub";

const capabilities = [
  {
    icon: Sparkles,
    title: "Creative Development",
    text: "Interactive front-ends and experimental UI with motion, depth and a clear purpose.",
    tone: "text-neon",
  },
  {
    icon: Bot,
    title: "AI Agents",
    text: "Agents that call tools, follow plans and do real work inside real systems.",
    tone: "text-cyber",
  },
  {
    icon: Zap,
    title: "Automation",
    text: "Pipelines and scheduled jobs that remove repeated manual steps.",
    tone: "text-violet",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    text: "Logos, brand identity and compositions with a sharp cyberpunk edge.",
    tone: "text-neon",
  },
];

export default function HomePage() {
  const { content } = useStore();
  const { identity, skills, designs } = content;
  const { data } = useGitHub(identity.username);
  const reduce = useReducedMotion();

  return (
    <main className="relative z-10">
      {/* HERO */}
      <section className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-5 pt-28 pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-neon/25 bg-neon/[0.06] px-3 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon">
                {identity.status}
              </span>
            </motion.div>

            <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.34em] text-muted">
              {identity.brand} // personal developer deck
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.9rem,7vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.03em]">
              CYBER
              <span className="neon-text">SENKI</span>
            </h1>

            <div className="mt-5 flex min-h-[2.2rem] items-center text-lg font-medium text-chalk sm:text-2xl">
              <span className="mr-2 text-muted">I am a</span>
              <Typing words={identity.roles} className="text-neon" />
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {identity.headline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="btn btn-primary">
                View Projects <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                <Mail size={15} /> Contact Me
              </Link>
              <a
                href={identity.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <Github size={15} /> GitHub
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>
                <span className="text-chalk">{data?.totals.repos ?? "—"}</span> public repos
              </span>
              <span>
                <span className="text-chalk">{data?.totals.stars ?? "—"}</span> stars
              </span>
              <span>
                <span className="text-chalk">{data?.profile.followers ?? "—"}</span> followers
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[26rem]">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 0.9, 0.28, 1] }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-neon/20 via-cyber/10 to-violet/20 blur-3xl" />
              <div className="glass relative overflow-hidden rounded-[1.75rem] p-2.5">
                <div className="relative overflow-hidden rounded-[1.35rem]">
                  <img
                    src={identity.mascot || "/art/mascot.jpg"}
                    alt={`${identity.brand} mascot`}
                    className="aspect-square w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-neon">
                        unit // senki
                      </p>
                      <p className="mt-1 font-display text-sm font-semibold">
                        Creative dev mode: ON
                      </p>
                    </div>
                    <span className="chip border-neon/30 bg-neon/10 text-neon">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon" /> online
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                className="glass absolute -left-6 top-10 hidden w-40 p-3 sm:block"
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  <TerminalSquare size={11} className="text-neon" /> stack
                </p>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-chalk">
                  next /ts
                  <br />
                  agents /api
                  <br />
                  figma /ai
                </p>
              </motion.div>

              <motion.div
                className="glass absolute -right-4 bottom-16 hidden w-36 p-3 sm:block"
                animate={reduce ? undefined : { y: [0, 12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  focus
                </p>
                <p className="mt-2 font-display text-sm font-semibold text-cyber">
                  AI × Design
                </p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-neon to-cyber" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="mt-16 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          <span className="h-8 w-px bg-gradient-to-b from-neon/60 to-transparent" />
          scroll to explore
        </div>
      </section>

      {/* MARQUEE */}
      <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-3">
        <div className="marquee-track flex whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-8 pr-8">
              {[
                "CREATIVE DEVELOPER",
                "AI AGENT DEVELOPER",
                "GRAPHIC DESIGNER",
                "UI/UX DESIGNER",
                "AUTOMATION ENTHUSIAST",
                "CREATIVE PROBLEM SOLVER",
              ].map((label) => (
                <span
                  key={`${copy}-${label}`}
                  className="flex items-center gap-8 font-mono text-[11px] tracking-[0.24em] text-muted"
                >
                  {label}
                  <span className="h-1 w-1 rounded-full bg-neon/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading
          eyebrow="Core directives"
          title={
            <>
              Code, agents and <span className="neon-text">visual systems</span>.
            </>
          }
          description="One person, three engines: software, AI and design. Each project is built to ship and built to look sharp."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="glass glass-hover h-full p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <item.icon size={18} className={item.tone} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Selected work"
            title="Featured builds"
            description="Live repositories from GitHub and hand-picked case studies."
          />
          <Link href="/projects" className="btn btn-ghost">
            All projects <ArrowUpRight size={14} />
          </Link>
        </div>
        <FeaturedProjects />
      </section>

      {/* SKILLS + TERMINAL */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Capability matrix"
              title="Skill readout"
              description="Self-assessed levels, managed from the Portfolio Manager dashboard."
            />
            <div className="mt-8 space-y-4">
              {skills.slice(0, 5).map((skill, index) => (
                <Reveal key={skill.id} delay={index * 0.05}>
                  <div>
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span className="text-chalk">{skill.name}</span>
                      <span className="text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full border border-white/5 bg-white/[0.06]">
                      <motion.div
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.08, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-neon via-cyber to-violet"
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Link href="/skills" className="btn btn-ghost mt-7">
              Full skill matrix <ArrowRight size={14} />
            </Link>
          </div>

          <Reveal delay={0.1}>
            <div>
              <div className="mb-4 flex items-center justify-between">
                <p className="eyebrow">Terminal access</p>
                <span className="chip">try “whoami”</span>
              </div>
              <Terminal />
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Repos", value: data?.totals.repos ?? "—" },
                  { label: "Stars", value: data?.totals.stars ?? "—" },
                  { label: "Langs", value: data?.totals.languages ?? "—" },
                ].map((stat) => (
                  <div key={stat.label} className="glass-soft px-3 py-2.5 text-center">
                    <p className="font-display text-lg font-semibold text-neon">{stat.value}</p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DESIGN */}
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Design studio"
            title="Off the grid, into the frame"
            description="Logo systems, brand identity and Photoshop compositions."
          />
          <Link href="/design" className="btn btn-ghost">
            Enter studio <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {designs.slice(0, 3).map((design, index) => (
            <Reveal key={design.id} delay={index * 0.07}>
              <Link
                href="/design"
                className="glass glass-hover group block overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={design.image}
                    alt={design.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 chip border-white/20 bg-black/40 backdrop-blur">
                    {design.category}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-display text-sm font-semibold">{design.title}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                      {design.tool} · {design.year}
                    </p>
                  </div>
                  <Layers size={15} className="text-muted transition group-hover:text-neon" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Reveal>
          <div className="glass relative overflow-hidden px-6 py-14 text-center sm:px-12">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-neon/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-violet/10 blur-3xl" />
            <p className="eyebrow">Open channel</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
              Have a system to build?{" "}
              <span className="neon-text">Let’s make it real.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-muted">
              AI agents, automation, interfaces or brand work. Send the brief and the
              constraints.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-primary">
                Start a project <ArrowRight size={15} />
              </Link>
              <Link href="/admin" className="btn btn-ghost">
                Manage portfolio
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
