import type { Experience } from "@/lib/content";

interface Props { data: Experience }

export function ExperienceLeft({ data }: Props) {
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

export function ExperienceRight({ data }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {data.items.map((item) => (
        <div key={item.company} className="rounded-xl p-4 bg-blue-50 border border-blue-100">
          <p className="font-black text-blue-900 text-sm">{item.role}</p>
          <p className="text-xs text-blue-700 font-semibold mt-0.5">{item.company} · {item.location}</p>
          <p className="text-xs text-stone-400 mt-0.5 mb-3">{item.period}</p>
          <ul className="flex flex-col gap-1">
            {item.highlights.map((h) => (
              <li key={h} className="text-xs text-stone-700 flex gap-2">
                <span className="text-blue-400 mt-0.5 flex-shrink-0">▸</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-auto text-xs text-stone-300 font-semibold text-right">{data.chapter * 2}</p>
    </div>
  );
}
