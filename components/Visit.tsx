"use client";

import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import Editable from "./ui/Editable";
import { useContent } from "@/contexts/ContentContext";

const directions = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Gateway Nation, " + address)}`;

function Times() {
  return (
    <div className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
      <div>
        <span className="block font-display text-2xl font-semibold tracking-tight">Sundays</span>
        <Editable k="visit.sunday" className="text-sm text-ink/65 dark:text-paper/65" />
      </div>
      <div>
        <span className="block font-display text-2xl font-semibold tracking-tight">Thursdays</span>
        <Editable k="visit.thursday" className="text-sm text-ink/65 dark:text-paper/65" />
      </div>
    </div>
  );
}

/** Join us: architectural hairline layout for both campuses. */
export default function Visit() {
  const { get } = useContent();
  return (
    <section id="visit" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24 md:py-32">
      <Reveal>
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55 dark:text-paper/55">
          Join Us
        </p>
        <Editable
          k="visit.heading"
          as="h2"
          className="mb-14 block max-w-2xl font-logo text-3xl font-medium tracking-[-0.015em] leading-[1.1] md:text-5xl text-ink dark:text-paper"
        />
      </Reveal>

      <div className="grid gap-12 border-t border-ink/15 dark:border-paper/15 pt-12 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col">
          <h3 className="mb-6 font-display text-xl font-semibold text-ink dark:text-paper">
            Lagos <span className="font-normal text-ink/50 dark:text-paper/50">(Headquarters)</span>
          </h3>
          <Times />
          <Editable
            k="visit.address"
            as="p"
            className="mt-6 block max-w-md text-sm leading-relaxed text-ink/70 dark:text-paper/70"
          />
          <div className="mt-8 pt-2">
            <Button href={directions(get("visit.address"))} external variant="outline">
              Get directions
              <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col border-t border-ink/10 pt-12 dark:border-paper/10 md:border-l md:border-t-0 md:pl-16 md:pt-0">
          <h3 className="mb-6 font-display text-xl font-semibold text-ink dark:text-paper">
            Abuja Campus
          </h3>
          <Times />
          <Editable
            k="visit.abuja.address"
            as="p"
            className="mt-6 block max-w-md text-sm leading-relaxed text-ink/70 dark:text-paper/70"
          />
          <div className="mt-8 pt-2">
            <Button href={directions(get("visit.abuja.address"))} external variant="outline">
              Get directions
              <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
