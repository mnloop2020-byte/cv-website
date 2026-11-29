import { useLang } from "../i18n/LangContext.tsx";
import { ui } from "../i18n/ui.ts";
import { profile } from "../data/profile.ts";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="foot">
      <span>© 2026 <b className="foot-name">{t(profile.logoPrefix)} {t(profile.logo)}</b> · {t(ui.lastUpdated)}</span>
      <nav aria-label="Footer">
        <a href={`mailto:${profile.email}`}>{t(ui.email)}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </nav>
    </footer>
  );
}
