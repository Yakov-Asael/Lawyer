import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge knows only Tailwind's own classes. Our `@utility text-trim` (globals.css) looks like a text colour to
 * it, so a variant's `text-ink` would drop it; its own group keeps it.
 */
const twMerge = extendTailwindMerge<"text-trim">({
  extend: {
    classGroups: { "text-trim": ["text-trim"] },
    // It sets line-height, so a later leading-* replaces it (and the other way round).
    conflictingClassGroups: { "text-trim": ["leading"], leading: ["text-trim"] },
  },
});

/** Merge Tailwind class lists, resolving conflicts (shadcn convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
