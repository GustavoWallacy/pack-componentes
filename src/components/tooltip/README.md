# Tooltip

Three tooltips on a shared base, all in a portal on `<body>` (never clipped by a
scrolling column or hidden behind a card):

- **Tooltip** - short text, rounded bubble with an arrow.
- **RichTooltip** - icon + title + explanatory text, no arrow.
- **AvatarTooltip** - a person's name (+ line) with a spring entrance that tilts
  and sways with the mouse.

Use these instead of the native `title` attribute.

## Files to copy

- `tooltipStyles.ts` (always)
- `TooltipBase.tsx` (for `Tooltip` and `RichTooltip`)
- `Tooltip.tsx`, `RichTooltip.tsx`, `AvatarTooltip.tsx` (the ones you need)
- `@/lib/utils` (`cn`)
- Base tokens: the `--dica-*` variables and the `dica-entra` keyframes live in
  `src/tokens/base.css` (they are the tooltip theme: radius, background, border,
  shadow, filter, arrow clip) + Tailwind preset.

## Dependencies

`react`, `react-dom`, `@radix-ui/react-tooltip` (Tooltip, RichTooltip),
`framer-motion` (AvatarTooltip), `lucide-react` (type of the `icon` prop),
`clsx`, `tailwind-merge`.

## Usage

```tsx
import { Tooltip } from "@/components/tooltip/Tooltip";
import { RichTooltip } from "@/components/tooltip/RichTooltip";
import { AvatarTooltip } from "@/components/tooltip/AvatarTooltip";
import { Info } from "lucide-react";

<Tooltip text="Download as PDF" side="bottom"><button>Export</button></Tooltip>

<RichTooltip icon={Info} title="Completion rate" description="Done tasks divided by all tasks.">
  <button>Completion rate</button>
</RichTooltip>

<AvatarTooltip name="Alex Kim" description="Online, available">
  <img src="/alex.png" alt="Alex Kim" className="h-10 w-10 rounded-full" />
</AvatarTooltip>
```

The trigger must be a single element that can hold a ref and receive events.

## Props

**Tooltip**

| Prop | Type | Default | Notes |
|---|---|---|---|
| `text` | `ReactNode` | - | Empty (`""`, `null`, `undefined`) = no tooltip; the trigger renders alone. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Flips automatically near the screen edge. |
| `children` | `ReactElement` | - | The trigger. |

**RichTooltip**

| Prop | Type | Default | Notes |
|---|---|---|---|
| `icon` | `LucideIcon` | - | Optional. |
| `title` / `description` | `string` | - | |
| `side` | `TooltipSide` | `"top"` | |
| `tapToToggle` | `boolean` | `false` | Phones: one tap opens, another closes (help icons). |
| `children` | `ReactElement` | - | The trigger. |

**AvatarTooltip**

| Prop | Type | Notes |
|---|---|---|
| `name` | `string` | |
| `description` | `string` | Optional second line. |
| `children` | `ReactElement` | The avatar; its wrapper is the trigger. |

**TooltipBase** (internal): `content`, `side`, `arrow`, `className`, `tapToToggle`, `children`.

**tooltipStyles.ts**: `TOOLTIP_DELAY_MS` (200), `LONG_PRESS_MS` (450),
`TOOLTIP_MATERIAL`, `TOOLTIP_ARROW`. Restyle all tooltips through the `--dica-*`
CSS variables, not these strings.

## Keyboard and accessibility

- Opens on hover and on keyboard focus; `Esc` closes (Radix).
- Phones have no hover: long press (450 ms) opens; with `tapToToggle` a single tap toggles.
- `AvatarTooltip` uses `role="tooltip"`, opens on focus too (give the avatar `tabIndex={0}` if it is not already focusable) and stops tilting under `prefers-reduced-motion`.
- The entrance animation is disabled under `prefers-reduced-motion`.

## Preview

### Tooltip
![desktop](./media/tooltip-desktop.png)
![mobile](./media/tooltip-mobile.png)
![animation](./media/tooltip.gif)

### RichTooltip
![desktop](./media/rich-tooltip-desktop.png)
![mobile](./media/rich-tooltip-mobile.png)
![animation](./media/rich-tooltip.gif)

### AvatarTooltip
![desktop](./media/avatar-tooltip-desktop.png)
![mobile](./media/avatar-tooltip-mobile.png)
![animation](./media/avatar-tooltip.gif)
