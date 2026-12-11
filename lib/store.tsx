"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { defaultContent, type Content } from "@/lib/content";

const STORAGE_KEY = "cybersenki-hq-content-v1";
const AUTH_KEY = "cybersenki-hq-auth";

type StoreValue = {
  content: Content;
  hydrated: boolean;
  update: (patch: Partial<Content>) => void;
  replace: (next: Content) => void;
  reset: () => void;
  saveState: "idle" | "saving" | "saved";
  authed: boolean;
  login: (pin: string) => boolean;
  logout: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

function mergeContent(saved: Partial<Content> | null): Content {
  if (!saved) return defaultContent;
  return {
    identity: { ...defaultContent.identity, ...(saved.identity ?? {}) },
    about: { ...defaultContent.about, ...(saved.about ?? {}) },
    skills: Array.isArray(saved.skills) ? saved.skills : defaultContent.skills,
    projects: Array.isArray(saved.projects) ? saved.projects : defaultContent.projects,
    designs: Array.isArray(saved.designs) ? saved.designs : defaultContent.designs,
    settings: { ...defaultContent.settings, ...(saved.settings ?? {}) },
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<Content>(defaultContent);
  const [hydrated, setHydrated] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [authed, setAuthed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setContent(mergeContent(JSON.parse(raw)));
      setAuthed(window.sessionStorage.getItem(AUTH_KEY) === "1");
    } catch {
      /* storage unavailable: keep defaults */
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((next: Content) => {
    setSaveState("saving");
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSaveState("saved");
    } catch {
      setSaveState("idle");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaveState("idle"), 1800);
  }, []);

  const update = useCallback(
    (patch: Partial<Content>) => {
      setContent((prev) => {
        const next = { ...prev, ...patch };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const replace = useCallback(
    (next: Content) => {
      const merged = mergeContent(next);
      setContent(merged);
      persist(merged);
    },
    [persist],
  );

  const reset = useCallback(() => {
    setContent(defaultContent);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setSaveState("saved");
  }, []);

  const login = useCallback(
    (pin: string) => {
      if (pin.trim() !== content.settings.adminPin) return false;
      setAuthed(true);
      try {
        window.sessionStorage.setItem(AUTH_KEY, "1");
      } catch {
        /* ignore */
      }
      return true;
    },
    [content.settings.adminPin],
  );

  const logout = useCallback(() => {
    setAuthed(false);
    try {
      window.sessionStorage.removeItem(AUTH_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({ content, hydrated, update, replace, reset, saveState, authed, login, logout }),
    [content, hydrated, update, replace, reset, saveState, authed, login, logout],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
