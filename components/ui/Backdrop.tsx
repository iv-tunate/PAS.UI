import type { ReactNode } from "react";
import StarSystem from "./StarSystem";

type Variant = "aurora-a" | "aurora-b" | "lattice";

/**
 * Clean alternating surfaces with daytime celestial stipple in light mode
 * and quiet night-sky starfield in dark mode.
 */
const SURFACES: Record<Variant, string> = {
  "aurora-a": "bg-paper dark:bg-ink border-t border-ink/8 dark:border-paper/8",
  "aurora-b": "bg-paper-dim/60 dark:bg-ink-raised border-t border-ink/8 dark:border-paper/8",
  lattice: "bg-paper dark:bg-ink border-t border-ink/8 dark:border-paper/8",
};

export default function Backdrop({
  variant,
  children,
  className = "",
}: {
  variant: Variant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative isolate overflow-hidden ${SURFACES[variant]} ${className}`}>
      <StarSystem variant="stars" mode="auto" className="-z-10" />
      {children}
    </div>
  );
}
