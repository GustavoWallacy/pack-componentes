# Glass

Liquid-glass material: a translucent fill with light edges that also
**distorts what is behind it** (SVG fractal-noise displacement used as a
`backdrop-filter`). Ships as an SVG filter component, a class-string helper and
a small CSS token file with optional tint themes.

> The distortion only renders in Chromium browsers (Chrome, Edge). Elsewhere
> you still get the translucent veil and the light edges.

## Files to copy

- `LiquidGlassFilter.tsx`
- `liquidGlassStyles.ts`
- `glass-themes.css` (import it after `src/tokens/base.css`)

## Dependencies

None beyond React and Tailwind. Needs the pack's base tokens
(`src/tokens/base.css`: `--surface-2`, `--glass-*`, `--accent-color`) and the
Tailwind preset.

## Usage

```tsx
import { LiquidGlassFilter } from "@/components/glass/LiquidGlassFilter";
import { LIQUID_GLASS_MATERIAL } from "@/components/glass/liquidGlassStyles";
import "@/components/glass/glass-themes.css";

export function Example() {
  return (
    <>
      <LiquidGlassFilter /> {/* mount once per page */}
      <button className={`${LIQUID_GLASS_MATERIAL} rounded-full px-6 py-3 text-fg-1`}>
        Liquid glass
      </button>
    </>
  );
}
```

The material has no radius or padding of its own, and no border line (the
light edges are inset shadows). Put it over something colorful (image or
gradient) to see the distortion.

Optional tint themes: add `glass-theme-slate` or `glass-theme-indigo` to an
element (or `<html>`); combine with `.dark` for the dark variant.

## API

| Export | Kind | Notes |
|---|---|---|
| `LiquidGlassFilter` | component | No props. Renders a hidden `<svg>` holding `filter#liquid-glass`. Mount once. |
| `LIQUID_GLASS_MATERIAL` | string constant | Tailwind class string using `--liquid-glass-bg`, `--liquid-glass-filter`, `--liquid-glass-shadow`. |

CSS variables (override per theme): `--liquid-glass-bg`,
`--liquid-glass-filter`, `--liquid-glass-shadow`.

## Accessibility

The filter `<svg>` is `aria-hidden` and not focusable. Keep text on glass at
4.5:1 contrast against the busiest background it can sit on.

## Preview

![desktop](./media/liquid-glass-filter-desktop.png)
