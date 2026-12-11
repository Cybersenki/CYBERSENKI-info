"use client";

import { useEffect, useState } from "react";

const CHARS = " .:-=+*#%@";

export default function AsciiAvatar({
  src,
  cols = 54,
  className = "",
}: {
  src: string;
  cols?: number;
  className?: string;
}) {
  const [art, setArt] = useState<string>("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    const image = new Image();
    image.src = src;
    image.onload = () => {
      if (cancelled) return;
      const rows = Math.max(1, Math.round(cols * (image.height / image.width) * 0.52));
      const canvas = document.createElement("canvas");
      canvas.width = cols;
      canvas.height = rows;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setFailed(true);
        return;
      }
      ctx.drawImage(image, 0, 0, cols, rows);
      const data = ctx.getImageData(0, 0, cols, rows).data;
      let output = "";
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const i = (y * cols + x) * 4;
          const luminance =
            (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
          output += CHARS[Math.min(CHARS.length - 1, Math.floor(luminance * CHARS.length))];
        }
        output += "\n";
      }
      setArt(output);
    };
    image.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    return () => {
      cancelled = true;
    };
  }, [src, cols]);

  if (failed) {
    return (
      <p className="font-mono text-[11px] text-muted">
        ASCII conversion unavailable for this image source.
      </p>
    );
  }

  return (
    <pre
      aria-label="ASCII portrait of the CYBERSENKI mascot"
      className={`overflow-hidden font-mono text-[5.5px] leading-[5.5px] tracking-[0.02em] text-neon/75 sm:text-[6.5px] sm:leading-[6.5px] ${className}`}
    >
      {art || "rendering ascii…"}
    </pre>
  );
}
