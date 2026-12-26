"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { eventDateLabel } from "@/lib/format";
import { optimizedImage } from "@/lib/cloudinary";
import { useContent } from "@/contexts/ContentContext";
import { DEMO_EVENTS, SHOW_DEMO_CONTENT } from "@/lib/demo-content";
import Editable from "./ui/Editable";
import AdminHint from "./ui/AdminHint";
import StarSystem from "./ui/StarSystem";

export type SiteEvent = {
  id: string;
  name: string;
  description: string;
  month: number;
  day_start: number;
  day_end: number;
  flyer_url: string;
  position: number;
};

const ROTATE_MS = 7000;

/**
 * Events carousel with neutral editorial framing and explicit controls
 * so every flyer looks cohesive regardless of its color palette.
 */
export default function Events() {
  const { isAdmin } = useContent();
  const [events, setEvents] = useState<SiteEvent[] | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    api.get<SiteEvent[]>("/events").then((e) => setEvents(e || [])).catch(() => setEvents([]));
  }, []);

  const loaded = events !== null;
  const activeEvents =
    events && events.length > 0 ? events : loaded && SHOW_DEMO_CONTENT ? DEMO_EVENTS : [];
  const count = activeEvents.length;
  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  // Smooth scroll into view when hash is #events
  useEffect(() => {
    const handleHash = () => {
      if (typeof window !== "undefined" && window.location.hash === "#events") {
        const el = document.getElementById("events");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    if (count < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), ROTATE_MS);
    return () => clearTimeout(t);
  }, [index, count]);

  // Warm the next flyer so the change never waits on the network.
  useEffect(() => {
    if (count < 2) return;
    const next = activeEvents[(index + 1) % count]?.flyer_url;
    if (next) new window.Image().src = optimizedImage(next, 1600);
  }, [activeEvents, index, count]);

  if (!loaded) {
    return (
      <section
        id="events"
        aria-label="Events"
        className="relative isolate min-h-[34rem] scroll-mt-16 overflow-hidden bg-ink text-paper md:min-h-[40rem]"
      />
    );
  }

  if (count === 0) {
    if (!isAdmin) {
      return (
        <section id="events" className="scroll-mt-16 py-12 text-center">
          <p className="text-sm text-ink/60 dark:text-paper/60">Upcoming events will be announced soon.</p>
        </section>
      );
    }
    return (
      <section id="events" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
        <AdminHint title="No events yet" href="/admin/events" action="Add an event">
          Events appear here as a full-width banner with the flyer behind them.
        </AdminHint>
      </section>
    );
  }

  const ev = activeEvents[index] || activeEvents[0];
  const when = eventDateLabel(ev.month, ev.day_start, ev.day_end);
  const textOnRight = index % 2 === 1;

  return (
    <section
      id="events"
      aria-roledescription="carousel"
      aria-label="Events"
      className="relative isolate min-h-[34rem] scroll-mt-16 overflow-hidden bg-ink text-paper md:min-h-[40rem]"
    >
      {/* Clean flyer layers */}
      {activeEvents.map((e, i) => (
        <div
          key={e.id}
          aria-hidden
          className={`absolute inset-0 -z-20 bg-ink-raised transition-[inset,opacity] duration-1000 ease-in-out lg:inset-y-0 ${
            i % 2 === 1 ? "lg:left-0 lg:right-1/2" : "lg:left-1/2 lg:right-0"
          }`}
          style={{ opacity: i === index ? 1 : 0 }}
        >
          {e.flyer_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={optimizedImage(e.flyer_url, 1600)}
              alt=""
              loading={i === 0 ? "eager" : "lazy"}
              className="slide-img h-full w-full object-cover"
            />
          )}
        </div>
      ))}

      {/* Clean neutral scrim behind copy on both mobile and desktop */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/35 lg:hidden"
      />
      <div
        aria-hidden
        className={`absolute inset-y-0 -z-10 hidden w-1/2 overflow-hidden bg-ink transition-all duration-1000 ease-in-out lg:block ${
          textOnRight ? "left-1/2" : "left-0"
        }`}
      >
        <StarSystem variant="stars" mode="always-dark" />
      </div>

      <div className="mx-auto flex min-h-[34rem] max-w-6xl flex-col px-6 py-14 md:min-h-[40rem] md:py-20 lg:flex-row lg:items-stretch">
        <div
          className={`flex min-h-0 w-full flex-1 flex-col justify-between transition-all duration-1000 ease-in-out lg:w-1/2 lg:flex-none ${
            textOnRight ? "lg:translate-x-full lg:pl-14" : "lg:pr-14"
          }`}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-paper/55">
            <Editable k="events.heading" />
          </p>

          <div key={ev.id} className="hero-enter my-auto max-w-xl text-left">
            {when && (
              <p className="mb-5 inline-block rounded-full border border-paper/25 px-3.5 py-1 text-xs font-medium tracking-wide text-paper/85">
                {when}
              </p>
            )}
            <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl">
              {ev.name}
            </h2>
            {ev.description && (
              <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/75 md:text-lg">
                {ev.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-6 pt-6">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose an event">
              {activeEvents.map((e, i) => (
                <button
                  key={e.id}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={e.name}
                  onClick={() => go(i)}
                  className="py-2"
                >
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-500 ${
                      i === index ? "w-10 bg-paper" : "w-4 bg-paper/30"
                    }`}
                  />
                </button>
              ))}
            </div>

            {count > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous event"
                  className="grid h-9 w-9 place-items-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next event"
                  className="grid h-9 w-9 place-items-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
