import type { Bi } from "../i18n/lang.ts";
import { futuPromo } from "./projects.ts";

export interface EditedVideo {
  slug: string;
  title: string;
  type: Bi;
  /** Paths relative to public/. */
  src: string;
  poster: string;
  /** Phone-shaped (9:16) or wide (16:9). */
  vertical: boolean;
  duration: string;
}

/** Videos the owner edited. The first one is shown on the stage when the page opens. */
export const videos: EditedVideo[] = [
  {
    slug: "cups-and-clouds",
    title: "Cups & Clouds",
    type: { en: "Coffee house promo · Istanbul", ar: "إعلان مقهى · إسطنبول" },
    src: "media/cups-and-clouds-promo.mp4",
    poster: "media/cups-and-clouds-promo.jpg",
    vertical: true,
    duration: "0:25",
  },
  {
    slug: "ai-futu",
    title: "AI FUTU",
    type: { en: "Platform promo · Arabic", ar: "فيديو ترويجي للمنصة · بالعربية" },
    src: futuPromo.src,
    poster: futuPromo.poster,
    vertical: false,
    duration: "2:50",
  },
];
