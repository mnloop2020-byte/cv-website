/** URL for a file in public/, respecting the deploy base (/cv-website/ on GitHub Pages). */
export function assetUrl(path: string): string {
  const base = import.meta.env?.BASE_URL ?? "/";
  return `${base}${path.replace(/^\//, "")}`;
}
