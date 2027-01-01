import type { Projects } from "@/lib/content";

interface Props { data: Projects }

export function ProjectsLeft({ data }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="text-3xl mb-3" aria-hidden="true">{data.icon}</div>
      <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Chapter {data.chapter}</p>
      <h2 className="text-3xl font-black text-stone-800 mb-3 leading-tight">{data.title}</h2>
      <p className="text-stone-500 text-sm">{data.intro}</p>
      <p className="mt-auto text-xs text-stone-300 font-semibold">{data.chapter * 2 - 1}</p>
    </div>
  );
}

export function ProjectsRight({ data }: Props) {
  return (
    <div className="flex flex-col gap-4 overflow-y-auto">
      {data.items.map((item) => (
        <div
          key={item.title}
          className="rounded-xl p-4 border border-stone-200"
          style={{ background: item.color }}
        >
          {/* small colour-block illustration placeholder */}
          <div className="w-full h-16 rounded-lg mb-3 bg-white/60 flex items-center justify-center text-2xl">
            {item.tags[0] === "VGG16" ? "🖐️" : "👁️"}
          </div>
          <h3 className="font-bold text-stone-800 text-sm mb-1">{item.title}</h3>
          <p className="text-xs text-stone-600 mb-2 leading-relaxed">{item.description}</p>
          <div className="flex flex-wrap gap-1">
            {item.tags.map((tag) => (
              <span key={tag} className="px-1.5 py-0.5 rounded bg-white/70 text-stone-600 text-[10px] font-semibold">{tag}</span>
            ))}
          </div>
        </div>
      ))}
      <p className="mt-auto text-xs text-stone-300 font-semibold text-right">{data.chapter * 2}</p>
    </div>
  );
}
