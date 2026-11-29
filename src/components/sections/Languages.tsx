import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { languages } from "../../data/languages.ts";

export default function Languages() {
  const { t } = useLang();
  return (
    <section id="languages" className="section">
      <div className="sh">
        <h2>{t(ui.languagesTitle)}</h2>
        <p>{t(ui.languagesSub)}</p>
      </div>
      <div className="langs">
        {languages.map((l) => (
          <div key={l.name.en} className="lg">
            <b>{t(l.name)}</b>
            <span>{t(l.level)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
