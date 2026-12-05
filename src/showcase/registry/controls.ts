import { lazy } from "react";
import type { RegistryEntry } from "../registry";

// Showcase entries of the "controls" package (same shape as registry.ts).
// The orchestrator merges this array into the main registry.
export const controlsEntries: RegistryEntry[] = [
  { folder: "buttons", name: "Button", demo: lazy(() => import("../demos/buttons/Button.demo")) },
  { folder: "buttons", name: "IconButton", demo: lazy(() => import("../demos/buttons/IconButton.demo")) },
  { folder: "buttons", name: "ToggleButton", demo: lazy(() => import("../demos/buttons/ToggleButton.demo")) },
  { folder: "switch", name: "Switch", demo: lazy(() => import("../demos/switch/Switch.demo")) },
  { folder: "dropdown", name: "Select", demo: lazy(() => import("../demos/dropdown/Select.demo")) },
  { folder: "dropdown", name: "FilterSelect", demo: lazy(() => import("../demos/dropdown/FilterSelect.demo")) },
  { folder: "dropdown", name: "Popover", demo: lazy(() => import("../demos/dropdown/Popover.demo")) },
  { folder: "dropdown", name: "ScrollIntoView", demo: lazy(() => import("../demos/dropdown/ScrollIntoView.demo")) },
  { folder: "date-time", name: "DatePicker", demo: lazy(() => import("../demos/date-time/DatePicker.demo")) },
  { folder: "date-time", name: "DateRangePicker", demo: lazy(() => import("../demos/date-time/DateRangePicker.demo")) },
  { folder: "date-time", name: "TimePicker", demo: lazy(() => import("../demos/date-time/TimePicker.demo")) },
  { folder: "date-time", name: "TimeWheel", demo: lazy(() => import("../demos/date-time/TimeWheel.demo")) },
  { folder: "number-input", name: "NumberInput", demo: lazy(() => import("../demos/number-input/NumberInput.demo")) },
  { folder: "badges", name: "Pill", demo: lazy(() => import("../demos/badges/Pill.demo")) },
  { folder: "badges", name: "HeatPill", demo: lazy(() => import("../demos/badges/HeatPill.demo")) },
  { folder: "badges", name: "FilterChip", demo: lazy(() => import("../demos/badges/FilterChip.demo")) },
  { folder: "badges", name: "CounterChip", demo: lazy(() => import("../demos/badges/CounterChip.demo")) },
  { folder: "tabs", name: "Tabs", demo: lazy(() => import("../demos/tabs/Tabs.demo")) },
];
