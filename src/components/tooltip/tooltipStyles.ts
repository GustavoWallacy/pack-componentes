// Shared constants of the tooltips (Tooltip, RichTooltip, ChartTooltip, AvatarTooltip).

/** Wait before opening: quick, but no flicker when the mouse sweeps over a list. */
export const TOOLTIP_DELAY_MS = 200;

/** Phones have no hover: holding a finger this long opens the tooltip. */
export const LONG_PRESS_MS = 450;

/**
 * Material of every tooltip: reads the --dica-* variables of
 * src/tokens/base.css (radius, background, border, shadow, backdrop filter).
 * To restyle all tooltips, change the variables, not this class.
 */
export const TOOLTIP_MATERIAL =
  "border border-[color:var(--dica-borda)] bg-[color:var(--dica-fundo)] text-fg-1 [border-radius:var(--dica-raio)] [box-shadow:var(--dica-sombra)] [backdrop-filter:var(--dica-filtro)]";

/** The arrow of the short tooltip: a rotated square with the two outer borders (Radix rotates it per side). */
export const TOOLTIP_ARROW =
  "block h-2.5 w-2.5 -translate-y-[calc(50%+1px)] rotate-45 rounded-sm border-b border-r border-[color:var(--dica-borda)] bg-[color:var(--dica-fundo)] [backdrop-filter:var(--dica-filtro)] [clip-path:var(--dica-seta-recorte)]";
