import type { Now } from "@/lib/content";

interface Props { data: Now }

export function NowLeft({ data }: Props) {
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

export function NowRight({ data }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {data.items.map((item) => (
        <div key={item.label} className="rounded-xl p-3 bg-purple-50 border border-purple-100 flex gap-3 items-center">
          <span className="text-purple-400 text-base flex-shrink-0">🌱</span>
          <p className="text-sm text-stone-700 font-semibold">{item.label}</p>
        </div>
      ))}
      <p className="mt-auto text-xs text-stone-300 font-semibold text-right">{data.chapter * 2}</p>
    </div>
  );
}
