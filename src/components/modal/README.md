# Modal

Centered dialog with a glass surface. Title, optional icon / badge / header
actions, content and an optional footer live in one box that scrolls as a whole.
On phones (< 950px) it becomes a full-width bottom sheet. Also ships
`modalScroll.ts`, the shared "scroll inside the box" class constants that
`Drawer` reuses.

**When to use:** forms, details, confirmations. For a panel that sits beside the
page content use [`Drawer`](../drawer/README.md).

## Files to copy

- `Modal.tsx`
- `modalScroll.ts` (also required by `drawer/Drawer.tsx`)
- `@/lib/utils` (`cn`) - `src/lib/utils.ts`
- Base tokens: `src/tokens/base.css` + the Tailwind preset (`--glass-*`, `--line-*`, `bg-glass`, `shadow-glass`)

## Dependencies

`react`, `react-dom`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { useState } from "react";
import { Modal } from "@/components/modal/Modal";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      {open && (
        <Modal
          title="Rename project"
          description="Owner: Alex Kim"
          onClose={() => setOpen(false)}
          footer={<button onClick={() => setOpen(false)}>Save</button>}
        >
          <input defaultValue="Website redesign" />
        </Modal>
      )}
    </>
  );
}
```

Mount it only while open (`{open && <Modal />}`): focus, scroll lock and
listeners are set up on mount and released on unmount.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | - | Also labels the dialog (`aria-labelledby`). |
| `description` | `ReactNode` | - | Line under the title. |
| `icon` | `ReactNode` | - | Left of the title (wrap it in your own tinted square). |
| `titleAction` | `ReactNode` | - | Next to the title (badge, counter). |
| `actions` | `ReactNode` | - | Header buttons, left of the close button. |
| `onClose` | `() => void` | - | Esc, backdrop click and the close button. |
| `footer` | `ReactNode` | - | Below a divider line. |
| `closeLabel` | `string` | `"Close"` | `aria-label` of the close button. |
| `children` | `ReactNode` | - | Body content. |

### modalScroll.ts

| Export | Use |
|---|---|
| `MODAL_FRAME_SCROLL` | On the rounded box: clips overflow, keeps the scrollbar off the corners. |
| `SCROLL_AREA` | On the inner child that actually scrolls. |
| `THIN_SCROLLBAR` | Thin scrollbar in the line color, for any scrolling region. |

## Keyboard and accessibility

- `role="dialog"`, `aria-modal="true"`, labelled by the title.
- Focus moves into the dialog on open, is trapped with `Tab` / `Shift+Tab`, and returns to the opener on close.
- `Esc` closes; if a popover inside is open (`aria-expanded="true"`), `Esc` closes only that popover.
- Page scroll is locked while open. Backdrop click closes.

## Preview

![desktop](./media/modal-desktop.png)
![mobile](./media/modal-mobile.png)
![animation](./media/modal.gif)
