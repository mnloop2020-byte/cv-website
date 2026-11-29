import type { Bi } from "../i18n/lang.ts";
import { futuPromo, type Video } from "./projects.ts";

export interface SkillGroup {
  icon: "spark" | "phone" | "server" | "database" | "file" | "video";
  title: Bi;
  items: string[];
  /** Example of this skill, played under the row. */
  video?: Video;
}

export const skillGroups: SkillGroup[] = [
  { icon: "spark", title: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" }, items: ["Multi-Agent Systems", "RAG", "pgvector", "LLM APIs", "Prompt Engineering", "Google Gemini", "n8n"] },
  { icon: "phone", title: { en: "Mobile & Frontend", ar: "الموبايل والواجهات" }, items: ["React Native", "Expo", "Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { icon: "server", title: { en: "Backend", ar: "الخوادم والـ APIs" }, items: ["FastAPI", "Python", "Node.js", "Express", "Laravel", "JWT Auth"] },
  { icon: "database", title: { en: "Data & DevOps", ar: "البيانات والتشغيل" }, items: ["PostgreSQL", "Supabase", "Prisma", "Redis", "Docker", "Git"] },
  { icon: "video", title: { en: "Video Editing", ar: "تعديل الفيديو" }, items: ["Promotional videos", "Motion graphics", "Arabic subtitles"], video: futuPromo },
  { icon: "file", title: { en: "Office", ar: "برامج المكتب" }, items: ["Excel", "PowerPoint", "Word"] },
];
