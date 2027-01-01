"use client";

import { useState } from "react";
import BookSpine from "./BookSpine";
import Envelope from "./Envelope";
import { Plant, Trophy, Camera } from "./ShelfObjects";
import BookModal from "./BookModal";

import { AboutLeft, AboutRight } from "./pages/AboutPage";
import { ProjectsLeft, ProjectsRight } from "./pages/ProjectsPage";
import { ExperienceLeft, ExperienceRight } from "./pages/ExperiencePage";
import { ExtraLeft, ExtraRight } from "./pages/ExtraPage";
import { NowLeft, NowRight } from "./pages/NowPage";
import { ContactLeft, ContactRight } from "./pages/ContactPage";

import type { About, Projects, Experience, Extra, Now, Contact } from "@/lib/content";

interface ShelfProps {
  about: About;
  projects: Projects;
  experience: Experience;
  extra: Extra;
  now: Now;
  contact: Contact;
}

type OpenBook = null | "about" | "projects" | "experience" | "extra" | "now" | "contact";

interface BookDef {
  key: OpenBook;
  number: number;
  title: string;
  icon: string;
  color: string;       // bg class
  hex: string;         // for modal border
  heightClass: string;
  widthClass: string;
}

const BOOK_DEFS: BookDef[] = [
  { key: "about",      number: 1, title: "About",           icon: "👩‍💻", color: "bg-green-500",  hex: "#22c55e", heightClass: "h-52", widthClass: "w-14" },
  { key: "projects",   number: 2, title: "Projects",        icon: "💡", color: "bg-red-500",    hex: "#ef4444", heightClass: "h-60", widthClass: "w-16" },
  { key: "experience", number: 3, title: "Experience",      icon: "🏢", color: "bg-blue-500",   hex: "#3b82f6", heightClass: "h-56", widthClass: "w-14" },
  { key: "extra",      number: 4, title: "Extra Curricular",icon: "🏆", color: "bg-yellow-400", hex: "#facc15", heightClass: "h-48", widthClass: "w-14" },
  { key: "now",        number: 5, title: "Now",             icon: "🌱", color: "bg-purple-500", hex: "#a855f7", heightClass: "h-44", widthClass: "w-12" },
];

export default function Shelf({ about, projects, experience, extra, now, contact }: ShelfProps) {
  const [open, setOpen] = useState<OpenBook>(null);

  function getModal() {
    if (!open) return null;
    switch (open) {
      case "about":
        return { hex: "#22c55e", left: <AboutLeft data={about} />, right: <AboutRight data={about} /> };
      case "projects":
        return { hex: "#ef4444", left: <ProjectsLeft data={projects} />, right: <ProjectsRight data={projects} /> };
      case "experience":
        return { hex: "#3b82f6", left: <ExperienceLeft data={experience} />, right: <ExperienceRight data={experience} /> };
      case "extra":
        return { hex: "#facc15", left: <ExtraLeft data={extra} />, right: <ExtraRight data={extra} /> };
      case "now":
        return { hex: "#a855f7", left: <NowLeft data={now} />, right: <NowRight data={now} /> };
      case "contact":
        return { hex: "#c0392b", left: <ContactLeft data={contact} />, right: <ContactRight data={contact} /> };
    }
  }

  const modal = getModal();

  return (
    <>
      {/* shelf row */}
      <div className="relative w-full max-w-4xl mx-auto px-10">
        {/* books + objects sit on this invisible floor */}
        <div className="flex items-end gap-2.5 pb-5">
          {/* books */}
          {BOOK_DEFS.map((b) => (
            <BookSpine
              key={b.key}
              number={b.number}
              title={b.title}
              icon={b.icon}
              color={b.color}
              heightClass={b.heightClass}
              widthClass={b.widthClass}
              isOpen={open === b.key}
              onClick={() => setOpen(open === b.key ? null : b.key!)}
            />
          ))}

          {/* spacer */}
          <div className="flex-1" />

          {/* envelope */}
          <Envelope onClick={() => setOpen(open === "contact" ? null : "contact")} />

          {/* decorative objects */}
          <div className="flex items-end gap-2">
            <Plant />
            <Trophy />
            <Camera />
          </div>
        </div>

        {/* shelf board */}
        <div
          className="w-full h-5 rounded-sm"
          style={{
            background: "linear-gradient(180deg,#c4873a 0 40%,#a06428 40% 80%,#8a5420 80% 100%)",
            boxShadow: "0 6px 18px rgba(100,60,20,0.22)",
          }}
        />

        {/* brackets */}
        <div className="absolute bottom-5 left-6">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="#7a4e2a" aria-hidden="true">
            <polygon points="0,0 28,0 28,17 0,28"/>
          </svg>
        </div>
        <div className="absolute bottom-5 right-6">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="#7a4e2a" aria-hidden="true">
            <polygon points="28,0 0,0 0,17 28,28"/>
          </svg>
        </div>
      </div>

      {/* modal */}
      {open && modal && (
        <BookModal
          accentColor={modal.hex}
          leftPage={modal.left}
          rightPage={modal.right}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
