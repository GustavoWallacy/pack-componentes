import { lazy } from "react";
import type { RegistryEntry } from "../registry";

// Showcase entries of the "structure" package (modal, drawer, tooltip, filters,
// layout, type-picker, animations). Spread into `registry` in registry.ts.
export const structureEntries: RegistryEntry[] = [
  { folder: "modal", name: "Modal", demo: lazy(() => import("../demos/modal/Modal.demo")) },
  { folder: "drawer", name: "Drawer", demo: lazy(() => import("../demos/drawer/Drawer.demo")) },
  { folder: "tooltip", name: "Tooltip", demo: lazy(() => import("../demos/tooltip/Tooltip.demo")) },
  { folder: "tooltip", name: "RichTooltip", demo: lazy(() => import("../demos/tooltip/RichTooltip.demo")) },
  { folder: "tooltip", name: "AvatarTooltip", demo: lazy(() => import("../demos/tooltip/AvatarTooltip.demo")) },
  { folder: "filters", name: "FilterBar", demo: lazy(() => import("../demos/filters/FilterBar.demo")) },
  { folder: "layout", name: "AppShell", demo: lazy(() => import("../demos/layout/AppShell.demo")) },
  { folder: "layout", name: "Sidebar", demo: lazy(() => import("../demos/layout/Sidebar.demo")) },
  { folder: "layout", name: "SidebarItem", demo: lazy(() => import("../demos/layout/SidebarItem.demo")) },
  { folder: "layout", name: "Topbar", demo: lazy(() => import("../demos/layout/Topbar.demo")) },
  { folder: "layout", name: "UserMenu", demo: lazy(() => import("../demos/layout/UserMenu.demo")) },
  { folder: "layout", name: "Background", demo: lazy(() => import("../demos/layout/Background.demo")) },
  { folder: "type-picker", name: "TypePicker", demo: lazy(() => import("../demos/type-picker/TypePicker.demo")) },
  { folder: "animations", name: "enterAnimation", demo: lazy(() => import("../demos/animations/enterAnimation.demo")) },
];
