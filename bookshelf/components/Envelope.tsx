"use client";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clsx } from "clsx";

export default function Envelope({ onClick }: { onClick: () => void }) {
  const reduced = useReducedMotion();
  return (
    <button
      aria-label="Open contact"
      onClick={onClick}
      className={clsx(
        "relative flex flex-col items-center gap-1 cursor-pointer select-none outline-none",
        "focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 rounded",
        !reduced && "transition-transform duration-200 hover:-translate-y-2 hover:scale-105"
      )}
    >
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="74" height="50" rx="6" fill="#fff8ee" stroke="#d9b980" strokeWidth="2.5"/>
        <path d="M2 10 L39 34 L76 10" stroke="#d9b980" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
        <circle cx="39" cy="37" r="9" fill="#c0392b" opacity=".92"/>
        <text x="39" y="41.5" textAnchor="middle" fontSize="11" fill="white" fontFamily="serif" fontWeight="bold">✦</text>
      </svg>
      <span className="text-[11px] font-extrabold text-amber-800 uppercase tracking-wide">Contact me</span>
    </button>
  );
}
