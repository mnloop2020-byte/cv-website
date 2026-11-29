import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { profile } from "../../data/profile.ts";
import Icon from "../ui/Icon.tsx";
import { spotlight } from "../ui/spotlight.ts";

export default function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="section">
      <div className="contact glass" onPointerMove={spotlight}>
        <div>
          <h2>{t(ui.contactTitle)}</h2>
          <p>{t(ui.contactSub)}</p>
        </div>
        <div className="cl">
          <a className="btn primary" href={`mailto:${profile.email}`}><Icon name="mail" />{t(ui.email)}</a>
          <a className="btn ghost" href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="chat" />{t(ui.whatsapp)}</a>
          <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn ghost" href={profile.instagram.url} target="_blank" rel="noopener noreferrer"><Icon name="instagram" />{t(ui.instagram)}</a>
          <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  );
}
