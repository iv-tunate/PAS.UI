import type { ReactNode } from "react";

/**
 * Unified eyebrow + heading pair used across every landing page section
 * so label style, tracking, spacing, and heading hierarchy stay consistent.
 */
export default function SectionIntro({
  eyebrow,
  heading,
  className = "",
}: {
  eyebrow: string;
  heading: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ink/55 dark:text-paper/55">
        {eyebrow}
      </p>
      <h2 className="font-logo text-3xl font-medium tracking-[-0.015em] text-ink dark:text-paper md:text-5xl md:leading-[1.1] max-w-2xl">
        {heading}
      </h2>
    </div>
  );
}
