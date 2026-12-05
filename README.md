# pack-componentes

Componentes mais utilizados nos meus projetos.

A pack of React + Tailwind components with a glass-effect look, meant to be
**copied and pasted** into your project (shadcn style): every folder has the
code, a README with usage and props, and screenshots. No npm package to install.

## How it works (copy-paste model)

1. Set up the shared base once (see prerequisites).
2. Open a component folder under `src/components/<folder>/`.
3. Copy the files listed in that folder's README into your project, install the
   listed dependencies, and import the component. Imports between components use
   the `@/components/<folder>/<Name>` alias (`@` -> `src`).

## Prerequisites

- React 18, TypeScript, Tailwind CSS **3.4** (not 4).
- The Tailwind preset: copy `src/theme/tailwind-preset.ts` and use it in
  `tailwind.config.ts`:

  ```ts
  import preset from "./src/theme/tailwind-preset";
  export default { presets: [preset], content: ["./src/**/*.{ts,tsx}"] };
  ```

- The tokens: import `src/tokens/base.css` once (light by default, add the
  `dark` class to `<html>` for dark mode).
- `cn()` helper: `src/lib/utils.ts` (needs `clsx` and `tailwind-merge`).
- Path alias `@/*` -> `src/*` in `tsconfig.json` and your bundler.

## Components

| Folder | What is inside |
|---|---|
| [`buttons/`](src/components/buttons/README.md) | Button, IconButton, ToggleButton |
| [`switch/`](src/components/switch/README.md) | Switch |
| [`dropdown/`](src/components/dropdown/README.md) | Select, FilterSelect, Popover and helpers |
| [`date-time/`](src/components/date-time/README.md) | DatePicker, DateRangePicker, TimePicker, TimeWheel |
| [`number-input/`](src/components/number-input/README.md) | NumberInput |
| [`tables/`](src/components/tables/README.md) | DataTable, StatsTable |
| [`charts/`](src/components/charts/README.md) | AreaChart, BarChart, DonutChart, CalendarHeatmap, tooltips |
| [`cards/`](src/components/cards/README.md) | Card, KpiCard, EmptyCard, HighlightCard, EditableCard |
| [`tooltip/`](src/components/tooltip/README.md) | Tooltip, RichTooltip, AvatarTooltip |
| [`modal/`](src/components/modal/README.md) | Modal |
| [`drawer/`](src/components/drawer/README.md) | Drawer |
| [`tabs/`](src/components/tabs/README.md) | Tabs |
| [`badges/`](src/components/badges/README.md) | Pill, HeatPill, FilterChip, CounterChip |
| [`filters/`](src/components/filters/README.md) | FilterBar |
| [`lists/`](src/components/lists/README.md) | GroupedList, PendingList |
| [`progress/`](src/components/progress/README.md) | ProgressBar |
| [`alerts/`](src/components/alerts/README.md) | HaloAlert |
| [`avatars/`](src/components/avatars/README.md) | TeamPresence, OnlineCard |
| [`layout/`](src/components/layout/README.md) | AppShell, Sidebar, Topbar, UserMenu, Background |
| [`type-picker/`](src/components/type-picker/README.md) | TypePicker |
| [`animations/`](src/components/animations/README.md) | Enter animation presets |
| [`glass/`](src/components/glass/README.md) | LiquidGlassFilter, liquid-glass material and tint themes |

Some folders may not exist yet while the pack is being assembled.

## Font

The type stack is `"Geomatrix", "Inter", system-ui, sans-serif`. **Geomatrix is
not included** (its license does not allow redistribution). Install it yourself
if you want it ([New Alenia on Creative Fabrica](https://www.creativefabrica.com/product/new-alenia/))
and register it with your own `@font-face`; otherwise the stack falls back to
Inter, which you can load from Google Fonts (see `index.html`).

## Run the showcase

```bash
npm install
npm run dev        # Vite showcase: one route per component, #/<folder>/<Name>
npm run build      # typecheck + production build
```

Add a showcase entry in `src/showcase/registry.ts` (instructions at the top of
that file).

## Generate media

`npm run capture` runs `scripts/capture.mjs` (Playwright): desktop and mobile
screenshots of every showcase route, plus GIFs for animated components, saved
to each component's `media/` folder. It starts the showcase itself (port 5199);
install the browser once with `npx playwright install chromium`.

- `npm run capture buttons` generates only one folder (the folder name follows `capture`).
- The GIFs are generated without ffmpeg: Playwright frames are encoded in
  JavaScript with `gifenc`, 2.5 s at 10 fps.

## License

[MIT](LICENSE) (c) 2026 Gustavo Wallacy
