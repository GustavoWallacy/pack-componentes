# Tabs

Underlined tabs (horizontal) or an icon rail in a glass card (vertical), with
optional icons and count badges. Fully controlled and generic over the tab id.

## When to use

Switching between views of the same screen. Use the vertical rail for a
compact desktop side switcher; on mobile use the horizontal strip.

## Files to copy

- `Tabs.tsx`
- `@/components/tooltip/Tooltip.tsx` (vertical rail tooltips; see the tooltip folder)
- `src/theme/tailwind-preset.ts` and `src/tokens/base.css` (glass tokens `--glass-*` for the rail)

## npm dependencies

`react`, `lucide-react`, `@radix-ui/react-tooltip` (through `Tooltip`).

## Usage

```tsx
import { List, BarChart3 } from "lucide-react";
import { Tabs } from "@/components/tabs/Tabs";

const options = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "tasks", label: "Tasks", icon: List, count: "12" },
] as const;

<Tabs label="Project view" options={[...options]} value={view} onChange={setView} />
<Tabs label="Project view" orientation="vertical" options={[...options]} value={view} onChange={setView} />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `options` | `{ id: T; label: string; icon?: LucideIcon; count?: string }[]` | | Required. |
| `value` | `T` | | Required. |
| `onChange` | `(value: T) => void` | | Required. |
| `label` | `string` | | Required. Accessible name of the tab list. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Horizontal only. |
| `onHighlight` | `boolean` | | Inactive tabs use fg-1 when over a tinted banner. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | |
| `side` | `"left" \| "right"` | `"right"` | Vertical: side the rail sits on; tooltips open toward the content. |
| `className` | `string` | | |

## Keyboard and accessibility

`role="tablist"` / `role="tab"` with `aria-selected`; roving `tabIndex`.
Left/Right arrows move between tabs (Up/Down on the vertical rail) and wrap
around; focus follows selection. On the rail the count becomes a dot and the
label lives in the tooltip and `aria-label`.

## Preview

![desktop](./media/tabs-desktop.png)
![mobile](./media/tabs-mobile.png)
