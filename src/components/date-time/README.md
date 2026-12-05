# Date and time

Date, date-range and time pickers that never use the browser's native inputs
(so they look and behave the same everywhere): `DatePicker`, `DateRangePicker`
(with a `DateRangePanel` for drawers), `TimePicker` (typeable) and `TimeWheel`
(iPhone-style wheel).

## When to use

- `DatePicker`: one date in a form.
- `DateRangePicker`: a period filter with ready-made presets and a calendar.
- `TimePicker`: a time you can type or spin, optionally limited to a grid (e.g. :00 / :30).
- `TimeWheel`: the wheel on its own.

Values travel as strings: dates as ISO `yyyy-MM-dd`, times as `HH:mm` (24 h).
Never `new Date("yyyy-MM-dd")`: it lands on the previous day west of UTC.
Pass `today` in from outside so the components never read the clock.

## Files to copy

- `DatePicker.tsx`, `DateRangePicker.tsx`, `TimePicker.tsx`, `TimeWheel.tsx`
- `dateRange.ts`, `time.ts`, `calendarNav.ts`
- From `@/components/dropdown/`: `Popover.tsx`, `dropdownAnimation.ts`, `filterList.ts` (+ `FilterSelect.tsx`, which `filterList.ts` imports as a type), `ScrollIntoView.tsx`
- `src/theme/tailwind-preset.ts` and `src/tokens/base.css`

## npm dependencies

`react`, `date-fns`, `framer-motion`, `lucide-react`.

## Usage

```tsx
import { DatePicker } from "@/components/date-time/DatePicker";
import { DateRangePicker } from "@/components/date-time/DateRangePicker";
import { TimePicker } from "@/components/date-time/TimePicker";

<DatePicker label="Due date" value={due} today="2026-10-16" onChange={setDue} />

<DateRangePicker value={range} onChange={setRange} today="2026-10-16"
  defaultValue={defaultRange}
  presets={[{ id: "7d", label: "Last 7 days", range: { from: "2026-10-10", to: "2026-10-16" } }]} />

<TimePicker label="Start time" value={start} onChange={setStart}
  grid={{ hours: [9, 10, 11, 12], minutes: [0, 30] }} />
```

## Props

### DatePicker

| Prop | Type | Notes |
|---|---|---|
| `label` | `string` | Field name, inside the box. |
| `value` | `string \| null` | ISO date. |
| `today` | `string` | ISO; marks today and is where the calendar opens with no value. |
| `onChange` | `(iso: string) => void` | One click picks and closes. |
| `empty` | `string` | Default `"Pick a date"`. |

### DateRangePicker

| Prop | Type | Notes |
|---|---|---|
| `value` / `onChange` | `DateRange` (`{ from, to }`) | |
| `presets` | `DateRangePreset[]` | `{ id, label, range }`. The chevron opens them; "Custom" opens the calendar. |
| `defaultValue` | `DateRange` | Away from it the field looks active. |
| `today` | `string` | ISO. |
| `align` | `"left" \| "right"` | Default `"left"`. |

`DateRangePanel` (same props minus `defaultValue`/`align`, plus `onApplied`) is
the presets-plus-calendar panel for a drawer on mobile. `Calendar` is exported
too (`single` mode picks one day). `dateRange.ts` exports `shortDate`,
`fullDate` (MM/dd/yyyy) and `dateRangeLabel`: edit them to change the date format.

### TimePicker

| Prop | Type | Notes |
|---|---|---|
| `label` | `string` | |
| `value` | `string \| null` | `"HH:mm"`. |
| `onChange` | `(hhmm: string) => void` | |
| `grid` | `{ hours: number[]; minutes: number[] }` | Only these times; typed text snaps to the nearest. |
| `empty` | `string` | Placeholder, default `"--:--"`. |

Typing accepts "930", "14:30", "14h30", "2:30 pm", "2pm". Applies on Enter or
blur; invalid text reverts. `time.ts` exports the pure helpers (`parseTime`,
`addMinutes`, `snapToGrid`, `stepInGrid`, `gridTimes`, `shortTime`).

### TimeWheel

| Prop | Type | Notes |
|---|---|---|
| `value` | `string \| null` | `"HH:mm"`. |
| `onChange` | `(hhmm: string) => void` | Fires each time a column settles. |
| `grid` | `TimeGrid` | Default: the whole day. A column that is not complete does not wrap. |
| `label` | `string` | Accessible name, default `"Time"`. |

## Keyboard and accessibility

- Calendar days are buttons with `aria-pressed` and a full-date `aria-label`; the title drills down days > months > years.
- `TimePicker` is a `combobox` input: Up/Down step (by 5 minutes or through the grid), Enter confirms.
- `TimeWheel` columns are `spinbutton`s: drag, fling, mouse wheel, Up/Down, PageUp/PageDown, Home/End; haptic tick on touch devices; reduced-motion safe.
- Weeks start on Monday; month and weekday names are English constants at the top of `DateRangePicker.tsx` and `calendarNav.ts` (edit to localize).

## Preview

![date-picker desktop](./media/date-picker-desktop.png)
![date-picker mobile](./media/date-picker-mobile.png)
![date-picker animation](./media/date-picker.gif)
![date-range-picker desktop](./media/date-range-picker-desktop.png)
![date-range-picker mobile](./media/date-range-picker-mobile.png)
![date-range-picker animation](./media/date-range-picker.gif)
![time-picker desktop](./media/time-picker-desktop.png)
![time-picker mobile](./media/time-picker-mobile.png)
![time-picker animation](./media/time-picker.gif)
![time-wheel desktop](./media/time-wheel-desktop.png)
![time-wheel mobile](./media/time-wheel-mobile.png)
![time-wheel animation](./media/time-wheel.gif)
