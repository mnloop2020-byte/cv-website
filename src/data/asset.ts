/**
 * URL for a file in public/, respecting the deploy base (/cv-website/ on GitHub Pages).
 * `version` is added as ?v=… so browsers fetch a replaced file instead of an old cached copy.
 */
export function assetUrl(path: string, version?: string): string {
  const base = import.meta.env?.BASE_URL ?? "/";
  const url = `${base}${path.replace(/^\//, "")}`;
  return version ? `${url}?v=${version}` : url;
}
