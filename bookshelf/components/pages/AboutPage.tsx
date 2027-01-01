import type { About } from "@/lib/content";

interface Props { data: About }

export function AboutLeft({ data }: Props) {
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

export function AboutRight({ data }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-2">Bio</h3>
        <p className="text-sm text-stone-700 leading-relaxed">{data.bio}</p>
      </div>
      <div>
        <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-2">Skills</h3>
        <div className="flex flex-wrap gap-1.5">
          {data.skills.map((s) => (
            <span key={s} className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-semibold">{s}</span>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-2">Links</h3>
        <ul className="flex flex-col gap-1.5 text-sm">
          {data.links.github !== "PLACEHOLDER_GITHUB_URL" && (
            <li><a href={data.links.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">GitHub →</a></li>
          )}
          {data.links.linkedin !== "PLACEHOLDER_LINKEDIN_URL" && (
            <li><a href={data.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">LinkedIn →</a></li>
          )}
          {data.links.email !== "PLACEHOLDER_EMAIL" && (
            <li><a href={`mailto:${data.links.email}`} className="text-blue-600 hover:underline font-semibold">Email →</a></li>
          )}
          {data.links.resume !== "PLACEHOLDER_RESUME_URL" && (
            <li><a href={data.links.resume} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">Resume →</a></li>
          )}
        </ul>
      </div>
      <p className="mt-auto text-xs text-stone-300 font-semibold text-right">{data.chapter * 2}</p>
    </div>
  );
}
