// Hash routing without a library: "#/projects/<slug>" is a project page, anything else is the home page
// ("#skills" scrolls to that section). Works on GitHub Pages because the server only ever sees index.html.

export type Route = { name: "home"; section: string | null } | { name: "project"; slug: string };

const PROJECT = /^#\/projects\/([\w-]+)$/;

export function parseHash(hash: string): Route {
  const project = PROJECT.exec(hash);
  if (project) return { name: "project", slug: project[1] };
  const section = hash.replace(/^#\/?/, "");
  if (!section || section.startsWith("projects")) return { name: "home", section: null };
  return { name: "home", section };
}

export function projectHref(slug: string): string {
  return `#/projects/${slug}`;
}
