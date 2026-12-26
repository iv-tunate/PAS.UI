"use client";

import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import Editable from "./ui/Editable";
import Slideshow from "./ui/Slideshow";
import EditPhotosButton from "./ui/EditPhotosButton";
import StarSystem from "./ui/StarSystem";
import { useChurchPhotos } from "@/lib/pastor-photos";
import { useSlideshow } from "@/lib/use-slideshow";

/**
 * "This is home": full-bleed inverted band with Gateway Nation photography
 * and delicate solar-orbit ambience when rendered dark.
 */
export default function GatewayNation() {
  const photos = useChurchPhotos();
  const count = photos.length;
  const { index, go } = useSlideshow(count, 4500);

  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper dark:bg-paper dark:text-ink">
      <StarSystem variant="orbits" position="right" mode="inverted" className="-z-10" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-[1.05fr_1fr] md:gap-20 md:py-32">
        <Reveal from="left">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] opacity-60">
            Gateway Nation
          </p>
          <Editable
            k="gateway.heading"
            as="h2"
            className="font-logo text-4xl font-medium leading-[1.08] tracking-[-0.015em] md:text-5xl lg:text-[3.5rem]"
          />
          <Editable
            k="gateway.body"
            as="p"
            className="mt-7 block max-w-prose text-lg leading-relaxed opacity-75"
          />
          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              href="https://gatewaynation.org"
              external
              variant="primary"
              className="btn-cosmic-elevated"
            >
              Visit Gateway Nation
              <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </Button>
          </div>
        </Reveal>

        <Reveal from="right" delay={80}>
          <div className="zoom-frame overflow-hidden rounded-lg border border-paper/10 dark:border-ink/10">
            <div className="relative aspect-[4/3] w-full bg-ink-raised dark:bg-paper-dim">
              <Slideshow photos={photos} index={index} alt="Life at Gateway Nation" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {count > 1 &&
              photos.map((_, i) => (
                <button key={i} onClick={() => go(i)} aria-label={`Show photo ${i + 1}`} className="py-2">
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-500 ${
                      i === index ? "w-10 bg-current" : "w-4 bg-current opacity-25"
                    }`}
                  />
                </button>
              ))}
            <EditPhotosButton set="church" className="ml-auto" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
