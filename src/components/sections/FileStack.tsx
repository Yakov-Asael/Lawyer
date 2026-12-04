"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/motion";
import { coverFade, onFrame, overlapRatio } from "@/lib/motion";

/**
 * The practice-area stack (spec 06). Each file is sticky one tab lower than the one before (CSS, `fileStickTop`), so
 * every earlier tab stays in view, like dividers in a binder. This only fades a covered file: its body content goes
 * (`--covered`, see CourtFile) while its tab stays, and it dims (brightness 1 - overlap * .25). Motion off, the files
 * are not sticky (`still:static`), nothing is ever covered, and this does nothing.
 */
export function FileStack({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();

  useEffect(() => {
    if (!enabled) return;
    const files = Array.from(ref.current?.querySelectorAll<HTMLElement>("[data-file]") ?? []);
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
        const overlap = overlapRatio(file.getBoundingClientRect(), next.getBoundingClientRect());
        file.style.setProperty("--covered", String(coverFade(overlap)));
        file.style.filter = overlap > 0 ? `brightness(${1 - overlap * 0.25})` : "";
      });
    };
    update();
    const stop = onFrame(update);
    return () => {
      stop();
      files.forEach((f) => {
        f.style.removeProperty("--covered");
        f.style.filter = "";
      });
    };
  }, [enabled]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
