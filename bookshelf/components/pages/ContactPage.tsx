import type { Contact } from "@/lib/content";

interface Props { data: Contact }

export function ContactLeft({ data }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="text-3xl mb-3" aria-hidden="true">{data.icon}</div>
      <h2 className="text-3xl font-black text-stone-800 mb-3 leading-tight">{data.title}</h2>
      <p className="text-stone-500 text-sm">{data.intro}</p>
    </div>
  );
}

export function ContactRight({ data }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {data.email !== "PLACEHOLDER_EMAIL" && (
        <a href={`mailto:${data.email}`} className="rounded-xl p-4 bg-red-50 border border-red-100 flex gap-3 items-center hover:bg-red-100 transition-colors">
          <span className="text-2xl flex-shrink-0">📧</span>
          <div>
            <p className="font-bold text-stone-800 text-sm">Email</p>
            <p className="text-xs text-stone-500">{data.email}</p>
          </div>
        </a>
      )}
      {data.github !== "PLACEHOLDER_GITHUB_URL" && (
        <a href={data.github} target="_blank" rel="noopener noreferrer" className="rounded-xl p-4 bg-stone-50 border border-stone-200 flex gap-3 items-center hover:bg-stone-100 transition-colors">
          <span className="text-2xl flex-shrink-0">🐙</span>
          <div>
            <p className="font-bold text-stone-800 text-sm">GitHub</p>
            <p className="text-xs text-stone-500">anjali-maske</p>
          </div>
        </a>
      )}
      {data.linkedin !== "PLACEHOLDER_LINKEDIN_URL" && (
        <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-xl p-4 bg-blue-50 border border-blue-100 flex gap-3 items-center hover:bg-blue-100 transition-colors">
          <span className="text-2xl flex-shrink-0">💼</span>
          <div>
            <p className="font-bold text-stone-800 text-sm">LinkedIn</p>
          </div>
        </a>
      )}
      {data.resume !== "PLACEHOLDER_RESUME_URL" && (
        <a href={data.resume} target="_blank" rel="noopener noreferrer" className="rounded-xl p-4 bg-green-50 border border-green-100 flex gap-3 items-center hover:bg-green-100 transition-colors">
          <span className="text-2xl flex-shrink-0">📄</span>
          <div>
            <p className="font-bold text-stone-800 text-sm">Resume</p>
          </div>
        </a>
      )}
    </div>
  );
}
