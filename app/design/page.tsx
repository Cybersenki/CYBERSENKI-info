"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Layers, PenTool, Search, SlidersHorizontal } from "@/lib/icons";
import Link from "next/link";
import { useStore } from "@/lib/store";
import SectionHeading from "@/components/SectionHeading";
import { LightboxTrigger } from "@/components/Lightbox";

export default function DesignPage() {
  const { content } = useStore();
  const [category, setCategory] = useState("All");
  const [tool, setTool] = useState("All");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(content.designs.map((item) => item.category)))],
    [content.designs],
  );
  const tools = useMemo(
    () => ["All", ...Array.from(new Set(content.designs.map((item) => item.tool)))],
    [content.designs],
  );

  const designs = content.designs.filter((design) => {
    const inCategory = category === "All" || design.category === category;
    const inTool = tool === "All" || design.tool === tool;
    const inQuery = `${design.title} ${design.description} ${design.category}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return inCategory && inTool && inQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10">
      <SectionHeading
        eyebrow="Design studio"
        title={
          <>
            Visual work with a <span className="neon-text">neon pulse</span>.
          </>
        }
        description="Logo design, brand identity, Illustrator artwork and Photoshop compositions. Click any piece to open the full preview."
      />

      <div className="mt-8 flex flex-col gap-3">
        <div className="glass flex items-center gap-2 px-3.5 py-2">
          <Search size={15} className="text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the studio…"
            aria-label="Search design work"
            className="w-full bg-transparent py-1 text-sm outline-none placeholder:text-muted/70"
          />
          <span className="font-mono text-[10px] text-muted">
            {designs.length}/{content.designs.length}
          </span>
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
          <span className="mx-1 h-4 w-px bg-white/10" />
          {tools.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTool(item)}
              aria-pressed={tool === item}
              className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition ${
                tool === item
                  ? "border-cyber/50 bg-cyber/10 text-cyber"
                  : "border-white/12 bg-white/[0.03] text-muted hover:text-chalk"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {designs.map((design, index) => (
            <motion.article
              key={design.id}
              layout
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
              className="glass glass-hover overflow-hidden"
            >
              <LightboxTrigger src={design.image} alt={design.title}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={design.image}
                    alt={design.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="chip absolute left-3 top-3 border-white/20 bg-black/45 backdrop-blur">
                    {design.category}
                  </span>
                </div>
              </LightboxTrigger>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-semibold">{design.title}</h3>
                  <span className="font-mono text-[10px] text-muted">{design.year}</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {design.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="chip">
                    <PenTool size={10} /> {design.tool}
                  </span>
                  <span className="chip">
                    <Layers size={10} /> {design.category}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {designs.length === 0 && (
        <div className="glass mt-8 p-12 text-center">
          <p className="font-display text-lg font-semibold">No artwork in this view</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Clear the filters, or add new design work in the Portfolio Manager.
          </p>
          <Link href="/admin" className="btn btn-ghost mt-5">
            Open Portfolio Manager
          </Link>
        </div>
      )}

      <div className="glass mt-10 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="eyebrow">Commission channel</p>
          <p className="mt-2 font-display text-lg font-semibold">
            Need a logo, brand system or UI kit?
          </p>
          <p className="mt-1 text-sm text-muted">
            Share the brief, the references and the deadline.
          </p>
        </div>
        <Link href="/contact" className="btn btn-primary shrink-0">
          Start a design request
        </Link>
      </div>
    </div>
  );
}
