# CV Website Redesign — Design

Date: 2026-11-29 · Status: approved by owner ("start implementing"); palette 3 chosen provisionally

## Intent

Turn the portfolio site into a formal, professional CV that impresses anyone who opens it
(friends, clients, recruiters), aimed at the Gulf and Turkish markets. It must feel polished
and well organised, and must not look AI-generated.

## Goals

- A clear, ordered page: Profile → Projects → Skills → Education & Certifications → Languages → Contact.
- Four main projects, each with its own detail page explaining what it is and what it offers.
- The rest of the projects behind a "More projects" control so the home page stays short.
- Bilingual: English and Arabic with full RTL.

## Non-goals

- No Experience section.
- No new dependencies (no router library, no UI kit).
- Library REST API (`backend_CoreIstabul`) is not shown as a project.

## Anti-goals (failure even if it works)

- Multi-colour gradients, blended/overlapping colour glows, effects everywhere — anything that reads as AI-made.
- A very long page with huge project sections; a box around everything.
- Any false claim (e.g. presenting an unfinished degree or programme as finished).

## Visual reference

`mockups/colors.html?p=3` (structure of `mockups/final-v2.html` + palette 3). Build to that, with the amendments below.

- Layout: hero with a large portrait (4:5, rounded, "Available for work" caption) beside name, title, short
  accent rule, two-line bio, two buttons and a meta line (location · Core Istanbul · university).
  On narrow screens the portrait is centred.
- Section headings: large title, one-line subtitle, short accent rule.
- Glass cards only for: navbar, featured project cards, project-page side panel, contact panel.
- More projects: a list of rows (not cards). Skills: rows (area · items separated by dots).
  Education: vertical timeline + certifications list. Languages: one row split in three.
- Footer: name, "Last updated November 2026", links.

## Colours (palette 3 — "Gold + Green")

- Background `#05130E`; text `#E8ECF4`; muted `#A3ADBF`; dim `#6B7487`.
- A (identity + actions) gold `#C9A55C`, text tone `#D9BC7E`, text on A `#1A1406`: "Eng." in the logo,
  primary button, section/hero accent rules, active menu underline, faint light top-left.
- B (data + details) green `#22A06B`, text tone `#5CCB97`, soft `rgba(34,160,107,.18)`: charts, phone screen,
  "Details" links, icons, timeline dates and current dot, certification provider, faint light lower right.
- C (availability dot) `#5CCB97`.
- The two background lights never overlap and do not move.

## Wording rules (owner decisions)

- Arabic name: "محمد نجيب الحفيظي"; logo "م. محمد الحفيظي". English unchanged: "Mohammed Najeeb Alhafidi", "Eng. Mohammed Alhafidi".
- Title: "AI Software Engineer" / "مهندس برمجيات ذكاء اصطناعي".
- No project status labels at all (no "Live"/"منشور", no "In development"/"قيد التطوير").
- No "expected", no "Present", no "trainee". Core Istanbul is "AI Full Stack" (meta line: "AI Full Stack · Core Istanbul";
  timeline: "AI Full Stack Development", Core Istanbul, 2026). Degree period "2023 – 2027".
  Nothing is described as completed when it is not.

## Projects

Main (cards on home + detail page each):

| Project | Image now | Links |
|---|---|---|
| AI Business Manager | Drawn phone UI (real screenshots later from owner) | none (private) — "Demo on request" |
| AI CFO System | Drawn dashboard (real dashboard screenshots later) | Live, GitHub |
| AI Customer Agent | Screenshot of customer page `/w/mntechnique` | Live, Customer page, GitHub |
| Education Management System | Screenshot of landing page | Live, GitHub |

More projects (rows, revealed by "More projects"): Find My AI, BorrowBox, WhatsApp AI Agent,
Agentic RAG Assistant, SafeMed, n8n Attendance Tracker, Send Emails from Obsidian. Each shows its links.

Detail page: title and type, large visual, overview, the problem, 4–6 features, side panel (website, stack, links),
"next project". Text from each repo's README (as in the mockup).

## Content

- Languages: Arabic — Native; English — Professional; Turkish — Intermediate.
- Training & education: AI Full Stack Development — Core Istanbul — 2026 (REST APIs with Express 5, TypeScript and Zod;
  Prisma with PostgreSQL; JWT authentication with USER/ADMIN roles; link to assignments repo).
  B.Sc. Software Engineering — Nişantaşı University, Istanbul — 2023 – 2027.
  English Language Program — Altınbaş University (intensive English) — 2022 – 2023.
  Turkish Language Program — Istanbul Sabahattin Zaim University — 2021 – 2022.
- Certifications (Coursera): AI Automation & AI Agents; n8n Workflow Automation;
  React & Next.js Front-End Development; Prompt Engineering & LLM Applications.
- Skills: AI (Multi-Agent Systems, RAG, pgvector, LLM APIs, Prompt Engineering, Google Gemini, n8n);
  Mobile & Frontend (React Native, Expo, Next.js, React, TypeScript, Tailwind CSS);
  Backend (FastAPI, Python, Node.js, Express, Laravel, JWT Auth); Data & DevOps (PostgreSQL, Supabase, Prisma, Redis, Docker, Git);
  Office (Excel, PowerPoint, Word).
- Contact: mnloop2020@gmail.com; WhatsApp +90 534 609 2441; LinkedIn https://www.linkedin.com/in/mohammed-alhafidi-2b0277389; GitHub mnloop2020-byte.

## Language

- Default language from the visitor's browser (Arabic browser → Arabic, otherwise English); toggle always visible.

## Technical decisions

- Existing React 19 + Vite + Tailwind v4 project; font IBM Plex Sans Arabic.
- Detail pages via hash routes (`#/projects/<slug>`), no new packages.
- Screenshots in `public/projects/`, referenced with `import.meta.env.BASE_URL`.
- All text (both languages) lives in `src/data/`; components stay presentational.

## Left to the builder

- Exact spacing and breakpoints within the mockup.
