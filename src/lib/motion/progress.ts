/** Pure scroll math shared by every scroll-driven effect. */

export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/**
 * Progress of an element through the viewport: 0 when its top meets the viewport bottom,
 * 1 when its bottom leaves the viewport top.
 */
export function viewportProgress(rect: Pick<DOMRect, "top" | "height">, viewportHeight: number): number {
  const travel = viewportHeight + rect.height;
  if (travel <= 0) return 1;
  return clamp01((viewportHeight - rect.top) / travel);
}

/** Re-map a 0..1 progress so an effect runs only inside [start, start + span]. */
export function remap(progress: number, start: number, span: number): number {
  if (span <= 0) return progress >= start ? 1 : 0;
  return clamp01((progress - start) / span);
}

/**
 * Reading progress through a block of text (statement scrub, spec 04): 0 when the block's top reaches
 * `startAt` of the viewport height, 1 after scrolling the block's height plus `extra` of the viewport.
 */
export function readingProgress(
  rect: Pick<DOMRect, "top" | "height">,
  viewportHeight: number,
  startAt = 0.82,
  extra = 0.25,
): number {
  const span = rect.height + viewportHeight * extra;
  if (span <= 0) return 1;
  return clamp01((viewportHeight * startAt - rect.top) / span);
}

/**
 * How much of a stacked card is covered by the next one (practice-area files, spec 06):
 * 0 when the next card's top is at or below this card's bottom, 1 when it covers the full height.
 */
export function overlapRatio(card: Pick<DOMRect, "bottom" | "height">, next: Pick<DOMRect, "top">): number {
  if (card.height <= 0) return 0;
  return clamp01((card.bottom - next.top) / card.height);
}

/**
 * Practice-area stack geometry (spec 06): the first file sticks at 128px and each later one a tab lower, so every
 * tab above the current file stays in view, like dividers in a binder (owner feedback, 2026-11-29).
 */
export const FILE_STICK_TOP = 128;
export const FILE_TAB = 44;

/** Sticky top of the file at `index` (0-based). */
export function fileStickTop(index: number, stick = FILE_STICK_TOP, tab = FILE_TAB): number {
  return stick + index * tab;
}

/**
 * Opacity of one line of a covered file (heading, paragraph, button, list row), from the gap between the line's
 * bottom and the next file's top edge (owner choice A, 2026-12-04). A line stays fully visible until the next file
 * comes within 44px of it, then fades over 36px and is gone 8px before the edge reaches it. So the file never shows
 * an empty surface, and no text peeks out beside the next file's narrower tab.
 */
export const LINE_FADE_END = 8;
export const LINE_FADE_SPAN = 36;

export function lineFade(gap: number): number {
  return clamp01((gap - LINE_FADE_END) / LINE_FADE_SPAN);
}

/**
 * Makes the whole stack let go of the top at one moment, so it scrolls away as one binder with every tab in view
 * (owner, 2026-12-05). A sticky file lets go when the stack's bottom reaches its stick top + its height; files differ
 * in height, and the last file has nothing below it to stick against, so it used to slide up over the earlier tabs.
 * Every file but the last gets an invisible bottom pad (cancelled by an equal negative margin, so the flow is
 * unchanged) that moves its release to the common point; `spacer` is the room the last file needs below it when an
 * earlier file is the tallest.
 */
export function stackRelease(tops: readonly number[], heights: readonly number[]): { pads: number[]; spacer: number } {
  const ends = tops.map((t, i) => t + heights[i]!);
  const release = Math.max(...ends);
  const last = ends.length - 1;
  return {
    pads: ends.map((end, i) => (i === last ? 0 : Math.round(release - end))),
    spacer: Math.max(0, Math.round(release - ends[last]!)),
  };
}
