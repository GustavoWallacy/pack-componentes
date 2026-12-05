// Style of toolbar controls (CounterChip, ToggleButton): 32px tall and 8px
// radius, like a filter-bar trigger; 40px on mobile (touch targets) so the row
// stays one height. One literal class per tone (the build cannot see classes
// assembled at runtime). Kept apart from the components so Vite hot-reloads
// them quickly.

export type ChipTone = "neutral" | "down" | "warn" | "up" | "info";

/** Shape without horizontal padding: a chip with text adds `px-2.5`; icon-only is square. */
export const CHIP_SHAPE = "inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded border text-xs max-[949px]:h-10";

export const CHIP_BASE = `${CHIP_SHAPE} px-2.5`;

/** Icon-only chip: a 32px square (40px on mobile), the size of IconButton. */
export const CHIP_SQUARE = `${CHIP_SHAPE} w-8 justify-center max-[949px]:w-10`;

/** Outline and fill of the whole chip (e.g. a chip that signals something urgent). Text in a tone that passes 4.5:1. */
export const CHIP_TONE: Record<ChipTone, string> = {
  neutral: "border-[color:var(--line-1)] bg-surface-2 text-fg-2",
  down: "border-[color:color-mix(in_srgb,var(--semantic-down)_45%,transparent)] bg-down-soft text-down",
  warn: "border-[color:color-mix(in_srgb,var(--semantic-warn)_45%,transparent)] bg-[color-mix(in_srgb,var(--semantic-warn)_10%,transparent)] text-warn",
  up: "border-[color:color-mix(in_srgb,var(--semantic-up)_45%,transparent)] bg-up-soft text-up",
  info: "border-[color:color-mix(in_srgb,var(--series-1)_45%,transparent)] bg-blue-soft text-series-5",
};

/** Colored dot of a CounterChip number (a fill: graphic object, not text). */
export const CHIP_DOT: Record<ChipTone, string> = {
  neutral: "bg-fg-3",
  down: "bg-down",
  warn: "bg-warn",
  up: "bg-up",
  info: "bg-series-1",
};

/**
 * Outline and fill of chips on an IconButton (goes in its `className`), so it
 * matches an icon-only ToggleButton beside it. Without it the IconButton
 * "floats" with no border. Same hover on both: stronger border and line fill.
 */
export const CHIP_OUTLINE =
  "border border-[color:var(--line-1)] bg-surface-2 hover:border-[color:var(--line-2)] hover:bg-[color:var(--line-1)]";

/** A control that receives clicks: visible focus and a stronger border on hover. */
export const TOUCHABLE =
  "transition-colors duration-120 focus-visible:shadow-focus focus-visible:outline-none hover:border-[color:var(--line-2)] hover:text-fg-1";
