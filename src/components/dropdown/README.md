# Dropdown

Everything for dropdown-style controls: a `Popover` floating box, a single-choice
`Select` field, a searchable single/multiple `FilterSelect` for filter bars, a
`ScrollIntoView` helper and the shared animation and filter helpers.

## When to use

- `Select`: a form field with one choice from a short list, name inside the box.
- `FilterSelect`: a filter button with a list (single or multiple, search, counts).
- `Popover`: your own floating content anchored to a trigger (menus, calendars).
- `ScrollIntoView`: wrap popover content that may open cut off inside a scrolling container.

## Files to copy

- `Popover.tsx`, `dropdownAnimation.ts` (needed by everything below)
- `Select.tsx`, `FilterSelect.tsx`, `filterList.ts` (`Select` needs `FilterSelect.tsx`, which exports `FilterSelectPanel`)
- `ScrollIntoView.tsx` (optional)
- `src/theme/tailwind-preset.ts` and `src/tokens/base.css`

No other folders and no `@/lib/utils` are required.

## npm dependencies

`react`, `framer-motion`, `lucide-react`.

## Usage

```tsx
import { Select } from "@/components/dropdown/Select";
import { FilterSelect } from "@/components/dropdown/FilterSelect";
import { Popover } from "@/components/dropdown/Popover";

<Select label="Status" value={status} empty="Pick a status"
        options={["Backlog", "In progress", "Done"]} onSelect={setStatus} />

<FilterSelect multiple label="Category" options={[{ value: "Books", count: 42 }]}
              value={cats} onChange={setCats} />

<Popover open={open} onClose={() => setOpen(false)} align="left" trigger={<button onClick={() => setOpen(!open)}>Open</button>}>
  <div className="w-60 p-3">Content</div>
</Popover>
```

## Props

### Popover

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean` | | Controlled. |
| `onClose` | `() => void` | | Called on outside click and Esc. |
| `trigger` | `ReactNode` | | The box opens right below it. |
| `align` | `"left" \| "right"` | `"right"` | Flips once to the other side if it would leave the screen. |

`LEFT_LIMIT` at the top of `Popover.tsx` is the smallest allowed distance from the left edge (raise it if you have a fixed side rail over the content).

### Select

| Prop | Type | Notes |
|---|---|---|
| `label` | `string` | Field name, inside the box. |
| `value` | `string \| null` | |
| `empty` | `string` | Text shown with no value. |
| `icon` | `ReactNode` | Before the value. |
| `options` | `readonly string[]` | |
| `onSelect` | `(v: string) => void` | Omit for a read-only field (no chevron). |
| `noOptions` | `string` | Text for an empty list. |

### FilterSelect

`Selection & { icon?, width?: "w-56" | "w-64" | "w-72", align? }` where `Selection` is:

| Prop | Type | Notes |
|---|---|---|
| `label` | `string` | Button text and search placeholder. |
| `options` | `FilterOption[]` | `{ value, label?, count?, color? }`. |
| `multiple` | `true` | Enables multi-select: `value: string[]`, `onChange(string[])`. Empty array = no filter = all checked; "Only" quick action; "Select all". |
| `value` / `onChange` | `string \| null` | Single mode (default). Clicking the selected option clears it. |
| `search` | `boolean` | Default: shown when more than 6 options. |
| `empty` | `string` | Text when the search finds nothing. |

Also exported: `FilterSelectPanel` (the list alone, for a drawer), `FilterTrigger`
(the button), and from `filterList.ts`: `selectedCount(selection)` and `filterMaterial(active)`.

### dropdownAnimation

`useDropdownAnimation()` returns `{ box, option(i) }` motion props: the box slides
down 6px and grows from its corner, options cascade (up to the 8th). With
reduced motion it only fades.

## Keyboard and accessibility

Popovers close on Esc and outside click. The list is a `listbox` with
`role="option"` and `aria-selected`; triggers expose `aria-expanded`. Native
buttons give Tab/Enter/Space. Rows are 40px tall on mobile.

## Preview

![select desktop](./media/select-desktop.png)
![select mobile](./media/select-mobile.png)
![select animation](./media/select.gif)
![filter-select desktop](./media/filter-select-desktop.png)
![filter-select mobile](./media/filter-select-mobile.png)
![filter-select animation](./media/filter-select.gif)
![popover desktop](./media/popover-desktop.png)
![popover mobile](./media/popover-mobile.png)
![popover animation](./media/popover.gif)
![scroll-into-view desktop](./media/scroll-into-view-desktop.png)
![scroll-into-view mobile](./media/scroll-into-view-mobile.png)
![scroll-into-view animation](./media/scroll-into-view.gif)
