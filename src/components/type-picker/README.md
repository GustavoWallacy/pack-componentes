# TypePicker

Choice by tiles (radio group): each option is a tile with a big icon and the name
below, or - in the preview variant - the name on top and a number below (to pick
how a card shows a value: "Total" vs "As %"). The selected tile gets the accent
border and background and a check in the corner. Tiles fill the full width: one
column per option, up to 3 (up to 2 with previews).

Also ships two logic files: `typePickerColumns.ts` (grid sizing) and
`typeOrder.ts` (canonical order of chart types).

## Files to copy

- `TypePicker.tsx`
- `typePickerColumns.ts` (required by `TypePicker`)
- `typeOrder.ts` (optional: sorts a list of chart types into the canonical screen order)
- `@/lib/utils` (`cn`)
- Base tokens + Tailwind preset

## Dependencies

`react`, `lucide-react`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { PieChart, BarChart3 } from "lucide-react";
import { TypePicker } from "@/components/type-picker/TypePicker";

<TypePicker
  title="Chart type"
  value={kind}
  onChange={setKind}
  options={[
    { id: "donut", label: "Donut", icon: PieChart },
    { id: "bar", label: "Bars", icon: BarChart3 },
  ]}
/>

// Preview variant
<TypePicker title="Display" value={mode} onChange={setMode}
  options={[{ id: "total", label: "Total", preview: "1,284" }, { id: "percent", label: "As %", preview: "68%" }]} />
```

## Props

`TypePickerProps<T extends string>`:

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` | Small label above the tiles; also the `aria-label` of the group. |
| `options` | `TypeOption<T>[]` | `{ id: T; label: string; icon?: LucideIcon; preview?: string }`. If any option has `preview`, the grid is capped at 2 columns. |
| `value` | `T` | Selected id. |
| `onChange` | `(value: T) => void` | |

### Logic files

| Export | File | Notes |
|---|---|---|
| `typePickerColumns(count, withPreview)` | `typePickerColumns.ts` | Returns 1, 2 or 3. |
| `COLUMN_CLASS` | `typePickerColumns.ts` | Literal Tailwind class per column count (do not interpolate). |
| `TYPE_ORDER`, `ChartType` | `typeOrder.ts` | `["donut", "line", "bar", "heatmap", "table"]`. Edit to match your own types. |
| `inScreenOrder(types)` | `typeOrder.ts` | Filters/sorts accepted types into `TYPE_ORDER`. |

## Keyboard and accessibility

- `role="radiogroup"` with `role="radio"` + `aria-checked` on each tile.
- Each tile is a `<button>`: `Tab` moves between tiles, `Space`/`Enter` selects.
- Visible focus ring; the check mark is decorative (`aria-hidden`).

## Preview

![desktop](./media/type-picker-desktop.png)
![mobile](./media/type-picker-mobile.png)
