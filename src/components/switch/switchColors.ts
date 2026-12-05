// Switch colors by closed key (the build cannot see classes assembled at
// runtime). Kept apart from the component so Vite hot-reloads it quickly.

export type SwitchColor = "accent" | "green" | "blue" | "amber";

/** On-state track (class that sets the variable used by the Switch gradient). */
export const TRACK_BY_COLOR: Record<SwitchColor, string> = {
  accent: "[--switch-color:var(--accent-color)]",
  green: "[--switch-color:var(--semantic-up)]",
  blue: "[--switch-color:var(--series-1)]",
  amber: "[--switch-color:var(--semantic-warn)]",
};

/** The same color as a CSS variable (e.g. avatar ring). */
export const COLOR_VAR: Record<SwitchColor, string> = {
  accent: "var(--accent-color)",
  green: "var(--semantic-up)",
  blue: "var(--series-1)",
  amber: "var(--semantic-warn)",
};

/** The same color as a dot class (legends). */
export const COLOR_DOT: Record<SwitchColor, string> = {
  accent: "bg-acento",
  green: "bg-up",
  blue: "bg-series-1",
  amber: "bg-warn",
};
