"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { parseYouTubeId, ytEmbed, ytThumb } from "@/lib/youtube";
import { useContent } from "@/contexts/ContentContext";
import Reveal from "./ui/Reveal";
import Editable from "./ui/Editable";
import StarSystem from "./ui/StarSystem";

/**
 * The welcome video from Site settings.
 * Accepts a YouTube link (e.g. youtu.be or youtube.com/watch?v=...),
 * an uploaded video file, or an MP4 link.
 * Uses a clean click-to-play poster for YouTube so the page loads fast
 * and stays visually cohesive until the visitor presses play.
 */
export default function Watch() {
  const [url, setUrl] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const { get, isAdmin } = useContent();

  useEffect(() => {
    api
      .get<{ hero_video_url?: string }>("/settings")
      .then((s) => setUrl(s.hero_video_url || ""))
      .catch(() => setUrl(""));
  }, []);

  // While loading
  if (url === null) return null;

  const hasVideo = Boolean(url.trim() && url !== "none");

  // If empty and not admin, hide completely
  if (!hasVideo && !isAdmin) return null;

  // Admin banner when empty
  if (!hasVideo && isAdmin) {
    return (
      <section className="relative isolate overflow-hidden bg-paper dark:bg-ink">
        <StarSystem variant="stars" mode="auto" className="-z-10" />
        <div className="mx-auto max-w-5xl px-6 py-10">
          <div className="rounded-lg border border-dashed border-ink/20 dark:border-paper/20 p-6 sm:p-8 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink/50 dark:text-paper/50">
              Admin Preview
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold text-ink dark:text-paper">
              Welcome Video section is hidden
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-ink/60 dark:text-paper/60 max-w-md mx-auto">
              This section is hidden from regular visitors because no video is active yet.
            </p>
            <Link
              href="/admin/settings"
              className="btn-cosmic mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg px-5 py-2 text-xs font-medium"
            >
              Add video in Settings →
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const ytId = parseYouTubeId(url);
  const hasHeading = Boolean(get("watch.heading").trim()) || isAdmin;
  const hasBody = Boolean(get("watch.body").trim()) || isAdmin;

  return (
    <section className="relative isolate overflow-hidden bg-paper dark:bg-ink">
      <StarSystem variant="stars" mode="auto" className="-z-10" />
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <Reveal>
          <div className="mb-5 flex flex-col gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55 dark:text-paper/55">
              Welcome Video
            </p>
            {/* {hasHeading && (
              <Editable
                k="watch.heading"
                as="h2"
                className="block font-logo text-3xl font-medium tracking-[-0.015em] leading-[1.12] md:text-4xl"
              />
            )}
            {hasBody && (
              <Editable
                k="watch.body"
                as="p"
                className="block max-w-prose text-base text-ink/70 dark:text-paper/70 md:text-lg"
              />
            )} */}
          </div>
        </Reveal>

        <div className="relative overflow-hidden rounded-lg border border-ink/10 bg-ink shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] dark:border-paper/10 aspect-[4/5] md:aspect-video w-full">
          {ytId ? (
            playing ? (
              <iframe
                src={ytEmbed(ytId)}
                title="Welcome Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play welcome video"
                className="group relative block h-full w-full cursor-pointer overflow-hidden text-left"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`}
                  alt="Welcome video preview"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fb !== "1") {
                      img.dataset.fb = "1";
                      img.src = ytThumb(ytId);
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/15 to-ink/20 transition-opacity duration-300 group-hover:opacity-90"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-paper/45 bg-ink/45 text-paper backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-paper/80 group-hover:bg-ink/65 md:h-20 md:w-20">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="translate-x-[1.5px]"
                      aria-hidden
                    >
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" />
                    </svg>
                  </span>
                </span>
              </button>
            )
          ) : (
            <video src={url} controls playsInline preload="metadata" className="h-full w-full object-cover" />
          )}
        </div>
      </div>
    </section>
  );
}
