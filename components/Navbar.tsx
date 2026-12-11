"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, LockKeyhole, Github } from "@/lib/icons";
import { useStore } from "@/lib/store";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/design", label: "Design Studio" },
  { href: "/github", label: "GitHub" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { content } = useStore();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const visibleLinks = links.filter(
    (link) => link.href !== "/github" || content.settings.showGitHub,
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled
            ? "border-white/12 bg-[#0a0f0d]/80 shadow-[0_18px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
            : "border-white/10 bg-white/[0.04] backdrop-blur-xl"
        }`}
        aria-label="Main navigation"
      >
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 shadow-[0_0_18px_-4px_rgba(57,255,136,0.7)]">
            <span className="font-mono text-sm font-bold text-neon">C</span>
            <span className="absolute inset-0 rounded-lg border border-neon/20 transition group-hover:scale-110" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.18em]">
              {content.identity.brand || "CYBERSENKI"}
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
              HQ / v1.0
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {visibleLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                  active ? "text-white" : "text-muted hover:text-chalk"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg border border-neon/30 bg-neon/10"
                    transition={
                      reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                )}
                <span className="relative">{link.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={content.identity.profileUrl || `https://github.com/${content.identity.username}`}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-muted transition hover:border-neon/40 hover:text-neon sm:flex"
          >
            <Github size={16} />
          </a>
          <Link
            href="/admin"
            className="hidden items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-2 text-xs font-semibold text-muted transition hover:border-cyber/40 hover:text-cyber sm:flex"
          >
            <LockKeyhole size={13} />
            Manager
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-chalk lg:hidden"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="glass mx-auto mt-2 max-w-7xl overflow-hidden p-2 lg:hidden"
          >
            {visibleLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.035 }}
              >
                <Link
                  href={link.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                    isActive(link.href)
                      ? "bg-neon/10 text-neon"
                      : "text-muted hover:bg-white/5 hover:text-chalk"
                  }`}
                >
                  {link.label}
                  <span className="font-mono text-[10px] text-muted/60">
                    0{i + 1}
                  </span>
                </Link>
              </motion.div>
            ))}
            <Link
              href="/admin"
              className="mt-1 flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-chalk"
            >
              <LockKeyhole size={14} /> Portfolio Manager
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
