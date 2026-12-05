# Layout

The application shell: **AppShell** composes a **Background**, a **Sidebar**
(made of **SidebarItem**s), a **Topbar** and a scrolling content area, with an
optional **UserMenu** in the Topbar. `navigation.ts` holds the menu data types
and two helpers.

Behavior:

- Desktop: the sidebar is a 56px icon rail that opens to 220px on hover or
  keyboard focus, floating OVER the content (nothing reflows); names fade in place.
- Phones (< 950px): the Topbar shows a menu button that opens the sidebar as a drawer.
- The active item is drawn as a cutout of the page background with concave
  corners joining the sidebar's right border.
- The Topbar sits inside the scrolling area: transparent at rest, glass once the
  content scrolls. Sticky content in your pages should use `top-16`.

## Files to copy

- `AppShell.tsx`, `Sidebar.tsx`, `SidebarItem.tsx`, `Topbar.tsx`, `Background.tsx`, `navigation.ts`
- `UserMenu.tsx` (optional)
- From other folders: `buttons/IconButton.tsx` (Topbar), `glass/LiquidGlassFilter.tsx` (AppShell),
  `dropdown/dropdownAnimation.ts` (UserMenu)
- `@/lib/utils` (`cn`)
- Base tokens (`--sidebar-*`, `--line-*`, `bg-canvas`, `bg-tam-canvas`, `rounded-nav`, `rounded-recorte`, `w-sidebar`) + Tailwind preset

## Dependencies

`react`, `react-dom`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`.

## Usage

```tsx
import { LayoutDashboard, FolderKanban, BarChart3, Settings } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { UserMenu } from "@/components/layout/UserMenu";
import type { NavSection, NavItem } from "@/components/layout/navigation";

const sections: NavSection[] = [
  { items: [
    { id: "dashboard", title: "Dashboard", icon: LayoutDashboard },
    { id: "projects", title: "Projects", icon: FolderKanban, count: 3 },
    { id: "reports", title: "Reports", icon: BarChart3, dot: true },
  ] },
];
const footerItems: NavItem[] = [{ id: "settings", title: "Settings", icon: Settings }];

<AppShell
  sections={sections}
  footerItems={footerItems}
  active={route}
  onNavigate={navigate}
  brandTitle="Acme"
  logo={<img src="/logo.svg" alt="" className="h-7 w-7" />}
  topbarRight={<UserMenu name="Alex Kim" role="Admin" onSignOut={signOut} />}
>
  {page}
</AppShell>
```

Filter `sections` by your own permissions before passing them; the components only draw the list.

## navigation.ts

| Export | Notes |
|---|---|
| `NavItem` | `{ id, title, icon, count?, dot?, warning?, subitems? }`. `count` = counter badge, `dot` = "new" dot, `warning` = amber triangle, `subitems` = one-level group. |
| `NavSection` | `{ title?, items }`. No title = a divider between sections. |
| `hasSignal(item)` | True if the item has a count, dot or warning. |
| `pathOfItem(sections, id)` | `["Group", "Item"]` breadcrumb for the active id. |

## Props

**AppShell**

| Prop | Type | Notes |
|---|---|---|
| `sections` | `NavSection[]` | |
| `footerItems` | `NavItem[]` | Fixed items at the sidebar foot. |
| `active` | `string` | Active item id. |
| `onNavigate` | `(id: string) => void` | |
| `version` | `string` | Shown under the footer items. |
| `path` | `string[]` | Overrides the breadcrumb (default: derived from `active`). |
| `topbarRight` | `ReactNode` | Bell, `UserMenu`... |
| `logo` / `brandTitle` / `brandSubtitle` | `ReactNode` / `string` / `string` | Brand header of the sidebar (no brand is bundled; a neutral "A" placeholder renders without `logo`). |
| `contained` | `boolean` | Fill the parent (`h-full`) instead of the viewport (`h-dvh`). |
| `className` | `string` | |

**Sidebar**: `sections`, `footerItems`, `active`, `onSelect`, `version`, `onClose` (present = drawer mode), `logo`, `brandTitle`, `brandSubtitle`, `navLabel` ("Main navigation"), `closeLabel` ("Close menu"), `className`.

**SidebarItem**: `item`, `active`, `onSelect`, `collapsed`, `touch`, `level`.

**Topbar**: `path`, `scrolled`, `onOpenDrawer`, `children` (right side), `menuLabel` ("Open menu"), `breadcrumbLabel` ("You are here").

**UserMenu**: `name`, `role`, `email?`, `onSignOut`, `signOutLabel` ("Sign out"), `accountLabel`.

**Background**: no props.

## Keyboard and accessibility

- Sidebar opens on focus-within and closes when focus leaves; items are buttons (`aria-current="page"` on the active one, `aria-expanded` on groups, `aria-label` on the rail).
- `<nav aria-label>` for the menu and for the breadcrumb (`aria-current="page"` on the last part).
- `Esc` closes the phone drawer and the user menu (`role="menu"`, `aria-haspopup`, `aria-expanded`).
- Width animation respects `prefers-reduced-motion`.

## Preview

### AppShell
![desktop](./media/app-shell-desktop.png)
![mobile](./media/app-shell-mobile.png)

### Sidebar
![desktop](./media/sidebar-desktop.png)
![mobile](./media/sidebar-mobile.png)

### SidebarItem
![desktop](./media/sidebar-item-desktop.png)
![mobile](./media/sidebar-item-mobile.png)

### Topbar
![desktop](./media/topbar-desktop.png)
![mobile](./media/topbar-mobile.png)

### UserMenu
![desktop](./media/user-menu-desktop.png)
![mobile](./media/user-menu-mobile.png)
![animation](./media/user-menu.gif)

### Background
![desktop](./media/background-desktop.png)
![mobile](./media/background-mobile.png)
