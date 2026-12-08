import type { CSSProperties } from "react";
import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { profile } from "../../data/profile.ts";
import { assetUrl } from "../../data/asset.ts";
import Icon from "../ui/Icon.tsx";

export default function Hero() {
  const { t } = useLang();
  return (
    <section id="profile" className="hero">
      <figure className="portrait in">
        <img src={assetUrl(profile.photo, profile.filesVersion)} alt={t(profile.name)} />
        {/* Simple hand-drawn touch: one star, drawn once, then slowly turns. */}
        <svg className="doodle-star" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 L23 16 L37 20 L23 24 L20 37 L17 24 L3 20 L17 16 Z" /></svg>
        <figcaption><i />{t(ui.available)}</figcaption>
      </figure>
      <div>
        <p className="hello in">{t(ui.hello)}</p>
        <h1 className="in d1">{t(profile.name)}</h1>
        {/* Hand-drawn underline, drawn once on load. */}
        <svg className="doodle-line in d1" viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true"><path d="M3 10 C 55 2, 120 15, 217 5" /></svg>
        <p className="role in d1">{t(profile.title)}</p>
        <div className="rule in d2" />
        <p className="bio in d2">{t(profile.bio)}</p>
        <div className="ctas in d3">
          <a className="btn primary" href="#projects">{t(ui.viewProjects)}</a>
          <a className="btn ghost" href={assetUrl(profile.cv, profile.filesVersion)} target="_blank" rel="noopener noreferrer">{t(ui.downloadCv)}</a>
        </div>
        <div className="meta in d3">
          {profile.meta.map((m, i) => (
            <span key={m.icon} style={{ "--i": i } as CSSProperties}><Icon name={m.icon} />{t(m.text)}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
