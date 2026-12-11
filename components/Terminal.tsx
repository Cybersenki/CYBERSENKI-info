"use client";

import { useRef, useState } from "react";
import { useStore } from "@/lib/store";

type Line = { type: "input" | "output" | "accent"; text: string };

export default function Terminal() {
  const { content } = useStore();
  const [lines, setLines] = useState<Line[]>([
    { type: "accent", text: "CYBERSENKI OS v1.0 — secure shell online" },
    { type: "output", text: 'Type "help" to list commands.' },
  ]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const out: Line[] = [{ type: "input", text: raw }];

    switch (cmd) {
      case "help":
        out.push({
          type: "output",
          text: "whoami · skills · projects · designs · contact · github · clear",
        });
        break;
      case "whoami":
        out.push(
          { type: "accent", text: `${content.identity.brand} — ${content.identity.roles[0]}` },
          { type: "output", text: content.identity.shortBio },
        );
        break;
      case "skills":
        out.push({
          type: "output",
          text: content.skills.map((skill) => skill.name).join(" / ") || "No skills yet.",
        });
        break;
      case "projects":
        out.push({
          type: "output",
          text:
            content.projects.length > 0
              ? content.projects.map((project) => project.title).join(" / ")
              : "No manual projects yet. Live repositories load from GitHub.",
        });
        break;
      case "designs":
        out.push({
          type: "output",
          text:
            content.designs.map((design) => `${design.title} (${design.tool})`).join(" / ") ||
            "No design entries yet.",
        });
        break;
      case "contact":
        out.push({
          type: "output",
          text: content.identity.email
            ? `mail: ${content.identity.email}`
            : "No email set. Add one in the Portfolio Manager, or open the Contact page.",
        });
        break;
      case "github":
        out.push({
          type: "output",
          text: `https://github.com/${content.identity.username}`,
        });
        break;
      case "clear":
        setLines([]);
        setValue("");
        return;
      default:
        out.push({ type: "output", text: `command not found: ${cmd}` });
    }

    setLines((prev) => [...prev, ...out].slice(-40));
    setValue("");
  };

  return (
    <div
      className="glass overflow-hidden"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive terminal"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-black/25 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          senki@hq: ~
        </span>
      </div>
      <div
        ref={scroller}
        className="h-56 space-y-1.5 overflow-y-auto p-4 font-mono text-[12px] leading-relaxed"
      >
        {lines.map((line, index) => (
          <p
            key={index}
            className={
              line.type === "input"
                ? "text-chalk"
                : line.type === "accent"
                  ? "text-neon"
                  : "text-muted"
            }
          >
            {line.type === "input" && <span className="text-cyber">➜ </span>}
            {line.text}
          </p>
        ))}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(value);
          }}
          className="flex items-center gap-2"
        >
          <span className="text-cyber">➜</span>
          <span className="text-neon">~</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-label="Terminal command"
            spellCheck={false}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-chalk outline-none placeholder:text-muted/60"
            placeholder="help"
          />
        </form>
      </div>
    </div>
  );
}
