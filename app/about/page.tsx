"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Github, Quote, Sparkles } from "@/lib/icons";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import AsciiAvatar from "@/components/AsciiAvatar";

export default function AboutPage() {
  const { content } = useStore();
  const { identity, about } = content;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow">Profile // 01</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            The person behind <span className="neon-text">the terminal</span>.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {about.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {identity.roles.map((role) => (
              <span key={role} className="chip">
                {role}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">
              See the work <ArrowRight size={15} />
            </Link>
            <a
              href={identity.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <Github size={15} /> GitHub profile
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="glass overflow-hidden p-2.5">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={identity.banner || "/art/hero-banner.jpg"}
                alt={`${identity.brand} hero banner`}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-neon">
                    {identity.brand}
                  </p>
                  <p className="font-display text-sm font-semibold">{identity.tagline}</p>
                </div>
                <span className="chip">{identity.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Journey */}
      <section className="mt-24">
        <SectionHeading
          eyebrow="Builder log"
          title="Three layers, one workflow"
          description="Design, software and AI are not separate tracks here. They feed each other."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {about.journey.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <div className="glass glass-hover relative h-full overflow-hidden p-6">
                <span className="pointer-events-none absolute -right-2 -top-5 font-display text-[5rem] font-bold leading-none text-white/[0.04]">
                  0{index + 1}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon/25 bg-neon/10">
                  <Sparkles size={17} className="text-neon" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interests + philosophy */}
      <section className="mt-20 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="glass h-full p-6">
            <div className="flex items-center gap-2">
              <Compass size={15} className="text-cyber" />
              <p className="eyebrow">Technical interests</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] text-chalk/90 transition hover:border-cyber/40 hover:text-cyber"
                >
                  {interest}
                </span>
              ))}
            </div>
            <div className="mt-7 space-y-3 border-t border-white/10 pt-5 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-muted">status</span>
                <span className="text-neon">{identity.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">base</span>
                <span>{identity.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">channel</span>
                <span>{identity.email || "contact page"}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass relative h-full overflow-hidden p-8">
            <Quote size={54} className="absolute -right-2 -top-2 text-white/[0.05]" />
            <p className="eyebrow">Operating principle</p>
            <motion.blockquote
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-5 font-display text-xl leading-snug text-chalk sm:text-2xl"
            >
              “{about.philosophy}”
            </motion.blockquote>
            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
              <img
                src={identity.avatar || "/art/mascot.jpg"}
                alt={identity.brand}
                className="h-10 w-10 rounded-full border border-neon/30 object-cover"
              />
              <div>
                <p className="text-sm font-semibold">{identity.brand}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  creative developer
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mt-20 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
        <Reveal>
          <div className="glass overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                ascii identity // avatar.raw
              </p>
              <span className="chip border-neon/25 text-neon">live</span>
            </div>
            <div className="flex justify-center bg-black/30 p-5">
              <AsciiAvatar src={identity.mascot || "/art/mascot.jpg"} />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div>
            <p className="eyebrow">Terminal identity</p>
            <h2 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">
              Same character, <span className="neon-text">different renderer</span>.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The mascot is converted to text characters in the browser. Replace the mascot
              image in the Portfolio Manager and this panel follows it.
            </p>
            <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-[11px] leading-relaxed">
              <p className="text-neon">$ whoami</p>
              <p className="text-muted">
                {identity.brand.toLowerCase()} · {identity.roles[0]?.toLowerCase()}
              </p>
              <p className="mt-2 text-cyber">$ cat motto.txt</p>
              <p className="text-muted">{identity.tagline}</p>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="mt-16 flex justify-center">
        <Link href="/contact" className="btn btn-ghost">
          Open a channel <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
