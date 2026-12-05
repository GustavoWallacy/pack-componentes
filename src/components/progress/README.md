# Progress

**ProgressBar**: a rounded track with a gradient fill in the theme accent and
the percentage in the middle (or on the right for the thin variant). It grows
on entry and then resizes without animating.

## Files to copy

- `ProgressBar.tsx`
- `src/tokens/base.css` (`--accent-color`, `--line-2`, `--texto-sobre-dado*`)

## Dependencies

`react`, `framer-motion`, `tailwindcss` (3). To animate only on first load in a dashboard, pair it with `animations/enterAnimation.ts` (`useAnimateOnEnter`).

## Usage

```tsx
import { ProgressBar } from "@/components/progress/ProgressBar";

<ProgressBar name="Monthly goal" fraction={0.72} label="72%" />
<ProgressBar name="Storage used" fraction={0.45} label="45%" size="sm" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `fraction` | `number` | required | 0 to 1; above 1 the bar stays full. |
| `name` | `string` | required | Accessible name. |
| `label` | `string` | | Text on the bar (md) or beside it (sm). |
| `animate` | `boolean` | `true` | `false` = no entry animation. |
| `size` | `"md" \| "sm"` | `"md"` | `sm` is thin, with the text outside. |

## Accessibility

`role="progressbar"` with `aria-valuemin/max/now` and `aria-label`. The label color flips to white with a shadow once the middle of the bar is filled, so it stays readable on both the track and the fill.

## Preview

### ProgressBar

![desktop](./media/progress-bar-desktop.png)
![mobile](./media/progress-bar-mobile.png)
![animation](./media/progress-bar.gif)
