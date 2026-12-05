import { lazy, type ComponentType, type LazyExoticComponent } from "react";

// Showcase entries of the data package (tables, charts, cards, lists,
// progress, alerts, avatars). Same shape as the entries of ../registry.ts.
interface Entry {
  folder: string;
  name: string;
  demo: LazyExoticComponent<ComponentType>;
}

const e = (folder: string, name: string, demo: Entry["demo"]): Entry => ({ folder, name, demo });

export const dataEntries: Entry[] = [
  e("tables", "DataTable", lazy(() => import("../demos/tables/DataTable.demo"))),
  e("tables", "StatsTable", lazy(() => import("../demos/tables/StatsTable.demo"))),
  e("charts", "AreaChart", lazy(() => import("../demos/charts/AreaChart.demo"))),
  e("charts", "BarChart", lazy(() => import("../demos/charts/BarChart.demo"))),
  e("charts", "DonutChart", lazy(() => import("../demos/charts/DonutChart.demo"))),
  e("charts", "CalendarHeatmap", lazy(() => import("../demos/charts/CalendarHeatmap.demo"))),
  e("charts", "ChartTooltipBox", lazy(() => import("../demos/charts/ChartTooltipBox.demo"))),
  e("charts", "ChartTooltip", lazy(() => import("../demos/charts/ChartTooltip.demo"))),
  e("cards", "Card", lazy(() => import("../demos/cards/Card.demo"))),
  e("cards", "KpiCard", lazy(() => import("../demos/cards/KpiCard.demo"))),
  e("cards", "EmptyCard", lazy(() => import("../demos/cards/EmptyCard.demo"))),
  e("cards", "HighlightCard", lazy(() => import("../demos/cards/HighlightCard.demo"))),
  e("cards", "EditableCard", lazy(() => import("../demos/cards/EditableCard.demo"))),
  e("lists", "GroupedList", lazy(() => import("../demos/lists/GroupedList.demo"))),
  e("lists", "PendingList", lazy(() => import("../demos/lists/PendingList.demo"))),
  e("progress", "ProgressBar", lazy(() => import("../demos/progress/ProgressBar.demo"))),
  e("alerts", "HaloAlert", lazy(() => import("../demos/alerts/HaloAlert.demo"))),
  e("avatars", "TeamPresence", lazy(() => import("../demos/avatars/TeamPresence.demo"))),
  e("avatars", "OnlineCard", lazy(() => import("../demos/avatars/OnlineCard.demo"))),
];
