import Reveal from "./ui/Reveal";
import Editable from "./ui/Editable";

const VALUES = [
  { l: "S", w: "Spirituality" },
  { l: "O", w: "Ownership" },
  { l: "H", w: "Honor" },
  { l: "C", w: "Commitment" },
  { l: "A", w: "Accountability" },
  { l: "R", w: "Relationship" },
  { l: "E", w: "Excellence" },
];

export default function Vision() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
      <Reveal>
        <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55 dark:text-paper/55">
          The Vision
        </p>
        <Editable
          k="vision.statement"
          as="h2"
          className="font-logo font-medium tracking-[-0.015em] text-3xl sm:text-4xl md:text-6xl leading-[1.12] max-w-4xl text-ink dark:text-paper"
        />
      </Reveal>

      <Reveal delay={80}>
        <Editable
          k="vision.mission"
          as="p"
          className="mt-7 block max-w-prose text-lg leading-relaxed text-ink/70 dark:text-paper/70"
        />
      </Reveal>

      <div className="mt-16 border-t border-ink/10 dark:border-paper/10 pt-10">
        <p className="mb-8 text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55 dark:text-paper/55">
          Seven Core Values
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-10">
          {VALUES.map((v, i) => (
            <div key={v.l} className="border-t border-ink/15 dark:border-paper/15 pt-4">
              <span className="block font-display text-[11px] tabular-nums text-ink/40 dark:text-paper/40">
                0{i + 1}
              </span>
              <span className="mt-3 block font-logo font-medium text-5xl leading-none text-ink dark:text-paper">
                {v.l}
              </span>
              <span className="mt-3 block text-sm text-ink/70 dark:text-paper/70">{v.w}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
