import { lazy, type ComponentType, type LazyExoticComponent } from "react";

// Showcase registry: one entry per component, in sidebar order.
//
// To add a component:
//   1. Create the demo at src/showcase/demos/<folder>/<Name>.demo.tsx with a
//      default export (neutral, fictional data only).
//   2. Append { folder, name, demo: lazy(() => import("./demos/<folder>/<Name>.demo")) }
//      to `registry` below. `folder` is the folder under src/components, `name`
//      the component name; the route is #/<folder>/<Name>.
export interface RegistryEntry {
  folder: string;
  name: string;
  demo: LazyExoticComponent<ComponentType>;
}

import { controlsEntries } from "./registry/controls";
import { dataEntries } from "./registry/data";
import { structureEntries } from "./registry/structure";

export const registry: RegistryEntry[] = [
  ...controlsEntries,
  ...dataEntries,
  ...structureEntries,
  {
    folder: "glass",
    name: "LiquidGlassFilter",
    demo: lazy(() => import("./demos/glass/LiquidGlassFilter.demo")),
  },
];
