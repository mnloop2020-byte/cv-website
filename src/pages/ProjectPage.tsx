import { useLang } from "../i18n/LangContext.tsx";
import { ui } from "../i18n/ui.ts";
import { getProject, nextFeatured } from "../data/projects.ts";
import { projectHref } from "../router/route.ts";
import ProjectVisual from "../components/ProjectVisual.tsx";
import VideoPlayer from "../components/VideoPlayer.tsx";
import { LINK_LABEL } from "../components/sections/Projects.tsx";
import { spotlight } from "../components/ui/spotlight.ts";

export default function ProjectPage({ slug }: { slug: string }) {
  const { lang, t } = useLang();
  const project = getProject(slug);

  // Only featured projects have a page; anything else is "not found".
  if (!project || !project.featured) {
    return (
      <main className="nf">
        <h1>{t(ui.notFound)}</h1>
        <a className="btn primary" href="#projects">{t(ui.backToProjects)}</a>
      </main>
    );
  }

  const next = nextFeatured(slug);
  const live = project.links.find((l) => l.kind === "live");
  const back = lang === "ar" ? "→" : "←";
  const forward = lang === "ar" ? "←" : "→";

  return (
    <main>
      <a className="back" href="#projects"><span aria-hidden="true">{back}</span>{t(ui.allProjects)}</a>
      <div className="pp-head">
        <h1>{project.title}</h1>
        <p className="pp-type">{t(project.type)}</p>
      </div>

      {live ? (
        /* The screenshot itself opens the live site, so visitors don't have to find the button. */
        <a className="hero-shot glass is-link" href={live.url} target="_blank" rel="noopener noreferrer" aria-label={`${t(ui.visitSite)}: ${project.title}`}>
          <ProjectVisual project={project} />
          <span className="visit" aria-hidden="true">{t(ui.visitSite)} ↗</span>
        </a>
      ) : (
        <div className="hero-shot glass"><ProjectVisual project={project} /></div>
      )}

      <div className="pp">
        <div>
          <div className="blk"><h2>{t(ui.overview)}</h2><p>{t(project.summary)}</p></div>
          {project.video && (
            <div className="blk">
              <h2>{t(ui.promoVideo)}</h2>
              <VideoPlayer video={project.video} label={`${project.title} — ${t(ui.promoVideo)}`} />
            </div>
          )}
          {project.problem && <div className="blk"><h2>{t(ui.problem)}</h2><p>{t(project.problem)}</p></div>}
          {project.features && (
            <div className="blk">
              <h2>{t(ui.offers)}</h2>
              <ul className="feats">{project.features.map((f) => <li key={f.en}>{t(f)}</li>)}</ul>
            </div>
          )}
        </div>

        <aside className="aside glass" onPointerMove={spotlight}>
          {project.domain && (
            <div><h4>{t(ui.website)}</h4><p className="dom">{project.domain}</p></div>
          )}
          <div>
            <h4>{t(ui.techStack)}</h4>
            <div className="tags">{project.stack.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
          <div>
            <h4>{t(ui.links)}</h4>
            <div className="links">
              {project.links.length > 0 ? (
                project.links.map((l, i) => (
                  <a key={l.url} className={`btn ${i === 0 ? "primary" : "ghost"}`} href={l.url} target="_blank" rel="noopener noreferrer">
                    {t(LINK_LABEL[l.kind])}
                  </a>
                ))
              ) : (
                <>
                  <p className="note">{t(ui.demoOnRequest)}</p>
                  <a className="btn primary" href="#contact">{t(ui.requestDemo)}</a>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>

      <a className="next" href={projectHref(next.slug)}>
        <div><small>{t(ui.nextProject)}</small><b>{next.title}</b></div>
        <span aria-hidden="true">{forward}</span>
      </a>
    </main>
  );
}
