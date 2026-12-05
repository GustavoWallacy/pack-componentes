// Liquid-glass material. CSS variables (--liquid-glass-*) come from
// ./glass-themes.css; the SVG filter #liquid-glass comes from <LiquidGlassFilter />.
// No line border: the light edges are the inset shadows.

/** Translucent fill + distortion of what is behind + light edges. Add your own radius/padding. */
export const LIQUID_GLASS_MATERIAL =
  "bg-[color:var(--liquid-glass-bg)] [backdrop-filter:var(--liquid-glass-filter)] [box-shadow:var(--liquid-glass-shadow)]";
