"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clsx } from "clsx";

export interface BookSpineProps {
  number: number;
  title: string;
  icon: string;
  color: string;       // tailwind bg class, e.g. "bg-green-500"
  heightClass: string; // e.g. "h-52"
  widthClass: string;  // e.g. "w-16"
  onClick: () => void;
  isOpen: boolean;
}

export default function BookSpine({
  number,
  title,
  icon,
  color,
  heightClass,
  widthClass,
  onClick,
  isOpen,
}: BookSpineProps) {
  const reduced = useReducedMotion();

  return (
    <button
      aria-label={`Open ${title}`}
      aria-expanded={isOpen}
      onClick={onClick}
      className={clsx(
        "relative flex flex-col items-center justify-between",
        "rounded-sm rounded-tr-xl rounded-br-xl",
        "cursor-pointer select-none outline-none",
        "border border-black/10",
        "shadow-[3px_0_0_rgba(0,0,0,0.12),inset_-3px_0_0_rgba(255,255,255,0.18),inset_3px_0_0_rgba(255,255,255,0.18)]",
        "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-600",
        color,
        heightClass,
        widthClass,
        !reduced && "transition-transform duration-200 ease-out hover:-translate-y-3 hover:scale-105",
        reduced && "hover:outline hover:outline-2 hover:outline-amber-600",
      )}
    >
      {/* top icon */}
      <span className="mt-3 text-lg leading-none" aria-hidden="true">{icon}</span>

      {/* vertical title */}
      <span
        className="[writing-mode:vertical-rl] rotate-180 text-white/90 font-bold tracking-wide uppercase text-xs leading-tight flex-1 flex items-center"
        style={{ textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
      >
        {title}
      </span>

      {/* number badge at bottom */}
      <span className="mb-3 w-5 h-5 rounded-full bg-white/25 flex items-center justify-center text-white font-black text-[10px]">
        {number}
      </span>

      {/* left spine highlight */}
      <span
        className="absolute inset-y-0 left-0 w-2 rounded-l-sm bg-white/20 pointer-events-none"
        aria-hidden="true"
      />
    </button>
  );
}
