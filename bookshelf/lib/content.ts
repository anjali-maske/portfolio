/**
 * Typed content loaders. Each function reads the JSON file at build time.
 * A missing or malformed file throws so the build fails with a clear message.
 */
import { z } from "zod";

// ---------- schemas ----------

export const AboutSchema = z.object({
  chapter: z.number(),
  icon: z.string(),
  title: z.string(),
  intro: z.string(),
  bio: z.string(),
  skills: z.array(z.string()),
  links: z.object({
    github: z.string().url(),
    linkedin: z.string(),
    email: z.string(),
    resume: z.string(),
  }),
});

export const ProjectsSchema = z.object({
  chapter: z.number(),
  icon: z.string(),
  title: z.string(),
  intro: z.string(),
  items: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      color: z.string(),
    })
  ),
});

export const ExperienceSchema = z.object({
  chapter: z.number(),
  icon: z.string(),
  title: z.string(),
  intro: z.string(),
  items: z.array(
    z.object({
      role: z.string(),
      company: z.string(),
      location: z.string(),
      period: z.string(),
      highlights: z.array(z.string()),
    })
  ),
});

export const ExtraSchema = z.object({
  chapter: z.number(),
  icon: z.string(),
  title: z.string(),
  intro: z.string(),
  items: z.array(z.object({ label: z.string(), detail: z.string() })),
});

export const NowSchema = z.object({
  chapter: z.number(),
  icon: z.string(),
  title: z.string(),
  intro: z.string(),
  items: z.array(z.object({ label: z.string() })),
});

export const ContactSchema = z.object({
  icon: z.string(),
  title: z.string(),
  intro: z.string(),
  email: z.string(),
  github: z.string(),
  linkedin: z.string(),
  resume: z.string(),
});

// ---------- loaders ----------

function load<T>(schema: z.ZodType<T>, raw: unknown, file: string): T {
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `[content/${file}] invalid:\n${result.error.issues
        .map((i) => `  ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`
    );
  }
  return result.data;
}

export type About = z.infer<typeof AboutSchema>;
export type Projects = z.infer<typeof ProjectsSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Extra = z.infer<typeof ExtraSchema>;
export type Now = z.infer<typeof NowSchema>;
export type Contact = z.infer<typeof ContactSchema>;

// imported at build time via resolveJsonModule
import aboutRaw from "../../content/about.json";
import projectsRaw from "../../content/projects.json";
import experienceRaw from "../../content/experience.json";
import extraRaw from "../../content/extra.json";
import nowRaw from "../../content/now.json";
import contactRaw from "../../content/contact.json";

export const about = load(AboutSchema, aboutRaw, "about.json");
export const projects = load(ProjectsSchema, projectsRaw, "projects.json");
export const experience = load(ExperienceSchema, experienceRaw, "experience.json");
export const extra = load(ExtraSchema, extraRaw, "extra.json");
export const now = load(NowSchema, nowRaw, "now.json");
export const contact = load(ContactSchema, contactRaw, "contact.json");
