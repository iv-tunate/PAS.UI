import React from "react";

type StarSystemProps = {
  /** "stars" adds only quiet micro-stars; "orbits" adds delicate hairline solar-system arcs. */
  variant?: "stars" | "orbits";
  /** Position of the orbital arcs when variant="orbits". */
  position?: "right" | "left" | "center";
  /**
   * "auto": graphite celestial chart in light mode, white starfield in dark mode.
   * "inverted": white starfield in light mode (for bg-ink inverted bands), graphite chart in dark mode.
   * "always-dark": always white starfield (for always-dark sections like Footer or Events panel).
   */
  mode?: "auto" | "inverted" | "always-dark";
  className?: string;
};

const POS_CLASS: Record<NonNullable<StarSystemProps["position"]>, string> = {
  right: "-right-48 top-1/2 -translate-y-1/2",
  left: "-left-56 -top-36",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
};

/**
 * Quiet, pure-CSS/SVG celestial backdrop: night-sky observatory on dark surfaces
 * and stippled graphite celestial chart on warm paper light surfaces.
 * Zero JavaScript loops and zero external assets.
 */
export default function StarSystem({
  variant = "stars",
  position = "right",
  mode = "always-dark",
  className = "",
}: StarSystemProps) {
  const starLayerClass =
    mode === "always-dark"
      ? "starfield"
      : mode === "inverted"
        ? "starfield dark:hidden"
        : "starfield-light dark:hidden";

  const altStarLayerClass =
    mode === "always-dark"
      ? null
      : mode === "inverted"
        ? "starfield-light hidden dark:block"
        : "starfield hidden dark:block";

  const svgColorClass =
    mode === "always-dark"
      ? "text-paper"
      : mode === "inverted"
        ? "text-paper dark:text-ink"
        : "text-ink dark:text-paper";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className={`${starLayerClass} absolute inset-0`} />
      {altStarLayerClass && <div className={`${altStarLayerClass} absolute inset-0`} />}

      {variant === "orbits" && (
        <svg
          viewBox="0 0 600 600"
          className={`absolute h-[640px] w-[640px] opacity-90 md:h-[760px] md:w-[760px] ${POS_CLASS[position]} ${svgColorClass}`}
          fill="none"
        >
          {/* Central subtle star core */}
          <circle cx="300" cy="300" r="2.2" fill="currentColor" fillOpacity="0.35" />
          <circle cx="300" cy="300" r="10" fill="currentColor" fillOpacity="0.04" />

          {/* Static concentric hairline orbital rings */}
          <circle cx="300" cy="300" r="78" stroke="currentColor" strokeOpacity="0.09" strokeWidth="1" />
          <circle cx="300" cy="300" r="142" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="2 6" />
          <circle cx="300" cy="300" r="212" stroke="currentColor" strokeOpacity="0.065" strokeWidth="1" />
          <circle cx="300" cy="300" r="278" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />

          {/* Inner slow-orbiting node */}
          <g className="orbit-spin-inner" style={{ transformOrigin: "300px 300px" }}>
            <circle cx="378" cy="300" r="2" fill="currentColor" fillOpacity="0.48" />
          </g>

          {/* Mid slow-orbiting node */}
          <g className="orbit-spin-mid" style={{ transformOrigin: "300px 300px" }}>
            <circle cx="300" cy="158" r="2.6" fill="currentColor" fillOpacity="0.36" />
            <circle cx="300" cy="158" r="6" fill="currentColor" fillOpacity="0.06" />
          </g>

          {/* Outer ultra-slow-orbiting node */}
          <g className="orbit-spin-outer" style={{ transformOrigin: "300px 300px" }}>
            <circle cx="88" cy="300" r="2.2" fill="currentColor" fillOpacity="0.30" />
          </g>
        </svg>
      )}
    </div>
  );
}
