# Tables

Two table components for dense data: a responsive **DataTable** (a real table
on desktop, one card per row on mobile) and a **StatsTable** (two stacked
"label x number" lists with cross filtering).

## When to use

- `DataTable`: rankings, order lists, any list where each row has the same few columns.
- `StatsTable`: two breakdowns of the same data (e.g. orders by region and by channel) where picking a row in one slices the other.

## Files to copy

- `DataTable.tsx`
- `StatsTable.tsx`, plus the tooltip folder it uses: `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts`
- `src/lib/utils.ts` (`cn`, used by the tooltip files)
- `src/tokens/base.css` and `src/theme/tailwind-preset.ts` (classes such as `label-micro`, `mono`, `bg-acento-soft`, `h-linha`)

## Dependencies

`react`, `tailwindcss` (3). `StatsTable` also pulls what the tooltip needs: `framer-motion`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { DataTable, type DataTableColumn } from "@/components/tables/DataTable";

type Order = { id: string; customer: string; total: number };

const columns: DataTableColumn<Order>[] = [
  { key: "customer", label: "Customer", render: (o) => o.customer },
  { key: "total", label: "Total", numeric: true, render: (o) => `$${o.total}` },
];

<DataTable columns={columns} rows={orders} rowKey={(o) => o.id} onRowClick={(o) => open(o.id)} />;
```

```tsx
import { StatsTable } from "@/components/tables/StatsTable";

<StatsTable sections={[regionSection, channelSection]} onSelect={(section, key) => setFilter(section, key)} />;
```

## Props

### DataTable

| Prop | Type | Default | Notes |
|---|---|---|---|
| `columns` | `DataTableColumn<T>[]` | required | `{ key, label, numeric?, text?, hideOnMobile?, render }`. First column is the card title on mobile. |
| `rows` | `T[]` | required | |
| `rowKey` | `(row) => string` | required | |
| `empty` | `string` | `"No data for this period."` | Shown when `rows` is empty. |
| `onRowClick` | `(row, event) => void` | | Makes rows clickable. Ctrl/Cmd are on the event. |
| `selected` | `string[]` | `[]` | Row keys highlighted; the others fade. |
| `attention` | `(row) => boolean` | | Row gets an amber stripe on the left. |
| `maxHeight` | `string` | `""` | Literal Tailwind class (e.g. `"max-h-96"`): scroll + sticky header. |
| `mobile` | `"card" \| "row"` | `"card"` | Below 950px: one card per row, or the table itself with 40px rows (hides `hideOnMobile` columns). |

### StatsTable

| Prop | Type | Default | Notes |
|---|---|---|---|
| `sections` | `[StatsTableSection, StatsTableSection]` | required | `{ id, title, valueLabel, rows: {key,label,value}[], total, selected }`. |
| `onSelect` | `(section, key \| null) => void` | required | Clicking the selected row again sends `null`. You recompute the other section. |
| `formatValue` | `(n) => string` | `en-US` number | |
| `totalLabel` | `string` | `"Total"` | |
| `filterNotice` | `string` | `"Filtering by the highlighted rows."` | |
| `clearLabel` | `string` | `"Clear"` | |

## Keyboard and accessibility

- Clickable desktop rows set `aria-selected`; mobile cards are real `<button>`s with `aria-pressed` and a visible focus ring.
- `StatsTable` rows are buttons with `aria-pressed`; each section is a `role="group"` named by its title.
- Scrollbars are hidden but scrolling works with wheel, touch and keyboard.

## Preview

### DataTable

![desktop](./media/data-table-desktop.png)
![mobile](./media/data-table-mobile.png)

### StatsTable

![desktop](./media/stats-table-desktop.png)
![mobile](./media/stats-table-mobile.png)
