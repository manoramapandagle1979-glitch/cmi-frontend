"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type VideoSectionProps = {
  /** YouTube video id. Takes precedence over `mp4Src` when both are set. */
  youtubeId?: string;
  /** Self-hosted file, e.g. "/videos/cmi-overview.mp4". */
  mp4Src?: string;
  /** Poster frame shown before playback. */
  poster?: string;
};

const highlights = [
  "How CMI scopes a market question before any data is collected",
  "The four-step method behind every syndicated and custom study",
  "What you receive at delivery, and the analyst access that follows",
];

/**
 * Scroll two of the brief: "A video describing CMI's services and offering".
 * No asset has been supplied yet, so this renders a click-to-load placeholder.
 * Drop in `youtubeId` or `mp4Src` and it becomes a real player — nothing
 * third-party loads until the visitor presses play.
 */
export function VideoSection({ youtubeId, mp4Src, poster }: VideoSectionProps) {
  const [playing, setPlaying] = useState(false);
  const hasVideo = Boolean(youtubeId || mp4Src);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-cyan">Who we are</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span className="grad-text">Gateway to Smarter Decisions</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Two minutes on what Custom Market Insights does, who we do it for, and how a research engagement
            actually runs &mdash; from the first scoping call through to the analyst debrief after delivery.
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-cyan to-purple" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-panel bg-navy-deep shadow-xl">
          {playing && youtubeId && (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title="Custom Market Insights — services overview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
          {playing && !youtubeId && mp4Src && (
            <video className="h-full w-full" src={mp4Src} poster={poster} controls autoPlay playsInline>
              Your browser does not support embedded video.
            </video>
          )}

          {!playing && (
            <button
              type="button"
              onClick={() => hasVideo && setPlaying(true)}
              disabled={!hasVideo}
              aria-label={hasVideo ? "Play the Custom Market Insights overview video" : "Overview video coming soon"}
              className="grad-hero group flex h-full w-full flex-col items-center justify-center gap-4 disabled:cursor-default"
              style={poster ? { backgroundImage: `url(${poster})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
            >
              <span className="grad-cta flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-transform group-enabled:group-hover:scale-110">
                <Play size={26} fill="currentColor" aria-hidden="true" />
              </span>
              <span className="px-6 text-center text-sm font-semibold text-white">
                {hasVideo ? "Watch the CMI overview" : "Overview video coming soon"}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
