import { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n/LangContext.tsx";
import { ui } from "../../i18n/ui.ts";
import { videos } from "../../data/videos.ts";
import { assetUrl } from "../../data/asset.ts";

/**
 * "Videos I edited": one large stage (the front of the section) plus a playlist.
 * - When the stage scrolls into view, the video plays on its own, muted (it loads only then).
 * - When it scrolls out of view it pauses; it resumes on return only if it was playing.
 * - Choosing a video from the list plays it with sound, since the visitor asked for it.
 */
export default function Videos() {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const stage = useRef<HTMLVideoElement>(null);
  const stageBox = useRef<HTMLDivElement>(null);
  /** Play when the stage comes into view (false once the visitor pauses and scrolls away). */
  const resume = useRef(true);
  /** True after the visitor picks a video: from then on it plays with sound. */
  const withSound = useRef(false);
  /** Whether the stage is on screen now (the observer also reports "not visible" once at load). */
  const onScreen = useRef(false);
  const v = videos[current];

  function start() {
    const video = stage.current;
    if (!video) return;
    video.muted = !withSound.current;
    // If the browser refuses sound without a tap, fall back to playing muted.
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  }

  useEffect(() => {
    const box = stageBox.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!box || reduced || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const video = stage.current;
        if (!video) return;
        if (entry.isIntersecting) {
          onScreen.current = true;
          if (resume.current) start();
        } else if (onScreen.current) {
          onScreen.current = false;
          resume.current = !video.paused;
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  function choose(i: number) {
    withSound.current = true;
    resume.current = true;
    if (i === current) return start();
    setCurrent(i);
    // Wait for React to swap the source, then start playing.
    requestAnimationFrame(start);
  }

  return (
    <section id="videos" className="section">
      <div className="sh">
        <h2>{t(ui.videosTitle)}</h2>
        <p>{t(ui.videosSub)}</p>
      </div>

      <div className="vids">
        <div ref={stageBox} className={`stage glass ${v.vertical ? "tall" : "wide"}`}>
          <video
            key={v.slug}
            ref={stage}
            className="stage-video"
            controls
            muted
            loop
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
