# FilterBar

One list of filters, two presentations. The page passes the list once; on desktop
it becomes a row of buttons with floating popovers (date range, single/multi
select, on/off toggle, reset), and on phones (< 950px) a single "Filters" button
with a badge of active filters that opens a bottom sheet with the same entries.
Adding a filter means adding one item to the list.

## Files to copy

- `FilterBar.tsx`
- From other folders of the pack (keep the same paths, or edit the imports):
  - `date-time/DateRangePicker.tsx` (`DateRangePicker`, `DateRangePanel`) and `date-time/dateRange.ts` (+ what they import)
  - `dropdown/FilterSelect.tsx` (`FilterSelect`, `FilterSelectPanel`, `Selection`), `dropdown/filterList.ts` and what they import (`Popover`, `dropdownAnimation.ts`)
  - `switch/Switch.tsx`
  - `tooltip/Tooltip.tsx` (+ `TooltipBase.tsx`, `tooltipStyles.ts`)
- `@/lib/utils` (`cn`)
- Base tokens + Tailwind preset

## Dependencies

`react`, `react-dom`, `lucide-react`, `clsx`, `tailwind-merge`, plus the npm deps of the
files above (`date-fns`, `framer-motion`, `@radix-ui/react-tooltip`).

## Usage

```tsx
import { FilterBar, type FilterBarItem } from "@/components/filters/FilterBar";

const filters: FilterBarItem[] = [
  { type: "dateRange", id: "range", value: range, onChange: setRange,
    presets, defaultValue: DEFAULT_RANGE, today: "2026-12-05" },
  { type: "list", id: "status", label: "Status", options, value: status, onChange: setStatus },
  { type: "list", id: "projects", label: "Projects", options, multiple: true, value: projects, onChange: setProjects },
  { type: "toggle", id: "mine", label: "Only mine", value: mine, onChange: setMine, tooltip: "Show only my items" },
];

<FilterBar filters={filters} onReset={resetAll} />
```

## Props

| Prop | Type | Notes |
|---|---|---|
| `filters` | `FilterBarItem[]` | The single list of filters. |
| `onReset` | `() => void` | Puts everything back to the page default. |
| `labels` | `Partial<FilterBarLabels>` | Override visible texts / aria-labels (`filters`, `dateRange`, `reset`, `resetTooltip`, `close`, `closeFilters`, `showResults`, `all`, `chosen(n)`). Defaults are English. |

**Filter items** (discriminated by `type`):

| `type` | Fields |
|---|---|
| `"dateRange"` | `id`, `value`, `onChange`, `presets`, `defaultValue` (a value equal to it counts as inactive), `today` (yyyy-MM-dd). |
| `"list"` | `id`, `icon?`, `width?` (`"w-56" \| "w-64" \| "w-72"`), plus a `Selection` from `FilterSelect`: `label`, `options`, and either `multiple: true` + `value: string[]` or a single `value: string \| null`. |
| `"toggle"` | `id`, `label`, `icon?`, `value`, `onChange`, `tooltip?`. |

Active count (badge on phones): a date range different from `defaultValue`, each
`toggle` that is on, and each list with something chosen.

## Keyboard and accessibility

- Buttons are real `<button>`s with focus rings; the toggle uses `aria-pressed`.
- The phone sheet is `role="dialog"` + `aria-modal`, closes with `Esc` or the backdrop.
- Sections of the sheet are disclosure buttons (`aria-expanded`), one open at a time.
- Below 1366px the desktop buttons hide their text and keep the icon (with `aria-label`).

## Preview

![desktop](./media/filter-bar-desktop.png)
![mobile](./media/filter-bar-mobile.png)
