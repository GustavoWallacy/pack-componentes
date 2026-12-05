# Lists

- **GroupedList**: options in collapsible folders (accordion with +/- icons), single or multiple choice, optional "i" explanations and an extra setting under the selected option.
- **PendingList**: a column of collapsible groups of pending items with status icons; collapses into one card on mobile and remembers its state in `localStorage`.

## Files to copy

- `GroupedList.tsx` + `tooltip/RichTooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts`, `src/lib/utils.ts`
- `PendingList.tsx` (no cross-folder imports)
- `src/tokens/base.css` and `src/theme/tailwind-preset.ts`

## Dependencies

`react`, `tailwindcss` (3), `lucide-react`. GroupedList's tooltip files add `framer-motion`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { GroupedList } from "@/components/lists/GroupedList";

<GroupedList
  title="Metric"
  groups={[{ id: "sales", label: "Sales", description: "Revenue and orders", icon: BarChart3 }]}
  options={[{ id: "revenue", label: "Revenue", group: "sales", explanation: "Paid orders, before refunds." }]}
  selected={selected}
  onChange={setSelected}
/>;
```

```tsx
import { PendingList } from "@/components/lists/PendingList";

<PendingList
  total={3}
  groups={[{ id: "approvals", title: "Approvals", icon: CheckSquare, count: "2", items: [{ id: "a1", title: "Refund #4821", status: "attention" }] }]}
/>;
```

## Props

### GroupedList

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | required | Group label for screen readers and header. |
| `groups` | `{ id, label, description, icon }[]` | required | Folders in order; a folder with no option is hidden. |
| `options` | `{ id, label, detail?, group, disabled?, explanation? }[]` | required | `group` is a folder id. |
| `selected` | `string[]` | required | |
| `onChange` | `(ids: string[]) => void` | required | |
| `multiple` | `boolean` | `false` | Checkbox semantics instead of radio. |
| `minimum` | `number` | `1` | Minimum selected in multiple mode. |
| `selectedExtra` | `(id) => ReactNode` | | Setting rendered right under the selected option. |
| `explanationLabel` | `string` | `"What is"` | Prefix of the "i" button's accessible name. |

### PendingList

| Prop | Type | Default | Notes |
|---|---|---|---|
| `total` | `number` | required | Badge in the header (amber when > 0). |
| `groups` | `PendingGroup[]` | required | `{ id, title, icon, count, attention?, items, empty?, footer? }`; item `{ id, title, detail?, meta?, status: "pending" \| "attention" \| "done", onClick? }`. |
| `title` | `string` | `"Pending"` | |
| `storageKey` | `string` | `"pending-list:state"` | `localStorage` key for open groups and the mobile card. |
| `className` | `string` | | |

## Keyboard and accessibility

- Folder and group headers are buttons with `aria-expanded`. Options use `role="radio"` / `"checkbox"` with `aria-checked`; disabled options are not focusable.
- On mobile the touch targets grow to 40px; the "i" button opens its tooltip with a tap.
- Done items are struck through and use a green icon (not color alone).

## Preview

### GroupedList

![desktop](./media/grouped-list-desktop.png)
![mobile](./media/grouped-list-mobile.png)

### PendingList

![desktop](./media/pending-list-desktop.png)
![mobile](./media/pending-list-mobile.png)
