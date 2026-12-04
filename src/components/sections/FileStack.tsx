"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/motion";
import { lineFade, onFrame, overlapRatio } from "@/lib/motion";

/**
 * The practice-area stack (spec 06). Each file is sticky one tab lower than the one before (CSS, `fileStickTop`), so
 * every earlier tab stays in view, like dividers in a binder. As the next file slides up, the covered file's lines
 * (`data-line`) fade one by one just before its edge reaches them (`lineFade`, owner choice A, 2026-12-04), so the
 * file never shows an empty surface; the covered file also dims (brightness 1 - overlap * .25). Motion off, the files
 * are not sticky (`still:static`), nothing is ever covered, and this does nothing.
 */
export function FileStack({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();

  useEffect(() => {
    if (!enabled) return;
    const files = Array.from(ref.current?.querySelectorAll<HTMLElement>("[data-file]") ?? []);
    const lines = files.map((file) => Array.from(file.querySelectorAll<HTMLElement>("[data-line]")));
    let lastY = Number.NaN;
    let lastH = Number.NaN;
    const update = () => {
      const y = window.scrollY;
      const h = window.innerHeight;
      if (y === lastY && h === lastH) return;
      lastY = y;
      lastH = h;
      files.forEach((file, i) => {
        const next = files[i + 1];
        if (!next) return;
        const nextRect = next.getBoundingClientRect();
        const overlap = overlapRatio(file.getBoundingClientRect(), nextRect);
        file.style.filter = overlap > 0 ? `brightness(${1 - overlap * 0.25})` : "";
        for (const line of lines[i]!) {
          const opacity = lineFade(nextRect.top - line.getBoundingClientRect().bottom);
          line.style.opacity = opacity === 1 ? "" : String(opacity);
        }
      });
    };
    update();
    const stop = onFrame(update);
    // Line fades depend on each line's own position, so re-measure when the layout moves without a scroll (text size
    // in the accessibility menu, a font swap, a width-only resize).
    const resized = new ResizeObserver(() => {
      lastY = Number.NaN;
    });
    files.forEach((f) => resized.observe(f));
    return () => {
      stop();
      resized.disconnect();
      files.forEach((f) => (f.style.filter = ""));
      lines.flat().forEach((l) => (l.style.opacity = ""));
    };
  }, [enabled]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
