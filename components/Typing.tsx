"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Typing({
  words,
  className,
}: {
  words: string[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || words.length === 0) return;
    const word = words[index % words.length];
    const done = text === word;
    const speed = done ? 1600 : deleting ? 38 : 78;

    const timeout = setTimeout(() => {
      if (!deleting && !done) {
        setText(word.slice(0, text.length + 1));
      } else if (!deleting && done) {
        setDeleting(true);
      } else if (deleting && text.length > 0) {
        setText(word.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, reduce]);

  const shown = reduce ? words[0] ?? "" : text;

  return (
    <span className={className} aria-live="polite">
      {shown}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-neon align-baseline" />
    </span>
  );
}
