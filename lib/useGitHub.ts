"use client";

import { useCallback, useEffect, useState } from "react";
import type { GitHubData } from "@/lib/github";

export function useGitHub(user: string) {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    (signal?: AbortSignal) => {
      if (!user) {
        setLoading(false);
        setError("No GitHub username is set.");
        return;
      }
      setLoading(true);
      setError(null);
      fetch(`/api/github?user=${encodeURIComponent(user)}`, { signal })
        .then(async (res) => {
          const body = await res.json();
          if (!res.ok) throw new Error(body.error || "GitHub request failed.");
          setData(body as GitHubData);
        })
        .catch((err: Error) => {
          if (err.name !== "AbortError") setError(err.message);
        })
        .finally(() => {
          if (!signal?.aborted) setLoading(false);
        });
    },
    [user],
  );

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  return { data, loading, error, reload: () => load() };
}
