import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { skillGroups } from "../../data/skills.ts";
import Icon from "../ui/Icon.tsx";

export default function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="section">
      <div className="sh">
        <h2>{t(ui.skillsTitle)}</h2>
        <p>{t(ui.skillsSub)}</p>
      </div>
      <div className="skills">
        {skillGroups.map((g) => (
          <div key={g.icon} className="skr">
            <h3><Icon name={g.icon} />{t(g.title)}</h3>
            <p>{g.items.map((item) => <span key={item}>{item}</span>)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
