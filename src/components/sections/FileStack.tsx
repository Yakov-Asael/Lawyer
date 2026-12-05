"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/motion";
import { lineFade, onFrame, overlapRatio, stackRelease } from "@/lib/motion";

/**
 * The practice-area stack (spec 06). Each file is sticky one tab lower than the one before (CSS, `fileStickTop`), so
 * every earlier tab stays in view, like dividers in a binder. As the next file slides up, the covered file's lines
 * (`data-line`) fade one by one just before its edge reaches them (`lineFade`, owner choice A, 2026-12-04), so the
 * file never shows an empty surface; the covered file also dims (brightness 1 - overlap * .25). All files let go of
 * the top together (`stackRelease`), so the stack leaves as one binder with every tab in view. Motion off, the files
 * are not sticky (`still:static`), nothing is ever covered, and this does nothing.
 */
export function FileStack({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();

  useEffect(() => {
    if (!enabled) return;
    const files = Array.from(ref.current?.querySelectorAll<HTMLElement>("[data-file]") ?? []);
    const lines = files.map((file) => Array.from(file.querySelectorAll<HTMLElement>("[data-line]")));
    const spacer = spacerRef.current;

    // One release point for the whole stack: each file's own height without the pad set here last time.
    const align = () => {
      const tops = files.map((f) => parseFloat(getComputedStyle(f).top) || 0);
      const heights = files.map((f) => f.offsetHeight - (parseFloat(f.style.paddingBottom) || 0));
      const { pads, spacer: room } = stackRelease(tops, heights);
      // The pad extends a file's sticky box; the next file pulls itself up by the same amount, so the flow is unchanged.
      files.forEach((f, i) => {
        f.style.paddingBottom = pads[i] ? `${pads[i]}px` : "";
        const above = i > 0 ? pads[i - 1]! : 0;
        f.style.marginTop = above ? `-${above}px` : "";
      });
      // The grid's row gap above the spacer is part of the room; with no room needed the spacer is not there at all.
      if (spacer && ref.current) {
        const gap = parseFloat(getComputedStyle(ref.current).rowGap) || 0;
        spacer.style.display = room > 0 ? "block" : "";
        spacer.style.height = `${Math.max(0, room - gap)}px`;
      }
    };
    align();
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
        // The file's own box, without the release pad (an invisible part of its sticky box).
        const rect = file.getBoundingClientRect();
        const pad = parseFloat(file.style.paddingBottom) || 0;
        const overlap = overlapRatio({ bottom: rect.bottom - pad, height: rect.height - pad }, nextRect);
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
      align();
      lastY = Number.NaN;
    });
    // The bodies, not the files: the pads set above change the files' own size.
    files.forEach((f) => resized.observe(f.children[1]!));
    return () => {
      stop();
      resized.disconnect();
      files.forEach((f) => {
        f.style.filter = "";
        f.style.paddingBottom = "";
        f.style.marginTop = "";
      });
      if (spacer) spacer.style.cssText = "";
      lines.flat().forEach((l) => (l.style.opacity = ""));
    };
  }, [enabled]);

  return (
    <div ref={ref} className={className}>
      {children}
      {/* Room under the last file when an earlier one is taller (set by stackRelease; none with motion off). */}
      <div ref={spacerRef} aria-hidden="true" className="hidden" />
    </div>
  );
}
