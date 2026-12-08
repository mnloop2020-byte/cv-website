import type { Bi } from "../i18n/lang.ts";

export const profile = {
  name: { en: "Mohammed Najeeb Alhafidi", ar: "محمد نجيب الحفيظي" } as Bi,
  logo: { en: "Mohammed Alhafidi", ar: "محمد الحفيظي" } as Bi,
  logoPrefix: { en: "Eng.", ar: "م." } as Bi,
  title: { en: "AI Software Engineer", ar: "مهندس برمجيات ذكاء اصطناعي" } as Bi,
  bio: {
    en: "I build complete software products, from mobile apps and web platforms to APIs and AI systems that work with real business data.",
    ar: "أبني منتجات برمجية متكاملة، من تطبيقات الموبايل ومنصات الويب إلى الـ APIs وأنظمة الذكاء الاصطناعي التي تعمل على بيانات الأعمال الحقيقية.",
  } as Bi,
  meta: [
    { icon: "pin", text: { en: "Istanbul, Türkiye", ar: "إسطنبول، تركيا" } },
    { icon: "briefcase", text: { en: "AI Full Stack, Core Istanbul", ar: "AI Full Stack، Core Istanbul" } },
    { icon: "cap", text: { en: "Software Engineering, Nişantaşı University", ar: "هندسة البرمجيات، جامعة نيشانتاشي" } },
  ] as { icon: "pin" | "briefcase" | "cap"; text: Bi }[],
  photo: "myprofile.webp",
  /** PDF in public/, generated from cv/cv.html. */
  cv: "Mohammed-Alhafidi-CV.pdf",
  /** Bump whenever the photo or the CV file is replaced, so visitors get the new copy at once. */
  filesVersion: "20261208b",
  email: "mnloop2020@gmail.com",
  phone: "+90 534 609 2441",
  whatsapp: "https://wa.me/905346092441",
  github: "https://github.com/mnloop2020-byte",
  linkedin: "https://www.linkedin.com/in/mohammed-alhafidi-2b0277389",
  /** AI FUTU account, where the owner also shares programming content. */
  instagram: {
    handle: "@ai.futu",
    url: "https://www.instagram.com/ai.futu/",
    about: {
      en: "I share programming content on Instagram through the AI FUTU account.",
      ar: "أقدّم محتوى برمجياً على إنستغرام من خلال حساب AI FUTU.",
    } as Bi,
  },
};
