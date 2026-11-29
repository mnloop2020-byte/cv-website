# CV Website Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the portfolio as a formal, bilingual (EN/AR) dark-glass CV with four main projects that each open a detail page.

**Architecture:** All content lives in typed data modules under `src/data/` with every visible string as `{ en, ar }`. A tiny hash router (`#/projects/<slug>`, anything else = home) switches between `HomePage` and `ProjectPage`. A language context picks the language from the browser, sets `<html lang dir>`, and components read text through `pick()`. Pure logic (language detection, hash parsing, project lookup, data completeness) is tested with Node's built-in test runner; UI is verified by build + headless Chrome screenshots.

**Tech Stack:** React 19, TypeScript 5.9 (strict), Vite 7, Tailwind CSS v4, Node 22 `node:test` (native TS type stripping).

**Spec:** `docs/superpowers/specs/2026-11-29-cv-redesign-design.md`

## Amendments (override the tasks below where they differ)

Made after the mockup rounds; the spec was rewritten to match. Visual reference: `mockups/colors.html?p=3`.

- Colours: palette 3 from the spec (`#05130E` background, gold A `#C9A55C`, green B `#22A06B`), each in its fixed role; two static, non-overlapping background lights. Replaces the green/blue/violet ambient constraint below.
- No project status anywhere: drop `ProjectStatus`/`status` from the model and all "Live"/"In development" UI. Hero has no project/live counters.
- `Project.image?: string` becomes `Project.visual: { kind: "image"; src: string } | { kind: "phone" } | { kind: "dashboard" }`. AI CFO uses `{ kind: "dashboard" }`; Find My AI keeps no visual (it is a row).
- Hero (Task 5) follows the mockup: large 4:5 portrait centred on narrow screens, caption "Available for work", meta line "Istanbul · AI Full Stack, Core Istanbul · Software Engineering, Nişantaşı University".
- Sections (Tasks 6–7) follow the mockup: featured cards; more projects as rows; skills as rows; education as a timeline; languages as one row; contact glass panel; footer with "Last updated November 2026".
- Wording: Arabic name "محمد نجيب الحفيظي", logo "م. محمد الحفيظي"; Core Istanbul = "AI Full Stack Development", period "2026"; degree "2023 – 2027"; never "expected", "Present", "trainee", "in progress".
- Data test (Task 3) adds: no string in the data contains "expected", "Present", "trainee", "متوقع", "حتى الآن", "متدرب".

## Global Constraints

- No new dependencies (runtime or dev). Tests use `node --test`; no router library, no UI kit.
- Vite `base` stays `/cv-website/`; every `public/` asset URL is built with `import.meta.env.BASE_URL`.
- Colours: background `#060912`; ambient lights green `#10B981`, blue `#3B82F6`, a little violet `#8B5CF6`. Colour only in background glow, data visuals and status.
- Logo and buttons are single solid colours — no gradients on logo, buttons or text links.
- Logo wordmark: "Eng. Mohammed Alhafidi" / "م. محمد الحافظي". No "MN" badge.
- Title: "AI Software Engineer" / "مهندس برمجيات ذكاء اصطناعي".
- Font: IBM Plex Sans Arabic for both languages; small/body text colour `#A3ADBF`, line-height ≈ 1.8.
- Section order: Profile → Projects → Skills → Education & Certifications → Languages → Contact. No Experience section.
- Motion: ambient drift, one hero entrance, cursor spotlight on glass cards; all disabled under `prefers-reduced-motion: reduce`.
- Library REST API is not a project card; it is linked only from the Core Istanbul training entry.
- Every visible string exists in both English and Arabic.
- Do not stage `dist/`, `node_modules/`, or `*.tsbuildinfo` (they are tracked by mistake); always `git add` explicit paths.

## Review Focus

1. Unknown slug `#/projects/does-not-exist` → a "Project not found" page with a link home, not a blank screen. (Task 2 test + Task 7.)
2. Clicking a menu link (e.g. Skills) while on a project page → returns to home and scrolls to that section. (Task 2 test for `#skills` + Task 7 manual check.)
3. Browser language `ar-SA` → Arabic; `tr-TR` → English; empty list → English. (Task 1 tests.)
4. Site served under `/cv-website/` on GitHub Pages → screenshots and profile photo still load. (Task 3 test on image paths + Task 8 preview check.)
5. A string added in one language only → caught by the data completeness test, not by a visitor. (Task 3 test.)

---

### Task 0: Branch

- [ ] **Step 1:** `git switch -c feat/cv-redesign` (from `main`; the current uncommitted edits travel with it and are superseded by this plan).

---

### Task 1: Language model

**Files:**
- Create: `src/i18n/lang.ts`, `src/i18n/ui.ts`
- Test: `tests/lang.test.ts`
- Modify: `package.json` (add script `"test": "node --test tests/"`)

**Interfaces:**
- Produces: `type Lang = "en" | "ar"`, `type Bi = { en: string; ar: string }`, `detectLang(languages: readonly string[]): Lang`, `pick(text: Bi, lang: Lang): string`, `dirOf(lang: Lang): "ltr" | "rtl"`, and `ui: Record<UiKey, Bi>` in `ui.ts` (nav labels, button labels, "More projects", "Show less", "Live demo", "Demo on request", "Back to projects", "Next project", "Project not found", "Go home", "Customer page", "In progress").

- [ ] **Step 1: Write the failing tests** in `tests/lang.test.ts` (import from `../src/i18n/lang.ts`):
  - `detectLang(["ar-SA"]) === "ar"`, `detectLang(["AR"]) === "ar"`, `detectLang(["tr-TR", "ar"]) === "en"` (first language decides), `detectLang([]) === "en"`, `detectLang(["en-US"]) === "en"`.
  - `pick({ en: "Hi", ar: "مرحبا" }, "ar") === "مرحبا"`; `dirOf("ar") === "rtl"`; `dirOf("en") === "ltr"`.
- [ ] **Step 2:** `npm test` → FAIL (module not found).
- [ ] **Step 3:** Implement `lang.ts` (pure, no React imports) and `ui.ts`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(i18n): language detection and bilingual text helpers`.

---

### Task 2: Hash routing

**Files:**
- Create: `src/router/route.ts` (pure), `src/router/useRoute.ts` (hook)
- Test: `tests/route.test.ts`

**Interfaces:**
- Produces: `type Route = { name: "home"; section: string | null } | { name: "project"; slug: string }`, `parseHash(hash: string): Route`, `projectHref(slug: string): string` (returns `#/projects/<slug>`), `useRoute(): Route` (subscribes to `hashchange`).

- [ ] **Step 1: Write the failing tests:**
  - `parseHash("")` and `parseHash("#")` and `parseHash("#/")` → `{ name: "home", section: null }`.
  - `parseHash("#skills")` → `{ name: "home", section: "skills" }`.
  - `parseHash("#/projects/ai-cfo-system")` → `{ name: "project", slug: "ai-cfo-system" }`.
  - `parseHash("#/projects/")` → home, section null. `parseHash("#/projects/does-not-exist")` → project with that slug (existence is checked by the page, not the parser).
  - `projectHref("borrowbox") === "#/projects/borrowbox"`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement both files.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(router): hash routes for project pages`.

---

### Task 3: Content data + screenshots

**Files:**
- Create: `src/data/profile.ts`, `src/data/projects.ts`, `src/data/skills.ts`, `src/data/education.ts`, `src/data/languages.ts`
- Create: `public/projects/ai-cfo-system.png`, `ai-customer-agent.png`, `education-management-system.png`, `find-my-ai.png`
- Delete: `src/data/portfolio.ts` (after Task 4 removes its last importers — delete in Task 4)
- Test: `tests/data.test.ts`

**Interfaces:**
- Consumes: `Bi` from Task 1.
- Produces:
  - `profile`: `{ name: Bi; title: Bi; bio: Bi; location: Bi; university: Bi; email: string; phone: string; whatsapp: string; github: string; linkedin: string; photo: string }` (`photo: "myprofile.png"`, `linkedin: "https://www.linkedin.com/in/mohammed-alhafidi-2b0277389"`, `whatsapp: "https://wa.me/905346092441"`).
  - `type ProjectStatus = "live" | "in-development" | "code"`; `interface ProjectLink { kind: "live" | "github" | "customer"; url: string }`;
    `interface Project { slug: string; title: string; featured: boolean; status: ProjectStatus; type: Bi; summary: Bi; problem?: Bi; features?: Bi[]; stack: string[]; links: ProjectLink[]; image?: string }` (`image` is a path relative to `public/`, e.g. `"projects/ai-cfo-system.png"`; absent = drawn visual).
  - `projects: Project[]`, `featuredProjects`, `moreProjects`, `getProject(slug: string): Project | undefined`, `nextFeatured(slug: string): Project` (wraps around), `assetUrl(path: string): string` (prefixes `import.meta.env.BASE_URL`; guard `import.meta.env?.BASE_URL ?? "/"` so Node tests can import it).
  - `skillGroups: { title: Bi; items: string[] }[]`; `education: { title: Bi; place: Bi; period: Bi; note: Bi }[]`; `training: { title: Bi; org: string; period: Bi; points: Bi[]; repo: string }`; `courses: { title: string; provider: "Coursera" }[]`; `languages: { name: Bi; level: Bi }[]`.
- Content (from spec + repo READMEs):
  - Featured, in order: `ai-business-manager` (in-development, no links, no image), `ai-cfo-system` (live + github, image), `ai-customer-agent` (live `https://ai-customer-agent-beige.vercel.app/`, customer `.../w/mntechnique`, github, image), `education-management-system` (live `.../landing`, github, image). Each featured project has `problem` and 4–6 `features`.
  - More: `find-my-ai` (live + github `FindMyAI`, image), `borrowbox`, `whatsapp-ai-agent`, `agentic-rag-assistant`, `safemed`, `n8n-attendance-tracker`, `obsidian-email` (github links as in current `portfolio.ts`).
  - Skills groups: AI (Multi-Agent Systems, RAG, pgvector, LLM APIs, Prompt Engineering, Google Gemini, n8n); Mobile & Frontend (React Native, Expo, Next.js, React, TypeScript, Tailwind CSS); Backend (FastAPI, Python, Node.js, Express, Laravel, JWT Auth); Data & DevOps (PostgreSQL, Supabase, Prisma, Redis, Docker, Git); Office (Excel, PowerPoint, Word).
  - Education: B.Sc. Software Engineering, Nişantaşı University, Istanbul, 2023 – 2027 (expected); English Language Program (intensive English), Altınbaş University, 2022 – 2023; Turkish Language Program, Istanbul Sabahattin Zaim University, 2021 – 2022.
  - Training: Full Stack Development Program, Core Istanbul, Oct 2026 – Present; points: REST APIs with Express 5, TypeScript and Zod; Prisma with PostgreSQL; JWT authentication with USER/ADMIN roles; repo `https://github.com/mnloop2020-byte/backend_CoreIstabul`.
  - Courses (Coursera): AI Automation & AI Agents; n8n Workflow Automation; React & Next.js Front-End Development; Prompt Engineering & LLM Applications.
  - Languages: Arabic — Native; English — Professional; Turkish — Intermediate.

- [ ] **Step 1: Write the failing tests** in `tests/data.test.ts`:
  - `featuredProjects.map(p => p.slug)` deep-equals the four featured slugs in order; `moreProjects.length === 7`.
  - Slugs are unique; no project slug or link contains `backend_CoreIstabul`.
  - `getProject("ai-cfo-system")?.title === "AI CFO System"`; `getProject("nope") === undefined`.
  - `nextFeatured("education-management-system").slug === "ai-business-manager"`.
  - Every featured project has `problem` and `features.length` between 4 and 6.
  - Completeness: a recursive walker over all exported data finds every object with keys exactly `en` and `ar`; each has non-empty trimmed strings in both.
  - Every `image` path has no leading `/` and the file exists under `public/` (`fs.existsSync`).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Copy the screenshots into `public/projects/`. If the scratchpad copies are gone, recapture with
  `"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --window-size=1440,900 --virtual-time-budget=12000 --screenshot=<out.png> <url>` using: CFO `https://ai-cfo-system.vercel.app/`, Customer `https://ai-customer-agent-beige.vercel.app/w/mntechnique`, Education `https://edu-management-system-virid.vercel.app/landing`, Find My AI `https://find-my-ai-gold.vercel.app/`.
- [ ] **Step 4:** Write the data modules.
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** Commit `feat(data): bilingual content and project screenshots`.

---

### Task 4: Theme, language context, app shell

**Files:**
- Modify: `index.html` (title "Eng. Mohammed Alhafidi — AI Software Engineer", meta description, Google Fonts link for IBM Plex Sans Arabic 400/500/600/700, favicon line removed — `/favicon.svg` does not exist), `src/index.css`, `src/App.tsx`
- Create: `src/i18n/LangContext.tsx`, `src/components/ui/Background.tsx`, `src/components/ui/GlassCard.tsx`, `src/pages/HomePage.tsx` (temporary: renders section placeholders), `src/pages/ProjectPage.tsx` (temporary)
- Delete: all old components in `src/components/` (About, BackToTop, Contact, Education, Experience, Footer, Hero, Navbar, Projects, ScrollReveal, Skills) and `src/data/portfolio.ts`

**Interfaces:**
- Consumes: Tasks 1–3.
- Produces: `LangProvider` (initial lang `detectLang(navigator.languages)`, effect sets `document.documentElement.lang` and `.dir`), `useLang(): { lang: Lang; setLang(l: Lang): void; t(text: Bi): string }`; `GlassCard({ as?, className?, children, ...rest })` — `.glass` surface with pointer-tracking spotlight via CSS vars `--x/--y`; `Background()` — fixed ambient lights + faint grid (from mockup D).
- `index.css`: Tailwind `@theme` tokens (`--color-bg`, `--color-text: #E8ECF4`, `--color-muted: #A3ADBF`, `--color-dim: #6B7487`, `--color-green`, `--color-blue`, `--color-violet`, `--font-sans: "IBM Plex Sans Arabic", system-ui, sans-serif`), `.glass` / `.glass::before` rules and ambient keyframes ported from `mockups/d-glass.html`, reduced-motion overrides, `html { scroll-behavior: smooth; scroll-padding-top: 88px }`.
- `App.tsx`: `LangProvider` + `Background` + `useRoute()`; home route → `HomePage`, project route → `ProjectPage`. Effect on route change: project → `window.scrollTo(0, 0)`; home with section → `document.getElementById(section)?.scrollIntoView()` after render.

- [ ] **Step 1:** Implement the files above.
- [ ] **Step 2:** `npm run build` → exits 0 (tsc + vite). `npm test` → PASS.
- [ ] **Step 3:** `npx vite preview --port 4173` (background) and screenshot `http://localhost:4173/cv-website/` with Chrome headless (`--lang=en-US`, then `--lang=ar`) → dark background with green/blue glow; `<html dir="rtl">` in the Arabic run (check with `--dump-dom | grep 'dir="rtl"'`).
- [ ] **Step 4:** Commit `feat: dark glass theme, language context and app shell`.

---

### Task 5: Navbar + Profile

**Files:**
- Create: `src/components/Navbar.tsx`, `src/components/sections/Profile.tsx`
- Modify: `src/pages/HomePage.tsx`

**Interfaces:**
- Consumes: `useLang`, `ui`, `profile`, `projects` (fact counts), `GlassCard`.
- Navbar: sticky glass bar; wordmark (`Eng.`/`م.` in green `#34D399`, rest in text colour); menu links `#profile #projects #skills #education #languages #contact`; scroll-spy highlights the visible section on home (IntersectionObserver, `rootMargin: "-40% 0px -55% 0px"`); language toggle `EN | العربية` (`aria-pressed`); mobile: menu hidden below 960px, toggle stays.
- Profile (`id="profile"`): greeting, `h1` name, title, bio, chips (Available for work — green; location; Remote · Gulf · Türkiye), buttons: primary solid white "View projects" → `#projects`; ghost "Download CV" → the CV artifact URL already used in the old Hero (`https://claude.ai/public/artifacts/09e68c78-29da-4227-8108-5e266322d243`); right column glass card with photo (`assetUrl(profile.photo)`) and facts: project count (`projects.length`), live count (`status === "live"`), language count. One entrance animation on this section only.

- [ ] **Step 1:** Implement.
- [ ] **Step 2:** `npm run build` → 0. Screenshot EN + AR at 1440×900 and 390×844 → name, title, two solid buttons, photo card; no gradient on logo/buttons.
- [ ] **Step 3:** Commit `feat: navbar with section highlight and profile section`.

---

### Task 6: Projects section

**Files:**
- Create: `src/components/sections/Projects.tsx`, `src/components/projects/FeaturedCard.tsx`, `src/components/projects/ProjectCard.tsx`, `src/components/projects/ProjectVisual.tsx`, `src/components/projects/BusinessPhone.tsx`
- Modify: `src/pages/HomePage.tsx`

**Interfaces:**
- Consumes: `featuredProjects`, `moreProjects`, `projectHref`, `assetUrl`, `ui`.
- Produces: `ProjectVisual({ project, size: "card" | "hero" })` — `<img>` of `assetUrl(project.image)` (lazy, `alt` = title, `object-top`) inside a small browser frame, or `<BusinessPhone />` when `image` is absent. `BusinessPhone` ports the Arabic phone UI from `mockups/d-glass.html` (daily sales, invoices, inventory alert, tab bar).
- Featured: 2×2 grid of glass cards (1 column on mobile); whole card links to `projectHref(slug)`; shows visual, status badge, title, `type`, `summary`, 4 stack tags.
- More: compact 3-column grid, collapsed by default behind a "More projects (7)" button (`aria-expanded`, `aria-controls`); each card shows title, `type`, summary and its links (live / GitHub) as small text links.

- [ ] **Step 1:** Implement.
- [ ] **Step 2:** `npm run build` → 0. Screenshot home → 4 featured cards with images/phone; "More projects" collapsed; screenshot with `#projects` after clicking (or render with expanded state via a temporary query) → 7 cards.
- [ ] **Step 3:** Commit `feat: featured projects and expandable more-projects list`.

---

### Task 7: Remaining sections + project page

**Files:**
- Create: `src/components/sections/Skills.tsx`, `Education.tsx`, `Languages.tsx`, `Contact.tsx`, `src/components/Footer.tsx`
- Modify: `src/pages/HomePage.tsx` (final order), `src/pages/ProjectPage.tsx`

**Interfaces:**
- Consumes: `skillGroups`, `education`, `training`, `courses`, `languages`, `profile`, `getProject`, `nextFeatured`, `ProjectVisual`.
- Skills (`id="skills"`): glass cards per group, items as chips.
- Education (`id="education"`): two columns — Education list (title, place, period, note) with the Core Istanbul training entry first (badge "In progress", points, link "Assignments on GitHub"), and Certifications list (course title + "Coursera").
- Languages (`id="languages"`): three glass tiles (name, level).
- Contact (`id="contact"`): heading, one line, links: Email (`mailto:`), WhatsApp (`profile.whatsapp`), LinkedIn, GitHub.
- ProjectPage(`slug`): unknown slug → not-found view (`ui.projectNotFound`, link `#/`). Known: back link to `#projects`, title, type + status badge, large `ProjectVisual size="hero"`, Problem, Features list, Stack, links (Live demo / Customer page / GitHub, or "Demo on request"), "Next project" → `projectHref(nextFeatured(slug).slug)`. Navbar section links return home (handled by router + App effect).

- [ ] **Step 1:** Implement.
- [ ] **Step 2:** `npm run build` → 0; `npm test` → PASS.
- [ ] **Step 3:** Screenshots: home full page EN + AR (desktop and mobile); `#/projects/ai-cfo-system`; `#/projects/ai-business-manager`; `#/projects/does-not-exist` → not-found view.
- [ ] **Step 4:** Manual check in a real browser (`npm run dev`): on a project page click "Skills" in the menu → home, scrolled to Skills; browser Back returns to the project page.
- [ ] **Step 5:** Commit `feat: skills, education, languages, contact and project detail pages`.

---

### Task 8: Final verification

- [ ] **Step 1:** `npm test` → all pass; `npm run build` → 0; `npx tsc -b` → no errors.
- [ ] **Step 2:** `npx vite preview` → under `/cv-website/`, photo and all four screenshots load (no 404 in `--dump-dom`/network; check `<img>` `src` values start with `/cv-website/`).
- [ ] **Step 3:** Reduced motion: Chrome DevTools "Emulate prefers-reduced-motion" → no drifting lights, no entrance animation.
- [ ] **Step 4:** Report to the owner with screenshots; deployment (`npm run deploy`) and removing `mockups/` happen only after the owner approves.
