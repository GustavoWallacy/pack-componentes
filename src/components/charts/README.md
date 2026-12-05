# Charts

Charts that share one look, one tooltip and one axis format:

- **AreaChart** (Recharts): gradient area, optional stacked layers, previous-period line, average line, click-to-select.
- **BarChart** (plain SVG, no chart library): horizontal or vertical bars, previous-period line, keyboard slider, per-bar colors, groups the tail into "Others".
- **DonutChart** (Recharts): ring with a center number and an always-visible legend, or a thick "pie" with the % on the ring.
- **CalendarHeatmap**: activity calendar with a streak summary.
- **ChartTooltipBox** / **ChartTooltip**: the shared tooltip content, and a portal version that follows the pointer (use it as the `content` of a Recharts `<Tooltip>`).
- Helpers: `chartAxis.ts` (axis ticks, `abbreviateAxis`, label fitting) and `groupOthers.ts` (part limits).

## Files to copy

| For | Copy |
|---|---|
| any chart | `ChartTooltipBox.tsx`, `ChartTooltip.tsx`, `chartAxis.ts`, `tooltip/tooltipStyles.ts`, `animations/enterAnimation.ts`, `src/lib/utils.ts` |
| `AreaChart` | `AreaChart.tsx` |
| `BarChart` | `BarChart.tsx`, `groupOthers.ts`, `AreaChart.tsx` (type only: `ChartClickEvent`), `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx` |
| `DonutChart` | `DonutChart.tsx`, `groupOthers.ts`, `AreaChart.tsx` (type only) |
| `CalendarHeatmap` | `CalendarHeatmap.tsx` (no other imports) |

Also copy `src/tokens/base.css` and `src/theme/tailwind-preset.ts` (series tokens `--series-1..6`, glass and tooltip tokens).

## Dependencies

`react`, `react-dom`, `recharts` (Area and Donut), `framer-motion` (tooltip files), `clsx`, `tailwind-merge`, `tailwindcss` (3). `BarChart` and `CalendarHeatmap` use no chart library.

## Usage

```tsx
import { AreaChart } from "@/components/charts/AreaChart";
import { useAnimateOnEnter } from "@/components/animations/enterAnimation";

const animate = useAnimateOnEnter();
<AreaChart points={[{ label: "10/01", value: 420 }, { label: "10/02", value: 515 }]} seriesName="Sales" animate={animate} showAverage />;
```

```tsx
<BarChart bars={[{ key: "web", label: "Web", value: 42 }]} label="Orders" orientation="vertical" />
<DonutChart slices={[{ key: "paid", label: "Paid", value: 134, tone: "green" }]} center={{ value: "66.7%", label: "Paid" }} />
<CalendarHeatmap days={[{ date: "2026-12-04", value: 3 }]} until="2026-12-05" unit={["task", "tasks"]} label="Tasks per day" />
```

## Props

### AreaChart

| Prop | Type | Notes |
|---|---|---|
| `points` | `{ label, value, values?, tooltipTitle?, key? }[]` | `values` = per-layer values when `layers` is set. |
| `seriesName` | `string` | Name in the tooltip. |
| `formatValue`, `formatAxis` | `(n) => string` | Axis defaults to abbreviated (`12k`). |
| `onPointClick` | `(point, event) => void` | Ctrl/Cmd on the event = add to selection. |
| `selected` | `string[]` | Keys of chosen points. |
| `showAverage` | `boolean` | Dashed average line; tooltip shows delta vs average. |
| `layers` | `{ key, name, color }[]` | Stacked areas with a legend. |
| `comparison` | `{ name, values: number[] }` | Previous period, aligned by index. |
| `animate` | `boolean` | Default `true`. |
| `averageLabel`, `vsAverageLabel` | `string` | Text overrides (`"Avg"`, `"vs avg"`). |

### BarChart

| Prop | Type | Notes |
|---|---|---|
| `bars` | `{ key, label, value, fill? }[]` | `fill` is a per-bar data color. |
| `label` | `string` | Series name (tooltip line and screen readers). |
| `orientation` | `"horizontal" \| "vertical"` | Default horizontal; horizontal groups to 8 parts (7 + Others). |
| `color` | `"accent" \| "blue" \| "green" \| "red"` | |
| `showValues`, `format`, `formatAxis`, `initialIndex` | | Values at the tip; formatters; starting bar for keyboard. |
| `comparison` | `{ label, values }` | Vertical only: previous period as one connected line. |
| `onBarClick`, `selected` | | Cross-filter; unselected bars fade. |
| `othersLabel`, `empty` | `string` | Text overrides. |

### DonutChart

| Prop | Type | Notes |
|---|---|---|
| `slices` | `{ key, label, value, tone?, fill?, details? }[]` | `tone`: `green \| blue \| amber \| red \| neutral`; `fill` (data color) wins. Grouped to 6 parts. |
| `center`, `footer`, `empty` | | Center number `{ value, label }`, a line below, empty text. |
| `formatValue`, `valueLabel`, `shareLabel`, `othersLabel` | | Formatting and text overrides. |
| `onSliceClick`, `selected` | | Click on slice or legend row. |
| `showPercent` | `boolean` | Legend % column (default `true`). |
| `percentOnRing` | `boolean` | Thick ring with the % written on it. |
| `maxParts` | `number` | Default 6; above it the legend shrinks. |
| `animate` | `boolean` | |

### CalendarHeatmap

| Prop | Type | Notes |
|---|---|---|
| `days` | `{ date: "yyyy-MM-dd", value, detail? }[]` | |
| `until`, `count` | `string`, `number` | Last day shown and how many days (default 182). |
| `unit` | `[singular, plural]` | |
| `label` | `string` | Accessible group name. |
| `extras` | `{ label, value }[]` | Extra numbers in the summary (up to 2 fit). |
| `locale`, `labels` | | Weekday/month names and text overrides. |

### ChartTooltipBox / ChartTooltip

`title`, optional `color` (slice dot + uppercase title), `lines: { label, value, color?, delta?: { text, positive } }[]`. `ChartTooltip` adds `active` (from Recharts) and renders the box in a portal following the pointer.

## Keyboard and accessibility

- `BarChart` is a `role="slider"`: arrows move between bars, Home/End jump, Enter/Space click; the screen reader hears each label and value.
- `CalendarHeatmap` cells are buttons with a full `aria-label`; arrows move by day and week; the focused day is repeated in a live region.
- Donut legend rows are buttons when clickable. Colors never carry meaning alone: labels, values and tooltips repeat them.

## Preview

### AreaChart

![desktop](./media/area-chart-desktop.png)
![mobile](./media/area-chart-mobile.png)
![animation](./media/area-chart.gif)

### BarChart

![desktop](./media/bar-chart-desktop.png)
![mobile](./media/bar-chart-mobile.png)
![animation](./media/bar-chart.gif)

### DonutChart

![desktop](./media/donut-chart-desktop.png)
![mobile](./media/donut-chart-mobile.png)
![animation](./media/donut-chart.gif)

### CalendarHeatmap

![desktop](./media/calendar-heatmap-desktop.png)
![mobile](./media/calendar-heatmap-mobile.png)

### ChartTooltipBox

![desktop](./media/chart-tooltip-box-desktop.png)
![mobile](./media/chart-tooltip-box-mobile.png)

### ChartTooltip

![desktop](./media/chart-tooltip-desktop.png)
![mobile](./media/chart-tooltip-mobile.png)
