import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { profile } from "../../data/profile.ts";
import Icon from "../ui/Icon.tsx";
import { spotlight } from "../ui/spotlight.ts";

export default function Content() {
  const { t } = useLang();
  const ig = profile.instagram;
  return (
    <section id="content" className="section">
      <div className="sh">
        <h2>{t(ui.contentTitle)}</h2>
        <p>{t(ui.contentSub)}</p>
      </div>
      <div className="content glass" onPointerMove={spotlight}>
        <span className="ig"><Icon name="instagram" /></span>
        <div>
          <b><bdi>{ig.handle}</bdi></b>
          <p>{t(ig.about)}</p>
        </div>
        <a className="btn primary" href={ig.url} target="_blank" rel="noopener noreferrer">{t(ui.follow)}</a>
      </div>
    </section>
  );
}
