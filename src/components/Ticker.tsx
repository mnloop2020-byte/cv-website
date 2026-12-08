import { skillGroups } from "../data/skills.ts";

/** Moving strip of the technical skills (first four groups), placed between the hero and the projects. */
export default function Ticker() {
  const items = skillGroups.slice(0, 4).flatMap((g) => g.items);
  // The list is rendered twice so the loop has no gap; the copy is hidden from screen readers.
  const row = (hidden: boolean) => (
    <div className="tk-row" aria-hidden={hidden || undefined}>
      {items.map((s) => (
        <span key={s}>{s}<b aria-hidden="true">✦</b></span>
      ))}
    </div>
  );
  return (
    <div className="ticker">
      <div className="tk-track">{row(false)}{row(true)}</div>
    </div>
  );
}
