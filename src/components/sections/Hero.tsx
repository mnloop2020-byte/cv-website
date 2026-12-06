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
        <img src={assetUrl(profile.photo)} alt={t(profile.name)} />
        <figcaption><i />{t(ui.available)}</figcaption>
      </figure>
      <div>
        <p className="hello in">{t(ui.hello)}</p>
        <h1 className="in d1">{t(profile.name)}</h1>
        <p className="role in d1">{t(profile.title)}</p>
        <div className="rule in d2" />
        <p className="bio in d2">{t(profile.bio)}</p>
        <div className="ctas in d3">
          <a className="btn primary" href="#projects">{t(ui.viewProjects)}</a>
          <a className="btn ghost" href={assetUrl(profile.cv)} target="_blank" rel="noopener noreferrer">{t(ui.downloadCv)}</a>
        </div>
        <div className="meta in d3">
          {profile.meta.map((m) => (
            <span key={m.icon}><Icon name={m.icon} />{t(m.text)}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
