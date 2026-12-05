# Badges

Small status and filter elements: `Pill` (status pill with a dot), `HeatPill`
(colored value for ranking tables), `FilterChip` (removable active-filter
chip) and `CounterChip` (toolbar chip with one or more live counters).
`chipStyles.ts` holds the shared chip shapes and tones.

## When to use

- `Pill`: a status or tag with an optional dot, icon and hint.
- `HeatPill`: a value in a table that should read as good/bad at a glance.
- `FilterChip`: show applied filters under a filter bar; click to remove.
- `CounterChip`: compact numbers in a toolbar; optionally a button that opens a box.

## Files to copy

- `Pill.tsx`, `HeatPill.tsx`, `FilterChip.tsx`, `CounterChip.tsx`, `chipStyles.ts`
- `@/components/tooltip/Tooltip.tsx` (used by `Pill` and `FilterChip`; see the tooltip folder)
- `src/theme/tailwind-preset.ts` and `src/tokens/base.css`

`@/lib/utils` is not needed here. `ToggleButton` (buttons folder) also imports `chipStyles.ts`.

## npm dependencies

`react`, `lucide-react`, `@radix-ui/react-tooltip` (through `Tooltip`).

## Usage

```tsx
import { Pill } from "@/components/badges/Pill";
import { HeatPill } from "@/components/badges/HeatPill";
import { FilterChip } from "@/components/badges/FilterChip";
import { CounterChip } from "@/components/badges/CounterChip";

<Pill tone="up" dot>Active</Pill>
<HeatPill band="excellent">34%</HeatPill>
<FilterChip label="Category" value="Books" onRemove={() => clear("category")} />
<CounterChip items={[{ id: "open", label: "Open", value: 12, tone: "warn", live: true }]} />
```

## Props

### Pill

| Prop | Type | Notes |
|---|---|---|
| `tone` | `"up" \| "info" \| "warn" \| "down" \| "neutral"` | Default `neutral`. |
| `dot` | `boolean \| string` | `true` = tone color; a string = a data color. |
| `icon` | `LucideIcon` | Replaces the dot (only when `dot` is set). |
| `hint` | `string` | Tooltip text. |
| `shrinks` | `boolean` | Truncates with an ellipsis instead of being cut. |

### HeatPill

| Prop | Type | Notes |
|---|---|---|
| `band` | `"excellent" \| "good" \| "warning" \| "low"` | You decide the band with your own rule. |

### FilterChip

| Prop | Type | Notes |
|---|---|---|
| `label` | `string` | Dimension name. |
| `value` | `string` | Formatted value. |
| `onRemove` | `() => void` | |

### CounterChip

| Prop | Type | Notes |
|---|---|---|
| `items` | `CounterItem[]` | `{ id, label, shortLabel?, value, tone?, live? }`. `shortLabel` replaces the label below 950px (`null` = number only). |
| `onPress` | `() => void` | Turns the chip into a button with a chevron. Not `onClick`, so a Tooltip can forward its own handler without changing the chip's role. |
| `open` | `boolean` | Chevron rotation and `aria-expanded`. |
| `ariaLabel` | `string` | |

`chipStyles.ts` exports `ChipTone`, `CHIP_SHAPE`, `CHIP_BASE`, `CHIP_SQUARE`,
`CHIP_TONE`, `CHIP_DOT`, `CHIP_OUTLINE`, `TOUCHABLE`.

## Keyboard and accessibility

`FilterChip` and a clickable `CounterChip` are native buttons with a visible
focus ring. A read-only `CounterChip` is a `group` when `ariaLabel` is given.
The pulsing dot respects `prefers-reduced-motion` (`motion-safe:`). Pill text
colors pass 4.5:1 in the shipped themes.

## Preview

![pill desktop](./media/pill-desktop.png)
![pill mobile](./media/pill-mobile.png)
![heat-pill desktop](./media/heat-pill-desktop.png)
![heat-pill mobile](./media/heat-pill-mobile.png)
![filter-chip desktop](./media/filter-chip-desktop.png)
![filter-chip mobile](./media/filter-chip-mobile.png)
![counter-chip desktop](./media/counter-chip-desktop.png)
![counter-chip mobile](./media/counter-chip-mobile.png)
