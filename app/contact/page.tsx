"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Github, Mail, MapPin, Send, Sparkles } from "@/lib/icons";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/Toast";
import SectionHeading from "@/components/SectionHeading";

const projectTypes = [
  "AI agent",
  "Automation",
  "Web application",
  "UI/UX design",
  "Brand identity",
  "Other",
];

export default function ContactPage() {
  const { content } = useStore();
  const { identity } = content;
  const { push } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: projectTypes[0],
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    if (!identity.email) return;
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      push("Email address copied.");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      push("Could not copy. Select the address and copy it manually.", "error");
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!identity.email) {
      push("No contact email is set. Add one in Admin → Identity first.", "error");
      return;
    }
    if (!form.name.trim() || !form.message.trim() || !form.email.trim()) {
      push("Fill in your name, email and message.", "error");
      return;
    }
    const subject = encodeURIComponent(`[${form.type}] Project inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type}\n\n${form.message}`,
    );
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
    setSent(true);
    push("Mail client opened. Review the message, then send it.");
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10">
      <SectionHeading
        eyebrow="Open channel"
        title={
          <>
            Send the brief. <span className="neon-text">Get a build plan.</span>
          </>
        }
        description="Describe the goal, the constraints and the deadline. Clear requests get clear answers."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={submit} className="glass p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="label">
                Your name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="input"
                placeholder="Name or handle"
              />
            </div>
            <div>
              <label htmlFor="email" className="label">
                Your email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="input"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="type" className="label">
              Project type
            </label>
            <select
              id="type"
              value={form.type}
              onChange={(event) => setForm({ ...form, type: event.target.value })}
              className="input"
            >
              {projectTypes.map((type) => (
                <option key={type} value={type} className="bg-[#0D1210]">
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <label htmlFor="message" className="label">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              className="input resize-none"
              placeholder="What are you building? What is the deadline? Any links or references?"
            />
          </div>

          <button type="submit" className="btn btn-primary mt-5 w-full sm:w-auto">
            {sent ? <Check size={15} /> : <Send size={15} />}
            {sent ? "Message prepared" : "Send message"}
          </button>
          {!identity.email && (
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-amber-200/80">
              Contact email is not set yet. Add it in{" "}
              <Link href="/admin" className="underline">
                Admin → Identity
              </Link>{" "}
              to make this form work.
            </p>
          )}
        </form>

        <div className="space-y-4">
          <div className="glass p-6">
            <p className="eyebrow">Direct channels</p>
            <div className="mt-4 space-y-3">
              <a
                href={identity.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-neon/35 hover:bg-neon/[0.05]"
              >
                <span className="flex items-center gap-3">
                  <Github size={16} className="text-neon" />
                  <span>
                    <span className="block text-sm font-medium">GitHub</span>
                    <span className="font-mono text-[10px] text-muted">
                      @{identity.username}
                    </span>
                  </span>
                </span>
                <ArrowRight size={14} className="text-muted" />
              </a>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <span className="flex min-w-0 items-center gap-3">
                  <Mail size={16} className="shrink-0 text-cyber" />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">Email</span>
                    <span className="block truncate font-mono text-[10px] text-muted">
                      {identity.email || "not configured"}
                    </span>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  disabled={!identity.email}
                  aria-label="Copy email address"
                  className="rounded-lg border border-white/12 p-2 text-muted transition hover:text-chalk disabled:opacity-40"
                >
                  {copied ? <Check size={14} className="text-neon" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <MapPin size={16} className="text-violet" />
                <span>
                  <span className="block text-sm font-medium">Base</span>
                  <span className="font-mono text-[10px] text-muted">{identity.location}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="glass p-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#39FF88]" />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neon">
                {identity.status}
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Usually replies within 1–2 days. For fast triage, include a link to the
              repository or design file.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["AI agents", "Automation", "Web apps", "UI/UX", "Branding"].map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="glass flex items-start gap-3 border-neon/20 p-5">
            <Sparkles size={16} className="mt-0.5 shrink-0 text-neon" />
            <p className="text-[12px] leading-relaxed text-muted">
              This form opens your mail client with the message ready. It does not send
              data to a server.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
