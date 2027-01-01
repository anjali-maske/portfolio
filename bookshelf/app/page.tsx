import Shelf from "@/components/Shelf";
import { about, projects, experience, extra, now, contact } from "@/lib/content";

export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center overflow-hidden relative"
      style={{
        background: "linear-gradient(160deg,#fdf6e3 0%,#f5ead5 60%,#ede0c4 100%)",
      }}
    >
      {/* soft sunbeam top-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 55% at 12% 10%, rgba(255,230,140,0.38) 0%, transparent 70%)",
        }}
      />

      {/* window decoration top-right */}
      <div
        aria-hidden="true"
        className="absolute top-10 right-14 w-28 h-24 rounded-lg border-[3px] border-[#c8dde6] bg-[#d8eef5] overflow-hidden"
        style={{ boxShadow: "3px 3px 0 #b4cad4" }}
      >
        {/* cross frame */}
        <span className="absolute inset-y-0 left-1/2 w-[3px] bg-[#b4cad4] -translate-x-1/2" />
        <span className="absolute inset-x-0 top-1/2 h-[3px] bg-[#b4cad4] -translate-y-1/2" />
        {/* photo card */}
        <div className="absolute bottom-2 right-2 w-10 h-8 rounded bg-[#c9e6b2] border-2 border-white shadow-sm">
          <div className="absolute bottom-1 left-1 right-1 h-2 bg-[#6fa86d] rounded" />
        </div>
      </div>

      {/* heading */}
      <header className="relative z-10 text-center mb-10 px-4">
        <h1 className="text-5xl sm:text-6xl font-black text-stone-800 tracking-tight">
          Anjali&apos;s Bookshelf
        </h1>
        <p className="mt-2 text-base sm:text-lg font-semibold text-stone-500">
          A little shelf about what I learn and build.
        </p>
      </header>

      {/* the shelf */}
      <section className="relative z-10 w-full px-4">
        <Shelf
          about={about}
          projects={projects}
          experience={experience}
          extra={extra}
          now={now}
          contact={contact}
        />
      </section>
    </main>
  );
}
