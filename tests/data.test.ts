import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { projects, featuredProjects, moreProjects, getProject, nextFeatured } from "../src/data/projects.ts";
import { profile } from "../src/data/profile.ts";
import { skillGroups } from "../src/data/skills.ts";
import { education, training, courses } from "../src/data/education.ts";
import { languages } from "../src/data/languages.ts";
import { videos } from "../src/data/videos.ts";
import { ui } from "../src/i18n/ui.ts";

const FEATURED = ["ai-futu", "bunya", "ai-business-manager", "ai-cfo-system", "ai-customer-agent", "education-management-system", "slayy"];

test("seven featured projects in the agreed order, AI Futu first, SLAYY last", () => {
  assert.deepEqual(featuredProjects.map((p) => p.slug), FEATURED);
});

test("seven more projects", () => {
  assert.equal(moreProjects.length, 7);
});

test("slugs are unique", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
});

test("the Core Istanbul assignments repo is not a project", () => {
  assert.ok(!JSON.stringify(projects).includes("backend_CoreIstabul"));
});

test("getProject finds by slug and returns undefined for unknown slugs", () => {
  assert.equal(getProject("ai-cfo-system")?.title, "AI CFO System");
  assert.equal(getProject("nope"), undefined);
});

test("nextFeatured wraps around to the first project", () => {
  assert.equal(nextFeatured("education-management-system").slug, "slayy");
  assert.equal(nextFeatured("slayy").slug, "ai-futu");
  assert.equal(nextFeatured("ai-business-manager").slug, "ai-cfo-system");
});

test("every featured project has a visual, a problem and 4 to 6 features", () => {
  for (const p of featuredProjects) {
    assert.ok(p.visual, `${p.slug} visual`);
    assert.ok(p.problem, `${p.slug} problem`);
    assert.ok(p.features && p.features.length >= 4 && p.features.length <= 6, `${p.slug} features`);
  }
});

test("AI CFO shows its real login screenshot and AI Business the drawn phone", () => {
  assert.deepEqual(getProject("ai-cfo-system")?.visual, { kind: "image", src: "projects/ai-cfo-system.webp" });
  assert.deepEqual(getProject("ai-business-manager")?.visual, { kind: "phone" });
});

test("image visuals point to files that exist under public/", () => {
  for (const p of projects) {
    if (p.visual?.kind !== "image") continue;
    assert.ok(!p.visual.src.startsWith("/"), `${p.slug} path must be relative`);
    assert.ok(existsSync(`public/${p.visual.src}`), `${p.slug} file missing`);
    if (p.visual.overlay) assert.ok(existsSync(`public/${p.visual.overlay}`), `${p.slug} overlay missing`);
  }
  assert.ok(existsSync(`public/${profile.photo}`), "profile photo missing");
});

const ALL = { profile, projects, skillGroups, education, training, courses, languages, videos, ui };

function bilingual(value: unknown, out: { en: unknown; ar: unknown }[] = []) {
  if (Array.isArray(value)) value.forEach((v) => bilingual(v, out));
  else if (value && typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length === 2 && keys.includes("en") && keys.includes("ar")) out.push(value as { en: unknown; ar: unknown });
    else Object.values(value).forEach((v) => bilingual(v, out));
  }
  return out;
}

test("every bilingual text has both English and Arabic", () => {
  const texts = bilingual(ALL);
  assert.ok(texts.length > 50);
  for (const t of texts) {
    assert.ok(typeof t.en === "string" && t.en.trim(), `missing en: ${JSON.stringify(t)}`);
    assert.ok(typeof t.ar === "string" && t.ar.trim(), `missing ar: ${JSON.stringify(t)}`);
  }
});

test("no wording that marks study or training as unfinished, and no status labels", () => {
  const text = JSON.stringify(ALL);
  for (const word of ["Assignments", "الواجبات", "expected", "Present", "trainee", "In development", "متوقع", "حتى الآن", "متدرب", "قيد التطوير", "منشور"]) {
    assert.ok(!text.includes(word), `found "${word}"`);
  }
});

test("Arabic name uses the owner's spelling", () => {
  assert.equal(profile.name.ar, "محمد نجيب الحفيظي");
});

test("AI Futu links to its live site and Instagram, with no GitHub link (private repo)", () => {
  const futu = getProject("ai-futu");
  assert.deepEqual(futu?.links, [
    { kind: "live", url: "https://ai-futu.netlify.app/en" },
    { kind: "instagram", url: "https://www.instagram.com/ai.futu/" },
  ]);
});

test("the profile has the Instagram account used for programming content", () => {
  assert.equal(profile.instagram.handle, "@ai.futu");
  assert.equal(profile.instagram.url, "https://www.instagram.com/ai.futu/");
});

test("AI FUTU has its promo video and poster", () => {
  const video = getProject("ai-futu")?.video;
  assert.deepEqual(video, { src: "media/ai-futu-promo.mp4", poster: "media/ai-futu-promo.jpg" });
  assert.ok(existsSync(`public/${video!.src}`) && existsSync(`public/${video!.poster}`));
});

test("edited videos have their own section: Cups & Clouds first, AI FUTU promo included", () => {
  assert.deepEqual(videos.map((v) => v.slug), ["cups-and-clouds", "ai-futu"]);
  assert.equal(videos[1].src, getProject("ai-futu")?.video?.src);
  for (const v of videos) {
    assert.ok(existsSync(`public/${v.src}`) && existsSync(`public/${v.poster}`), `${v.slug} files missing`);
  }
  // Video Editing stays a skill, but the video itself is shown only in the videos section.
  assert.ok(skillGroups.some((g) => g.title.en === "Video Editing"));
  assert.ok(skillGroups.every((g) => !("video" in g)));
});

test("site images use the lighter WebP format", () => {
  assert.ok(profile.photo.endsWith(".webp"), "profile photo");
  for (const p of projects) if (p.visual?.kind === "image") assert.ok(p.visual.src.endsWith(".webp"), p.slug);
});

test("Bunya is a private project with its real screenshot and no public links", () => {
  const bunya = getProject("bunya");
  assert.deepEqual(bunya?.visual, { kind: "image", src: "projects/bunya.webp" });
  assert.deepEqual(bunya?.links, []);
});

test("the CV download points to the new PDF in public/", () => {
  assert.equal(profile.cv, "Mohammed-Alhafidi-CV.pdf");
  assert.ok(existsSync(`public/${profile.cv}`));
});
