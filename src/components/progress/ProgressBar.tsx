import { motion } from "framer-motion";

export type ProgressBarProps = {
  /** Fraction reached (0 to 1; above 1 the bar stays full). */
  fraction: number;
  /** Bar text (e.g. "100%"): in the middle (md) or on the right side (sm). */
  label?: string;
  /** Name read by screen readers (e.g. "Monthly goal"). */
  name: string;
  /** false = no entry animation. Pair it with `useEnterAnimation()` (animations/enterAnimation.ts) on dashboards. */
  animate?: boolean;
  /** "sm" = thin bar with the text outside (compact card); default "md". */
  size?: "md" | "sm";
};

// Progress bar: rounded track in line-2, fill in a gradient of the theme
// accent (from the full tone to a light one) and the % in the middle. The %
// is white with a shadow (--texto-sobre-dado*) once the middle of the bar is
// filled; before that it sits on the track and uses fg-1. On the thin bar
// (sm) the text does not fit inside: it goes on the right, in fg-1. It grows
// on entry (0.8 s); after that, number changes resize without animating.
export function ProgressBar({ fraction, label, name, animate = true, size = "md" }: ProgressBarProps) {
  const filled = Math.min(Math.max(fraction, 0), 1);
  const thin = size === "sm";
  const labelOverFill = filled >= 0.5;

  const bar = (
    <div
      role="progressbar"
      aria-label={name}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(filled * 100)}
      className={`relative w-full overflow-hidden rounded-full bg-[color:var(--line-2)] ${thin ? "h-2" : "h-3.5"}`}
    >
      <motion.div
        initial={animate ? { width: 0 } : false}
        animate={{ width: `${filled * 100}%` }}
        transition={{ duration: animate ? 0.8 : 0, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-[color:var(--accent-color)] to-[color:color-mix(in_srgb,var(--accent-color)_45%,white)]"
      />
      {label && !thin && (
        <span
          className={`mono absolute inset-0 grid place-items-center text-2xs font-bold leading-none ${
            labelOverFill ? "text-[color:var(--texto-sobre-dado)] [text-shadow:0_0_4px_var(--texto-sobre-dado-sombra)]" : "text-fg-1"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );

  if (!thin || !label) return bar;
  return (
    <div className="flex items-center gap-2">
      {bar}
      <span className="mono shrink-0 text-2xs font-bold leading-none text-fg-1">{label}</span>
    </div>
  );
}
