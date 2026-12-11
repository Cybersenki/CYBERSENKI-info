import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight } from "@/lib/icons";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.16em]">
              CYBER<span className="text-neon">SENKI</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Code Beyond Reality. Design Beyond Limits. A personal developer ecosystem for
              software, AI agents and visual design.
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href="https://github.com/Cybersenki"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-muted transition hover:border-neon/40 hover:text-neon"
              >
                <Github size={16} />
              </a>
              <a
                href="https://github.com/Cybersenki"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn placeholder"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-muted transition hover:border-cyber/40 hover:text-cyber"
              >
                <Linkedin size={16} />
              </a>
              <Link
                href="/contact"
                aria-label="Contact"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-muted transition hover:border-violet/40 hover:text-violet"
              >
                <Mail size={16} />
              </Link>
            </div>
          </div>

          <div>
            <p className="eyebrow">Navigate</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["/projects", "Projects"],
                ["/design", "Design Studio"],
                ["/skills", "Skills"],
                ["/github", "GitHub Analytics"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-1 text-muted transition hover:text-neon"
                  >
                    {label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">System</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/admin" className="text-muted transition hover:text-cyber">
                  Portfolio Manager
                </Link>
              </li>
              <li className="text-muted">Next.js / Framer Motion</li>
              <li className="flex items-center gap-2 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_8px_#39FF88]" />
                All systems online
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} CYBERSENKI. Designed and built by CYBERSENKI.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]">
            code beyond reality
          </p>
        </div>
      </div>
    </footer>
  );
}
