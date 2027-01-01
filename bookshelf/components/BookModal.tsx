"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clsx } from "clsx";

export interface BookModalProps {
  accentColor: string;    // hex or tailwind-safe hex for border
  leftPage: React.ReactNode;
  rightPage: React.ReactNode;
  onClose: () => void;
}

export default function BookModal({ accentColor, leftPage, rightPage, onClose }: BookModalProps) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  // trap focus & Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    dialogRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    // backdrop
    <div
      className={clsx(
        "fixed inset-0 z-50 flex items-center justify-center p-4",
        "bg-stone-900/60 backdrop-blur-sm",
        !reduced && "animate-[fadeIn_.18s_ease]"
      )}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={clsx(
          "relative w-full max-w-3xl rounded-2xl overflow-hidden outline-none",
          "grid grid-cols-1 md:grid-cols-2",
          "shadow-2xl",
          !reduced && "animate-[scaleIn_.22s_cubic-bezier(.34,1.56,.64,1)]"
        )}
        style={{ border: `4px solid ${accentColor}` }}
      >
        {/* left page */}
        <div className="bg-[#fffdf7] p-7 min-h-[320px] overflow-y-auto">
          {leftPage}
        </div>
        {/* right page */}
        <div className="bg-[#fdf6e3] p-7 min-h-[320px] overflow-y-auto border-t-2 md:border-t-0 md:border-l-2 border-amber-200">
          {rightPage}
        </div>

        {/* close button */}
        <button
          onClick={onClose}
          aria-label="Close book"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center text-amber-900 font-black text-sm transition-colors"
        >
          ✕
        </button>

        {/* accent stripe */}
        <span
          className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl pointer-events-none"
          style={{ background: accentColor }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
