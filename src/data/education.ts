import type { Bi } from "../i18n/lang.ts";

export interface EducationItem {
  title: Bi;
  place: Bi;
  period: string;
}

export const training = {
  title: { en: "AI Full Stack Development", ar: "AI Full Stack Development" } as Bi,
  org: "Core Istanbul",
  period: "2026",
  points: [
    { en: "REST APIs with Express 5, TypeScript and Zod", ar: "REST APIs باستخدام Express 5 وTypeScript وZod" },
    { en: "Prisma with PostgreSQL", ar: "Prisma مع PostgreSQL" },
    { en: "JWT authentication with USER/ADMIN roles", ar: "مصادقة JWT مع صلاحيات USER وADMIN" },
  ] as Bi[],
  repo: "https://github.com/mnloop2020-byte/backend_CoreIstabul",
};

export const education: EducationItem[] = [
  {
    title: { en: "B.Sc. Software Engineering", ar: "بكالوريوس هندسة البرمجيات" },
    place: { en: "Nişantaşı University, Istanbul", ar: "جامعة نيشانتاشي، إسطنبول" },
    period: "2023 – 2027",
  },
  {
    title: { en: "English Language Program", ar: "برنامج اللغة الإنجليزية" },
    place: { en: "Altınbaş University · Intensive English", ar: "جامعة ألتن باش · برنامج إنجليزي مكثف" },
    period: "2022 – 2023",
  },
  {
    title: { en: "Turkish Language Program", ar: "برنامج اللغة التركية" },
    place: { en: "Istanbul Sabahattin Zaim University", ar: "جامعة إسطنبول صباح الدين زعيم" },
    period: "2021 – 2022",
  },
];

export const courses: { title: string; provider: string }[] = [
  { title: "AI Automation & AI Agents", provider: "Coursera" },
  { title: "n8n Workflow Automation", provider: "Coursera" },
  { title: "React & Next.js Front-End Development", provider: "Coursera" },
  { title: "Prompt Engineering & LLM Applications", provider: "Coursera" },
];
