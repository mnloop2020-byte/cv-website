import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { courses, education, training } from "../../data/education.ts";

export default function Education() {
  const { t } = useLang();
  return (
    <section id="education" className="section">
      <div className="sh">
        <h2>{t(ui.educationTitle)}</h2>
        <p>{t(ui.educationSub)}</p>
      </div>
      <div className="edu">
        <div>
          <p className="sub">{t(ui.trainingEducation)}</p>
          <div className="tl">
            <div className="te first">
              <time>{training.period}</time>
              <b>{t(training.title)}</b>
              <span className="pl">{training.org}</span>
              <ul>{training.points.map((p) => <li key={p.en}>{t(p)}</li>)}</ul>
              <a className="lnk" href={training.repo} target="_blank" rel="noopener noreferrer">{t(ui.assignments)}</a>
            </div>
            {education.map((e) => (
              <div key={e.title.en} className="te">
                <time>{e.period}</time>
                <b>{t(e.title)}</b>
                <span className="pl">{t(e.place)}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="sub">{t(ui.certifications)}</p>
          <div className="certs">
            {courses.map((c) => (
              <div key={c.title} className="cert">{c.title}<span>{c.provider}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
