# Alerts

**HaloAlert**: a critical alert in the center of the screen, based on the
"Halo Notification" idea from 21st.dev (@cult-ui): color blobs drifting under
the border, a glow running around it and text that appears letter by letter.
It does not block the page (the veil lets clicks through) and does not close
by itself: whoever renders it decides how long it stays.

## Files to copy

- `HaloAlert.tsx`
- `src/tokens/base.css` (`--semantic-down`, `--series-4`, `--surface-*`, `--line-2`)

## Dependencies

`react`, `react-dom`, `framer-motion`, `lucide-react` (type only), `tailwindcss` (3).

## Usage

```tsx
import { AlertTriangle } from "lucide-react";
import { HaloAlert } from "@/components/alerts/HaloAlert";

{show && <HaloAlert icon={AlertTriangle} title="Traffic spike detected" text="Requests are 4x above normal." />}
```

## Props

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` | Appears letter by letter. |
| `text` | `string` | Appears letter by letter, slightly delayed. |
| `icon` | `LucideIcon` | Shown in the alert color. |

## Accessibility

Rendered through a portal with `role="alert"`; screen readers read the whole sentence from a hidden copy while the animated letters are `aria-hidden`. With "reduce motion" on, the blobs and the border glow are disabled and the text shows at once.

## Preview

### HaloAlert

![desktop](./media/halo-alert-desktop.png)
![mobile](./media/halo-alert-mobile.png)
![animation](./media/halo-alert.gif)
