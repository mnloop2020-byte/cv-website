import { useState } from "react";
import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { featuredProjects, moreProjects, type ProjectLink } from "../../data/projects.ts";
import { projectHref } from "../../router/route.ts";
import ProjectVisual from "../ProjectVisual.tsx";
import { spotlight } from "../ui/spotlight.ts";

export const LINK_LABEL: Record<ProjectLink["kind"], typeof ui.liveDemo> = {
  live: ui.liveDemo,
  customer: ui.customerPage,
  github: ui.github,
  instagram: ui.instagram,
};

export default function Projects() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <section id="projects" className="section">
      <div className="sh">
        <h2>{t(ui.projectsTitle)}</h2>
        <p>{t(ui.projectsSub)}</p>
      </div>

      <div className="featured">
        {featuredProjects.map((p) => (
          <a key={p.slug} className="feat glass" href={projectHref(p.slug)} onPointerMove={spotlight}>
            <div className="shot"><ProjectVisual project={p} /></div>
            <div className="fb">
              <h3>{p.title}</h3>
              <span className="ptype">{t(p.type)}</span>
              <p>{t(p.summary)}</p>
              <div className="ffoot">
                <span className="stack">{p.stack.slice(0, 3).join(" · ")}</span>
                <span className="go">{t(ui.details)}</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="more-wrap">
        <div className="toggle">
          <button type="button" className="btn ghost" aria-expanded={open} aria-controls="more-projects" onClick={() => setOpen(!open)}>
            {open ? t(ui.showLess) : `${t(ui.moreProjects)} (${moreProjects.length})`}
          </button>
        </div>
        <div className="rows" id="more-projects" hidden={!open}>
          {moreProjects.map((p) => (
            <div key={p.slug} className="row">
              <b>{p.title}<small>{t(p.type)}</small></b>
              <p>{t(p.summary)}</p>
              <div className="lk">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{t(LINK_LABEL[l.kind])}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
