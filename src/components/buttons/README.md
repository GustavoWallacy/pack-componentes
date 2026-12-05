# Buttons

Three small buttons that share one look: a text `Button` (5 variants), an
icon-only `IconButton` with a tooltip and an optional counter, and a two-state
`ToggleButton` for toolbars.

## When to use

- `Button`: any text action (save, cancel, delete). Pick a variant by emphasis.
- `IconButton`: a compact action with no text (settings, notifications).
- `ToggleButton`: an on/off option in a toolbar (focus mode, "only mine").

All three are 32px tall on desktop and 40px on mobile (touch target).

## Files to copy

- `Button.tsx`, `IconButton.tsx`, `ToggleButton.tsx`
- `@/lib/utils` (`src/lib/utils.ts`: `cn()`)
- `@/components/tooltip/Tooltip.tsx` (used by `IconButton`; see the tooltip folder for its own files)
- `@/components/badges/chipStyles.ts` (used by `ToggleButton`)
- `src/theme/tailwind-preset.ts` and `src/tokens/base.css` (theme classes such as `bg-acento`, `shadow-focus`)

## npm dependencies

`react`, `lucide-react`, `clsx`, `tailwind-merge`, plus `@radix-ui/react-tooltip` (through `Tooltip`).

## Usage

```tsx
import { Plus, Bell, Eye } from "lucide-react";
import { Button } from "@/components/buttons/Button";
import { IconButton } from "@/components/buttons/IconButton";
import { ToggleButton } from "@/components/buttons/ToggleButton";

<Button icon={Plus} onClick={create}>New task</Button>
<Button variant="outline" fullOnMobile>Cancel</Button>
<IconButton icon={Bell} label="Notifications" count={3} />
<ToggleButton icon={Eye} label="Focus mode" pressed={focus} onToggle={setFocus} />
```

## Props

### Button

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive"` | `"primary"` | |
| `icon` | `LucideIcon` | | Left icon. |
| `onClick` | `() => void` | | |
| `disabled` | `boolean` | | |
| `fullOnMobile` | `boolean` | | Grows to fill the row on mobile. |
| `className` | `string` | | Merged with `cn`. |
| `children` | `ReactNode` | | Label. |

### IconButton

| Prop | Type | Notes |
|---|---|---|
| `icon` | `LucideIcon` | Required. |
| `label` | `string` | Required. Used for `aria-label` and the tooltip. |
| `count` | `number` | Corner badge; hidden at 0/undefined, "99+" above 99. |
| `onClick` | `() => void` | |
| `className` | `string` | |

### ToggleButton

| Prop | Type | Notes |
|---|---|---|
| `pressed` | `boolean` | Current state. |
| `onToggle` | `(pressed: boolean) => void` | Receives the new state. |
| `label` | `string` | Text; with `iconOnly` it becomes the `aria-label`. |
| `icon` | `LucideIcon` | Optional. |
| `iconOnly` | `boolean` | Square, icon-only button. |

Extra button attributes pass through (and `ref` is forwarded), so it works
as the child of a `Tooltip`.

## Keyboard and accessibility

Native `<button>`s: Tab to focus, Space/Enter to activate, visible focus ring.
`ToggleButton` sets `aria-pressed`. `IconButton` always has an `aria-label`.

## Preview

![button desktop](./media/button-desktop.png)
![button mobile](./media/button-mobile.png)
![icon-button desktop](./media/icon-button-desktop.png)
![icon-button mobile](./media/icon-button-mobile.png)
![toggle-button desktop](./media/toggle-button-desktop.png)
![toggle-button mobile](./media/toggle-button-mobile.png)
