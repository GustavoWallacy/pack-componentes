import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Tooltip } from "@/components/tooltip/Tooltip";

export type PillTone = "up" | "info" | "warn" | "down" | "neutral";

// One literal class per tone. Text in text-up/down/warn (the --semantic-*-texto
// tokens pass 4.5:1 in every theme); info uses the data blue.
const TONE: Record<PillTone, string> = {
  up: "border-[color:color-mix(in_srgb,var(--semantic-up)_24%,transparent)] bg-up-soft text-up",
  info: "border-[color:color-mix(in_srgb,var(--series-1)_26%,transparent)] bg-blue-soft text-series-5",
  warn: "border-[color:color-mix(in_srgb,var(--semantic-warn)_24%,transparent)] bg-[color-mix(in_srgb,var(--semantic-warn)_10%,transparent)] text-warn",
  down: "border-[color:color-mix(in_srgb,var(--semantic-down)_26%,transparent)] bg-down-soft text-down",
  neutral: "border-[color:var(--line-2)] bg-surface-3 text-fg-2",
};
const DOT: Record<PillTone, string> = {
  up: "var(--semantic-up)",
  info: "var(--series-1)",
  warn: "var(--semantic-warn)",
  down: "var(--semantic-down)",
  neutral: "var(--fg-3)",
};

export type PillProps = {
  tone?: PillTone;
  /** Dot before the text: true = the tone color; string = a data color (e.g. a level color). */
  dot?: boolean | string;
  /** Icon in place of the dot, in the same color (shown only when `dot` is set). */
  icon?: LucideIcon;
  /** Explanation in a tooltip on hover (e.g. what the pill means). */
  hint?: string;
  /** Shrinks with "..." when the row gets tight, instead of being cut off. */
  shrinks?: boolean;
  children: ReactNode;
};

/**
 * Status pill: fully rounded, soft tone background, 5px leading dot. A data
 * color on the dot goes in the `fill` of an SVG (with an outline, so a white
 * data color still shows on a light theme).
 */
export function Pill({ tone = "neutral", dot, icon: Icon, hint, shrinks, children }: PillProps) {
  const color = typeof dot === "string" ? dot : DOT[tone];
  const pill = (
    <span
      className={`inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 text-2xs font-medium ${shrinks ? "min-w-0 max-w-full" : "shrink-0"} ${TONE[tone]}`}
    >
      {dot &&
        (Icon ? (
          // Data color: inline, like the dot fill.
          <Icon aria-hidden className="-ml-0.5 h-3 w-3 shrink-0" strokeWidth={1.5} style={{ color }} />
        ) : (
          <svg viewBox="0 0 6 6" aria-hidden className="h-1.5 w-1.5 shrink-0">
            <circle cx="3" cy="3" r="2.6" fill={color} stroke="var(--line-2)" strokeWidth="0.6" />
          </svg>
        ))}
      {shrinks ? <span className="min-w-0 truncate">{children}</span> : children}
    </span>
  );
  return <Tooltip text={hint}>{pill}</Tooltip>;
}
