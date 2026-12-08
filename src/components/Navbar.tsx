import { useEffect, useState } from "react";
import { useLang } from "../i18n/LangContext.tsx";
import { ui } from "../i18n/ui.ts";
import { profile } from "../data/profile.ts";
import { spotlight } from "./ui/spotlight.ts";
import Icon from "./ui/Icon.tsx";
import { assetUrl } from "../data/asset.ts";

const LINKS = [
  { id: "profile", label: ui.navProfile },
  { id: "projects", label: ui.navProjects },
  { id: "skills", label: ui.navSkills },
  { id: "videos", label: ui.navVideos },
  { id: "education", label: ui.navEducation },
  { id: "languages", label: ui.navLanguages },
  { id: "content", label: ui.navContent },
  { id: "contact", label: ui.navContact },
];

/** Highlights the section that is in the middle of the screen (home page only). */
function useActiveSection(enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);
  return active;
}

export default function Navbar({ onHome }: { onHome: boolean }) {
  const { lang, setLang, t } = useLang();
  const active = useActiveSection(onHome);

  return (
    <header className="top">
      <nav className="nav glass" aria-label="Main" onPointerMove={spotlight}>
        <a className="logo" href="#profile">
          <em>{t(profile.logoPrefix)}</em> {t(profile.logo)}
        </a>
        <div className="menu">
          {LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : undefined} aria-current={active === id ? "true" : undefined}>
              {t(label)}
            </a>
          ))}
        </div>
        <div className="lang" role="group" aria-label={t(ui.langLabel)}>
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" aria-pressed={lang === "ar"} aria-label="العربية" onClick={() => setLang("ar")}><span className="long">العربية</span><span className="short">ع</span></button>
        </div>
        <a className="dl" href={assetUrl(profile.cv, profile.filesVersion)} target="_blank" rel="noopener noreferrer" title={t(ui.downloadCv)} aria-label={t(ui.downloadCv)}>
          <Icon name="download" />
        </a>
      </nav>
    </header>
  );
}
