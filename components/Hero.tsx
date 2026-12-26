"use client";

import { useEffect, useRef } from "react";
import Editable from "./ui/Editable";
import { useContent } from "@/contexts/ContentContext";
import { useHeroPhoto } from "@/lib/pastor-photos";

export default function Hero() {
  const photoLayer = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const heroPhoto = useHeroPhoto();
  const { isAdmin, openEditor, openPhotos } = useContent();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      if (photoLayer.current) {
        photoLayer.current.style.transform = `translate3d(0, ${p * 56}px, 0) scale(${1 + p * 0.04})`;
      }
      if (content.current) {
        content.current.style.transform = `translate3d(0, ${-p * 44}px, 0)`;
        content.current.style.opacity = String(Math.max(0, 1 - p * 1.45));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.25rem)] overflow-hidden bg-ink text-paper">
      <div ref={photoLayer} className="absolute inset-0 -z-20 will-change-transform">
        {heroPhoto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroPhoto.src}
            alt="Pastor Akintola Samuel"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallback !== "1") {
                img.dataset.fallback = "1";
                img.src = heroPhoto.fallback;
              }
            }}
            className="h-full w-full object-cover object-[center_26%]"
          />
        )}
      </div>

      {/* Clean, uncoloured directional scrim: lets the portrait stay crisp & natural while anchoring the name */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(11,12,14,0.92) 0%, rgba(11,12,14,0.48) 28%, rgba(11,12,14,0.08) 60%, rgba(11,12,14,0.28) 100%)",
        }}
      />

      <div
        ref={content}
        className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-end px-6 pb-16 pt-20 text-center md:pb-20 will-change-transform"
      >
        {isAdmin && (
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-paper/65">Edit:</span>
            {[
              ["hero.role", "Line above name"],
              ["hero.first", "First name"],
              ["hero.last", "Last name"],
              ["hero.tagline", "Sentence below"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => openEditor(key)}
                className="rounded-full bg-paper px-3 py-1.5 font-medium text-ink shadow-sm"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => openPhotos("hero")}
              className="rounded-full bg-paper px-3 py-1.5 font-medium text-ink shadow-sm"
            >
              Hero image
            </button>
          </div>
        )}

        <Editable
          k="hero.role"
          as="p"
          bare
          className="hero-enter mb-5 text-[11px] font-medium uppercase tracking-[0.26em] text-paper/75 md:text-xs"
          style={{ animationDelay: "80ms" }}
        />

        {/* Monumental editorial lockup — preserves the signature Akintola Samuel pairing */}
        <h1 className="flex flex-col items-center font-display font-extrabold leading-[0.88] tracking-[-0.035em] text-[clamp(3.6rem,14vw,11rem)] md:flex-row md:flex-wrap md:justify-center md:gap-x-[0.24em] md:leading-[0.94] md:text-[clamp(3.5rem,10.5vw,9.75rem)]">
          <span className="mask-line whitespace-nowrap">
            <span style={{ "--d": "160ms" } as React.CSSProperties}>
              <Editable k="hero.first" bare />
            </span>
          </span>
          <span className="mask-line whitespace-nowrap">
            <span
              className="bg-brand-gradient bg-clip-text text-transparent"
              style={{ "--d": "280ms" } as React.CSSProperties}
            >
              <Editable k="hero.last" bare />
            </span>
          </span>
        </h1>

        <Editable
          k="hero.tagline"
          as="p"
          bare
          className="hero-enter mx-auto mt-6 block max-w-lg text-base leading-relaxed text-paper/75 md:text-lg"
          style={{ animationDelay: "520ms" }}
        />

        {/* Minimal hairline scroll cue */}
        <div
          aria-hidden
          className="hero-enter mt-10 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-paper/45"
          style={{ animationDelay: "700ms" }}
        >
          <span className="h-8 w-px bg-paper/35" />
        </div>
      </div>
    </section>
  );
}
