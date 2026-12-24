"use client";

import {
  Baby,
  Briefcase,
  Car,
  FileText,
  Handshake,
  HeartHandshake,
  Home,
  PenLine,
  Scale,
  ScrollText,
  ShieldCheck,
  Stamp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef } from "react";
import type { ServiceIcon } from "@content/data";

/** Presentation only: which lucide icon each content key shows. */
const ICONS: Record<ServiceIcon, LucideIcon> = {
  scale: Scale,
  users: Users,
  scroll: ScrollText,
  stamp: Stamp,
  baby: Baby,
  handshake: Handshake,
  "heart-handshake": HeartHandshake,
  "shield-check": ShieldCheck,
  home: Home,
  "file-text": FileText,
  car: Car,
  briefcase: Briefcase,
  pen: PenLine,
};

/**
 * A lucide icon whose strokes can draw themselves in (spec 22). Every shape gets pathLength="1", so each stroke takes
 * the whole animation whatever its length; the CSS (`.icon-draw [pathLength]`, globals.css) only touches shapes that
 * carry it, so before hydration, or without motion, the icon is simply drawn.
 */
export function DrawIcon({ name, className }: { name: ServiceIcon; className?: string }) {
  const Icon = ICONS[name];
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    ref.current?.querySelectorAll("path, circle, rect, line, polyline, polygon, ellipse").forEach((el) => el.setAttribute("pathLength", "1"));
  }, []);
  return <Icon ref={ref} className={`icon-draw ${className ?? ""}`} strokeWidth={1.6} aria-hidden="true" />;
}
