import type { Video } from "../data/projects.ts";
import { assetUrl } from "../data/asset.ts";

/** Plays only when the visitor presses play; nothing downloads before that except the poster. */
export default function VideoPlayer({ video, label }: { video: Video; label: string }) {
  return (
    <video className="video" controls preload="none" playsInline poster={assetUrl(video.poster)} aria-label={label}>
      <source src={assetUrl(video.src)} type="video/mp4" />
    </video>
  );
}
