"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Crosshair, Layers } from "@/lib/icons";
import { useStore } from "@/lib/store";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";

function Ring({ level, size = 68 }: { level: number; size?: number }) {
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference - (circumference * level) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#39FF88" />
            <stop offset="100%" stopColor="#00D9FF" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] text-chalk">
        {level}%
      </span>
    </div>
  );
}

export default function SkillsPage() {
  const { content } = useStore();
  const [category, setCategory] = useState("All");
  const [activeId, setActiveId] = useState<string | null>(content.skills[0]?.id ?? null);
  const reduce = useReducedMotion();

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(content.skills.map((skill) => skill.category)))],
    [content.skills],
  );

  const skills = content.skills.filter(
    (skill) => category === "All" || skill.category === category,
  );
  const active = content.skills.find((skill) => skill.id === activeId) ?? skills[0];
  const average = content.skills.length
    ? Math.round(content.skills.reduce((sum, skill) => sum + skill.level, 0) / content.skills.length)
    : 0;
  const categoriesCount = new Set(content.skills.map((skill) => skill.category)).size;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10">
      <SectionHeading
        eyebrow="Capability matrix"
        title={
          <>
            What I build <span className="neon-text">and how</span>.
          </>
        }
        description="Every level below is set and updated from the Portfolio Manager. Select a skill to read the note."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Skills tracked", value: content.skills.length, suffix: "", icon: Layers },
          { label: "Disciplines", value: categoriesCount, suffix: "", icon: Crosshair },
          { label: "Average level", value: average, suffix: "%", icon: Crosshair },
        ].map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.05}>
            <div className="glass flex items-center gap-4 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neon">
                <stat.icon size={15} />
              </span>
              <div>
                <p className="font-display text-xl font-semibold">
                  <Counter value={stat.value} suffix={stat.suffix ?? ""} />
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-lg border px-3 py-1.5 text-[12px] font-medium transition ${
                  category === item
                    ? "border-neon/50 bg-neon/10 text-neon"
                    : "border-white/12 bg-white/[0.03] text-muted hover:border-white/25 hover:text-chalk"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-5 grid gap-3 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {skills.map((skill) => (
                <motion.button
                  key={skill.id}
                  layout
                  type="button"
                  onClick={() => setActiveId(skill.id)}
                  initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  aria-pressed={active?.id === skill.id}
                  className={`glass glass-hover flex items-center gap-4 p-4 text-left ${
                    active?.id === skill.id ? "border-neon/40 shadow-neon" : ""
                  }`}
                >
                  <Ring level={skill.level} />
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold">{skill.name}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      {skill.category}
                    </p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {skills.length === 0 && (
            <div className="glass mt-5 p-8 text-center text-sm text-muted">
              No skills in this category yet. Add one in the Portfolio Manager.
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="glass p-6"
              >
                <p className="eyebrow">Skill detail</p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{active.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{active.note}</p>

                <div className="mt-6">
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                    <span>proficiency</span>
                    <span>{active.level}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div
                      initial={reduce ? false : { width: 0 }}
                      animate={{ width: `${active.level}%` }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-neon via-cyber to-violet"
                    />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 font-mono text-[10px] uppercase tracking-widest">
                  <div className="glass-soft p-3">
                    <p className="text-muted">category</p>
                    <p className="mt-1 text-chalk">{active.category}</p>
                  </div>
                  <div className="glass-soft p-3">
                    <p className="text-muted">status</p>
                    <p className="mt-1 text-neon">active</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
