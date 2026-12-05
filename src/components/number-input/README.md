# NumberInput

Pill-shaped number field with -/+ buttons, a typeable value and arrow-key
stepping. The value is committed only on confirm (-/+, arrows, Enter, blur),
never per keystroke.

## When to use

Small bounded numbers: percentages, quantities, limits. Good when each change
triggers a save, because it will not fire on every keystroke.

## Files to copy

- `NumberInput.tsx`
- `src/theme/tailwind-preset.ts` and `src/tokens/base.css`

## npm dependencies

`react`, `lucide-react`.

## Usage

```tsx
import { NumberInput } from "@/components/number-input/NumberInput";

<NumberInput label="Discount" value={discount} onChange={setDiscount} suffix="%" />
<NumberInput label="Budget" value={budget} onChange={setBudget} max={9999999} step={50000} width="long" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `number` | | Required. |
| `onChange` | `(value: number) => void` | | Called only when the confirmed value differs. Values are clamped to `min`/`max`. |
| `label` | `string` | | Required. Accessible name; also builds "Decrease/Increase <label>". |
| `min` / `max` | `number` | `0` / `100` | |
| `step` | `number` | `1` | |
| `suffix` | `string` | | Text after the number (e.g. "%"). |
| `disabled` | `boolean` | | |
| `width` | `"short" \| "long"` | `"short"` | `long` fits 7+ digits. |

## Keyboard and accessibility

The input is a `spinbutton` with `aria-valuemin/max/now`. Up/Down arrows step,
Enter confirms, blur confirms. Non-numeric characters are dropped. 44px touch
areas on mobile.

## Preview

![desktop](./media/number-input-desktop.png)
![mobile](./media/number-input-mobile.png)
