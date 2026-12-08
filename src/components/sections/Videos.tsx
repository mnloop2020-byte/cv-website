import { useRef, useState } from "react";
import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { videos } from "../../data/videos.ts";
import { assetUrl } from "../../data/asset.ts";

/**
 * "Videos I edited": one large stage (the front of the section) plus a playlist.
 * Choosing a video from the list loads it on the stage and plays it.
 */
export default function Videos() {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const stage = useRef<HTMLVideoElement>(null);
  const v = videos[current];

  function choose(i: number) {
    if (i === current) {
      stage.current?.play().catch(() => {});
      return;
    }
    setCurrent(i);
    // Wait for React to swap the source, then start playing.
    requestAnimationFrame(() => stage.current?.play().catch(() => {}));
  }

  return (
    <section id="videos" className="section">
      <div className="sh">
        <h2>{t(ui.videosTitle)}</h2>
        <p>{t(ui.videosSub)}</p>
      </div>

      <div className="vids">
        <div className={`stage glass ${v.vertical ? "tall" : "wide"}`}>
          <video
            key={v.slug}
            ref={stage}
            className="stage-video"
            controls
            playsInline
            preload="none"
            poster={assetUrl(v.poster)}
            aria-label={`${v.title} — ${t(v.type)}`}
          >
            <source src={assetUrl(v.src)} type="video/mp4" />
          </video>
          <div className="stage-cap">
            <b>{v.title}</b>
            <span>{t(v.type)}</span>
          </div>
        </div>

        <ol className="playlist" aria-label={t(ui.videosTitle)}>
          {videos.map((item, i) => (
            <li key={item.slug}>
              <button type="button" className={`pl-item${i === current ? " on" : ""}`} aria-pressed={i === current} onClick={() => choose(i)}>
                <span className={`pl-thumb ${item.vertical ? "tall" : "wide"}`}>
                  <img src={assetUrl(item.poster)} alt="" loading="lazy" />
                  <i aria-hidden="true">▶</i>
                </span>
                <span className="pl-text">
                  <b>{item.title}</b>
                  <small>{t(item.type)}</small>
                  <em>{item.duration}</em>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
