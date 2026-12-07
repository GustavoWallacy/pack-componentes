# pack-componentes

Componentes mais utilizados nos meus projetos.

Um pacote de componentes React + Tailwind com visual de efeito vidro (glass), feito para ser
**copiado e colado** no seu projeto (estilo shadcn): cada pasta tem o código, um README com uso e props,
e capturas de tela. Não há pacote npm para instalar.

## Como funciona (modelo copiar e colar)

1. Configure a base compartilhada uma vez (veja os pré-requisitos).
2. Abra uma pasta de componente em `src/components/<pasta>/`.
3. Copie os arquivos listados no README dessa pasta para o seu projeto, instale as dependências listadas
   e importe o componente. Os imports entre componentes usam o alias `@/components/<pasta>/<Nome>`
   (`@` -> `src`).

## Pré-requisitos

- React 18, TypeScript, Tailwind CSS **3.4** (não 4).
- O preset do Tailwind: copie `src/theme/tailwind-preset.ts` e use-o em `tailwind.config.ts`:

  ```ts
  import preset from "./src/theme/tailwind-preset";
  export default { presets: [preset], content: ["./src/**/*.{ts,tsx}"] };
  ```

- Os tokens: importe `src/tokens/base.css` uma vez (claro por padrão; adicione a classe `dark` ao
  `<html>` para o modo escuro).
- Helper `cn()`: `src/lib/utils.ts` (precisa de `clsx` e `tailwind-merge`).
- Alias de caminho `@/*` -> `src/*` no `tsconfig.json` e no seu bundler.

## Componentes

| Pasta | O que tem dentro |
|---|---|
| [`buttons/`](src/components/buttons/README.md) | Button, IconButton, ToggleButton |
| [`switch/`](src/components/switch/README.md) | Switch |
| [`dropdown/`](src/components/dropdown/README.md) | Select, FilterSelect, Popover e auxiliares |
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
| [`animations/`](src/components/animations/README.md) | Predefinições de animação de entrada |
| [`glass/`](src/components/glass/README.md) | LiquidGlassFilter, material liquid-glass e temas de tom |

Algumas pastas podem ainda não existir enquanto o pacote está sendo montado.

## Fonte

A pilha tipográfica é `"Geomatrix", "Inter", system-ui, sans-serif`. **A Geomatrix não vem incluída**
(a licença dela não permite redistribuição). Instale-a por conta própria, se quiser
([New Alenia no Creative Fabrica](https://www.creativefabrica.com/product/new-alenia/)), e registre-a
com o seu próprio `@font-face`. Caso contrário, a pilha cai para a Inter, que você pode carregar do
Google Fonts (veja `index.html`).

## Rodar a vitrine

```bash
npm install
npm run dev        # vitrine em Vite: uma rota por componente, #/<pasta>/<Nome>
npm run build      # typecheck + build de produção
```

Adicione uma entrada na vitrine em `src/showcase/registry.ts` (instruções no topo desse arquivo).

- `node scripts/smoke.mjs [pasta]` percorre todas as demos da vitrine procurando erros de runtime e
  rolagem horizontal. Precisa do `npm run dev` rodando na porta 5173 (ou aponte outra URL em `SMOKE_URL`). Com `[pasta]`, verifica só essa pasta.

## Gerar mídia

`npm run capture` roda o `scripts/capture.mjs` (Playwright): capturas de tela de desktop e celular de
cada rota da vitrine, além de GIFs para os componentes animados, salvos na pasta `media/` de cada
componente. Ele sobe a própria vitrine (porta 5199); instale o navegador uma vez com
`npx playwright install chromium`.

- `npm run capture buttons` gera só uma pasta (o nome da pasta segue o `capture`).
- Os GIFs são gerados sem ffmpeg: os quadros do Playwright são codificados em JavaScript com `gifenc`,
  2,5 s a 10 fps.

## Licença

[MIT](LICENSE) (c) 2026 Gustavo Wallacy
