# Switch

On/off switch with a sliding gradient track and a knob that travels with it.
A plain `<button role="switch">`: no extra dependency.

## When to use

Settings that apply immediately (notifications, availability). For a form
choice that needs a Save button, a checkbox is usually clearer.

## Files to copy

- `Switch.tsx`, `switchColors.ts`
- `@/lib/utils` (`src/lib/utils.ts`)
- `src/theme/tailwind-preset.ts` and `src/tokens/base.css`

## npm dependencies

`react`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { Switch } from "@/components/switch/Switch";

<Switch checked={on} onChange={setOn} label="Email notifications" />
<Switch checked label="Managed by admin" locked />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | `boolean` | | Required. |
| `onChange` | `(checked: boolean) => void` | | Without it the switch is read-only. |
| `label` | `string` | | Required. Read by screen readers. |
| `color` | `"accent" \| "green" \| "blue" \| "amber"` | `"accent"` | On-state track color. |
| `disabled` | `boolean` | | Faded and not focusable. |
| `locked` | `boolean` | | Shows the state in full color but cannot be changed (someone else owns it). |

`switchColors.ts` also exports `COLOR_VAR` (color as a CSS variable) and
`COLOR_DOT` (color as a dot class) for legends and avatar rings.

## Keyboard and accessibility

`role="switch"` with `aria-checked`; Space/Enter toggles; visible focus ring.
`locked` sets `aria-disabled` without fading. The touch area extends past 40px
without changing the visible size. Transitions are removed with
`prefers-reduced-motion`.

## Preview

![desktop](./media/switch-desktop.png)
![mobile](./media/switch-mobile.png)
