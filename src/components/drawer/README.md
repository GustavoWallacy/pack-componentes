# Drawer

Modal side panel with the same glass look as `Modal`: a 12px gap from the screen
edge, fixed header and footer, body that scrolls inside. On phones it is a bottom
sheet.

**When to use:** inspect a record next to a board or table and decide on it
without leaving the page.

## Files to copy

- `Drawer.tsx`
- `../modal/modalScroll.ts` (copy it to `src/components/modal/`)
- `@/lib/utils` (`cn`)
- Base tokens (`src/tokens/base.css`) + Tailwind preset

## Dependencies

`react`, `react-dom`, `lucide-react`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { Drawer } from "@/components/drawer/Drawer";

{open && (
  <Drawer
    title="Task details"
    subtitle="Website redesign"
    width="wide"
    onClose={() => setOpen(false)}
    footer={<button onClick={() => setOpen(false)}>Done</button>}
  >
    ...content...
  </Drawer>
)}
```

A `Modal` opened on top of a `Drawer` (for example a confirmation) needs no
extra wiring: the drawer sits below it (z-44 vs z-45) and only reacts to `Esc` /
`Tab` when it is the topmost modal dialog.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | - | Also the `aria-label` of the dialog. |
| `subtitle` | `ReactNode` | - | Line under the title. |
| `onClose` | `() => void` | - | |
| `width` | `"medium" \| "wide"` | `"medium"` | ~420px / ~560px; full width on phones. |
| `footer` | `ReactNode` | - | Fixed actions; without it there is no footer. |
| `closeOnBackdropClick` | `boolean` | `true` | Pass `false` during a sensitive action. |
| `closeLabel` | `string` | `"Close"` | `aria-label` of the close button. |
| `children` | `ReactNode` | - | Scrolling body. |

## Keyboard and accessibility

- `role="dialog"`, `aria-modal="true"`, `aria-label` = title.
- Focus enters the panel, is trapped, and returns to the opener on close.
- `Esc` closes (unless a popover inside is open, or another modal is on top).
- Page scroll is locked while open.

## Preview

![desktop](./media/drawer-desktop.png)
![mobile](./media/drawer-mobile.png)
![animation](./media/drawer.gif)
