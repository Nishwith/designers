import { useState } from "react";
import { Play } from "lucide-react";

// Callers supply an embed URL already normalized by getYouTubeEmbedUrl.
export default function YouTubePreview({ embedUrl, title }) {
  const [playingUrl, setPlayingUrl] = useState(null);
  const [failedPoster, setFailedPoster] = useState(null);
  const url = new URL(embedUrl);
  const id = url.pathname.split("/").pop();
  url.searchParams.set("autoplay", "1");

  if (playingUrl === embedUrl) {
    return (
      <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white">
        <iframe title={title} src={url.toString()} autoFocus
          className="block aspect-video min-h-[200px] w-full border-0 bg-black"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    );
  }

  return (
    <button type="button" aria-label={`Play ${title}`} onClick={() => setPlayingUrl(embedUrl)}
      className="group block w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white text-left hover:border-orange-400">
      <span className="relative block aspect-video w-full bg-gray-100">
        {failedPoster !== embedUrl && (
          <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy"
            className="block h-full w-full object-contain" onError={() => setFailedPoster(embedUrl)} />
        )}
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-12 place-items-center rounded-full bg-gray-900/90 text-white group-hover:bg-gray-900">
            <Play aria-hidden="true" size={20} className="fill-current" />
          </span>
        </span>
      </span>
    </button>
  );
}
