// Tailwind preset for the component pack. Single source of truth for the theme:
// every value points to a CSS variable defined in src/tokens/base.css, so
// light/dark (and any custom theme) only need to override variables.
//
// Class names are intentionally KEPT from the original design system so the
// components keep working unchanged when copied. Some keys are not English;
// this is the glossary (no token was renamed):
//
//   key / class suffix      meaning
//   ----------------------  ------------------------------------------------
//   colors.acento           accent color              (bg-acento, text-acento)
//   colors.acento-texto     accent as text/icon color (text-acento-texto)
//   colors.acento-sobre     text ON TOP of accent fill (text-acento-sobre)
//   colors.acento-soft      soft accent tint          (bg-acento-soft)
//   colors.warn-sobre       text on top of a solid warn fill
//   borderRadius.recorte    16px, active-item cutout radius
//   borderRadius.nav        10px, nav item radius
//   backgroundSize.tam-canvas  size of the dotted canvas background
//   height.linha            table row height ("linha" = row)
//   padding.card            card padding (density aware)
//   transitionTimingFunction.ds   the pack's easing curve
//
// New tokens go HERE; never re-declare the list in a consumer config.
const v = (name: string) => `var(--${name})`;

// Font scale of the pack (px values live in base.css). Placed on top of
// Tailwind's own scale, so text-xs / text-sm / text-base... are the compact ones.
export const fontSizeScale = {
  "2xs": v("text-2xs"),
  xs: v("text-xs"),
  sm: v("text-sm"),
  base: v("text-base"),
  md: v("text-md"),
  lg: v("text-lg"),
  xl: v("text-xl"),
  "2xl": v("text-2xl"),
  kpi: v("text-kpi"),
  display: v("text-display"),
  hero: v("text-hero"),
};

export const borderRadiusScale = {
  none: "0",
  sm: v("radius-1"),
  DEFAULT: v("radius-2"),
  md: v("radius-3"),
  lg: v("radius-4"),
  full: v("radius-full"),
  nav: "10px",
  recorte: "16px",
};

export const colorScale = {
  surface: { 0: v("surface-0"), 1: v("surface-1"), 2: v("surface-2"), 3: v("surface-3"), 4: v("surface-4") },
  fg: { 1: v("fg-1"), 2: v("fg-2"), 3: v("fg-3"), 4: v("fg-4") },
  line: { 0: v("line-0"), 1: v("line-1"), 2: v("line-2") },
  brand: {
    navy: v("brand-navy"),
    "navy-deep": v("brand-navy-deep"),
    blue: v("brand-blue"),
    "blue-bright": v("brand-blue-bright"),
    red: v("brand-red"),
    "red-bright": v("brand-red-bright"),
  },
  up: v("semantic-up"),
  down: v("semantic-down"),
  warn: v("semantic-warn"),
  info: v("semantic-info"),
  "up-soft": v("up-soft"),
  "down-soft": v("down-soft"),
  "blue-soft": v("blue-soft"),
  series: { 1: v("series-1"), 2: v("series-2"), 3: v("series-3"), 4: v("series-4"), 5: v("series-5"), 6: v("series-6") },
  acento: v("accent-color"),
  // Accent used as text/icon: themes may define --acento-texto, otherwise series-5.
  "acento-texto": "var(--acento-texto, var(--series-5))",
  // Text on top of an accent fill (e.g. counters): picks the color that passes 4.5:1.
  "acento-sobre": "var(--acento-sobre, #ffffff)",
  "warn-sobre": "var(--semantic-warn-sobre, var(--surface-0))",
  "acento-soft": v("accent-color-soft"),
  sidebar: v("sidebar-color"),
};

// Everything else under `theme.extend`.
export const extendScale = {
  // State colors as TEXT: the fill tone (bg-up, stroke-down...) may not reach
  // 4.5:1 as text in every theme, so text-up/down/warn use --semantic-*-texto
  // when a theme defines it.
  textColor: {
    up: "var(--semantic-up-texto, var(--semantic-up))",
    down: "var(--semantic-down-texto, var(--semantic-down))",
    warn: "var(--semantic-warn-texto, var(--semantic-warn))",
    series: { 5: "var(--series-5-texto, var(--series-5))" },
  },
  borderColor: { DEFAULT: v("line-1") },
  fontFamily: {
    display: v("font-display"),
    sans: v("font-sans"),
    serif: v("font-serif"),
    hero: v("font-hero"),
    mono: v("font-mono"),
  },
  letterSpacing: {
    tightest: v("tracking-tightest"),
    tight: v("tracking-tight"),
    wide: v("tracking-wide"),
    widest: v("tracking-widest"),
  },
  boxShadow: {
    xs: v("shadow-xs"),
    sm: v("shadow-sm"),
    md: v("shadow-md"),
    lg: v("shadow-lg"),
    focus: v("shadow-focus"),
    glass: v("glass-shadow"),
  },
  backgroundImage: {
    glass: v("glass-fill"),
    "glass-strong": v("glass-fill-strong"),
    glow: v("bg-glow"),
    "gradient-brand": v("gradient-brand"),
    // Canvas: dotted grid ON TOP of the page glow.
    canvas: `radial-gradient(var(--canvas-ponto, rgba(255,255,255,0.035)) 1px, transparent 1px), ${v("bg-glow")}`,
  },
  backgroundSize: { "tam-canvas": "24px 24px, 100% 100%" },
  width: { sidebar: "220px" }, // collapsed sidebar is w-14 (56px)
  height: { linha: v("row-h") },
  padding: { card: v("card-pad") },
  gap: { grid: v("grid-gap"), "grid-tight": v("grid-gap-tight") },
  transitionTimingFunction: { ds: "cubic-bezier(0.32, 0.72, 0, 1)" },
  transitionDuration: { 120: "120ms", 320: "320ms" },
};

const preset = {
  darkMode: ["class"] as ["class"],
  theme: {
    extend: {
      ...extendScale,
      fontSize: fontSizeScale,
      borderRadius: borderRadiusScale,
      colors: colorScale,
    },
  },
};

export default preset;
