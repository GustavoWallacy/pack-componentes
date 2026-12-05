# Cards

Glass cards for dashboards: a base **Card**, a **KpiCard** with a mini line
chart, an **EmptyCard**, a **HighlightCard** (top performer) and an
**EditableCard** wrapper that shakes the card in "edit mode".

## Files to copy

- `Card.tsx` (needed by `EmptyCard` and `HighlightCard`)
- `KpiCard.tsx`, `EmptyCard.tsx`, `HighlightCard.tsx`, `EditableCard.tsx` (pick what you need)
- `KpiCard` and `HighlightCard` also need `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts` and `src/lib/utils.ts`
- `src/tokens/base.css` and `src/theme/tailwind-preset.ts` (glass tokens, `p-card`, `kpi-num`, the `treme` shake keyframes)

## Dependencies

`react`, `tailwindcss` (3), `lucide-react` (`KpiCard` icon prop, `EditableCard` pencil). Tooltip files add `framer-motion`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { Card } from "@/components/cards/Card";
import { KpiCard } from "@/components/cards/KpiCard";

<Card title="Weekly summary" action={<a href="/reports">View all</a>}>
  <p>Orders are up 12%.</p>
</Card>

<KpiCard label="Revenue" value="$18,420" change={{ value: 8.4, unit: "%" }} series={[12, 14, 18, 17, 22]} />
```

## Props

### Card
`title?: string`, `action?: ReactNode` (right side of the header), `className?`, `children`.

### KpiCard

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | required | |
| `shortLabel` | `string` | | Label used under 950px when the full one does not fit. |
| `value` | `string` | required | Already formatted. Long values shrink on mobile. |
| `suffix` | `string` | | Small text next to the number ("of 24"). |
| `change` | `{ value, unit: "%" \| "pp" \| "positions" } \| null` | | `positions` = rank movement. |
| `series` | `number[]` | | Mini chart beside the number; hidden if there is no room. |
| `detail` | `ReactNode` | | One short line below. |
| `tone` | `"accent" \| "green" \| "red"` | `"accent"` | Icon and mini chart color. |
| `lowerIsBetter` | `boolean` | | Arrow follows the number, color inverts (e.g. refunds). |
| `icon` | `LucideIcon` | | |

### EmptyCard
`title: string`, `message?: string` (default `"No data for this period. Pick another card."`).

### HighlightCard
`title: string`, `person: { name, photo?, ringColor?, rank, value, detail } | null`, `empty?: string`. Without `photo`, initials are drawn. `ringColor` is a data color such as `"var(--series-1)"`.

### EditableCard
`editing: boolean`, `label: string`, `onEdit: () => void`, `wide?`, `index?` (varies the animation delay), `active?` (stops shaking), `editLabel?` (default `"Edit"`), `children`. When `editing` is false it renders `children` untouched.

## Keyboard and accessibility

- `EditableCard` overlays one real `<button>` named "Edit <label>" (focus ring included); inner content does not receive clicks while editing. `prefers-reduced-motion` disables the shake.
- `KpiCard` rank movement has an `aria-label` and a tooltip with the full text; the arrows are not the only signal (color + sign).
- `HighlightCard` photo is an SVG `role="img"` named by the person.

## Preview

### Card

![desktop](./media/card-desktop.png)
![mobile](./media/card-mobile.png)

### KpiCard

![desktop](./media/kpi-card-desktop.png)
![mobile](./media/kpi-card-mobile.png)

### EmptyCard

![desktop](./media/empty-card-desktop.png)
![mobile](./media/empty-card-mobile.png)

### HighlightCard

![desktop](./media/highlight-card-desktop.png)
![mobile](./media/highlight-card-mobile.png)

### EditableCard

![desktop](./media/editable-card-desktop.png)
![mobile](./media/editable-card-mobile.png)
![animation](./media/editable-card.gif)
