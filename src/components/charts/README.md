# Gráficos

Gráficos com o mesmo visual, o mesmo tooltip e o mesmo formato de eixo:

- **AreaChart** (Recharts): área com gradiente, camadas empilhadas opcionais, linha do período anterior, linha de média, seleção por clique.
- **BarChart** (SVG puro, sem biblioteca de gráficos): barras horizontais ou verticais, linha do período anterior em curva suave (traço único), slider de teclado, cores por barra, agrupa a cauda em "Outros".
- **DonutChart** (Recharts): anel com número no centro e uma legenda sempre visível, ou uma "pizza" grossa com a % no anel.
- **CalendarHeatmap**: calendário de atividade com um resumo de sequências.
- **ChartTooltipBox** / **ChartTooltip**: o conteúdo compartilhado do tooltip, e uma versão em portal que segue o ponteiro (use como `content` de um `<Tooltip>` do Recharts).
- Auxiliares: `chartAxis.ts` (marcas do eixo, `abbreviateAxis`, ajuste de rótulos) e `groupOthers.ts` (limites de partes).

## Arquivos a copiar

| Para | Copie |
|---|---|
| qualquer gráfico | `ChartTooltipBox.tsx`, `ChartTooltip.tsx`, `chartAxis.ts`, `tooltip/tooltipStyles.ts`, `animations/enterAnimation.ts`, `src/lib/utils.ts` |
| `AreaChart` | `AreaChart.tsx` |
| `BarChart` | `BarChart.tsx`, `groupOthers.ts`, `AreaChart.tsx` (só tipo: `ChartClickEvent`), `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx` |
| `DonutChart` | `DonutChart.tsx`, `groupOthers.ts`, `AreaChart.tsx` (só tipo) |
| `CalendarHeatmap` | `CalendarHeatmap.tsx` (sem outras importações) |

Copie também `src/tokens/base.css` e `src/theme/tailwind-preset.ts` (tokens de série `--series-1..6`, de vidro e de tooltip).

## Dependências

`react`, `react-dom`, `recharts` (Area e Donut), `framer-motion` (arquivos de tooltip), `clsx`,
`tailwind-merge`, `tailwindcss` (3). `BarChart` e `CalendarHeatmap` não usam biblioteca de gráficos.

## Uso

```tsx
import { AreaChart } from "@/components/charts/AreaChart";
import { useAnimateOnEnter } from "@/components/animations/enterAnimation";

const animate = useAnimateOnEnter();
<AreaChart points={[{ label: "01/10", value: 420 }, { label: "02/10", value: 515 }]} seriesName="Vendas" animate={animate} showAverage />;
```

```tsx
<BarChart bars={[{ key: "web", label: "Web", value: 42 }]} label="Pedidos" orientation="vertical" />
<DonutChart slices={[{ key: "paid", label: "Pago", value: 134, tone: "green" }]} center={{ value: "66,7%", label: "Pago" }} />
<CalendarHeatmap days={[{ date: "2026-12-04", value: 3 }]} until="2026-12-05" unit={["tarefa", "tarefas"]} label="Tarefas por dia" />
```

## Props

### AreaChart

| Prop | Tipo | Observação |
|---|---|---|
| `points` | `{ label, value, values?, tooltipTitle?, key? }[]` | `values` = valores por camada quando `layers` está definida. |
| `seriesName` | `string` | Nome no tooltip. |
| `formatValue`, `formatAxis` | `(n) => string` | O eixo usa abreviação por padrão (`12 mil`, `1,5 mi`). |
| `onPointClick` | `(point, event) => void` | Ctrl/Cmd no evento = adicionar à seleção. |
| `selected` | `string[]` | Chaves dos pontos escolhidos. |
| `showAverage` | `boolean` | Linha tracejada de média; o tooltip mostra a diferença para a média. |
| `layers` | `{ key, name, color }[]` | Áreas empilhadas com legenda. |
| `comparison` | `{ name, values: number[] }` | Período anterior, alinhado por índice. |
| `animate` | `boolean` | Padrão `true`. |
| `averageLabel`, `vsAverageLabel` | `string` | Substituições de texto (padrões `"Média"`, `"vs média"`). |
| `empty` | `string` | Texto sem dados. Padrão `"Sem dados para este período."`. |

### BarChart

| Prop | Tipo | Observação |
|---|---|---|
| `bars` | `{ key, label, value, fill? }[]` | `fill` é uma cor de dado por barra. |
| `label` | `string` | Nome da série (linha do tooltip e leitores de tela). |
| `orientation` | `"horizontal" \| "vertical"` | Padrão horizontal; a horizontal agrupa em 8 partes (7 + Outros). |
| `color` | `"accent" \| "blue" \| "green" \| "red"` | |
| `showValues`, `format`, `formatAxis`, `initialIndex` | | Valores na ponta; formatadores; barra inicial para o teclado. |
| `comparison` | `{ label, values }` | Só vertical: período anterior como uma linha contínua em curva suave. No toque, o tooltip permanece até tocar fora. |
| `onBarClick`, `selected` | | Filtro cruzado; barras não selecionadas ficam esmaecidas. |
| `othersLabel`, `empty` | `string` | Substituições de texto (padrões `"Outros"`, `"Sem dados para este período."`). |

O tooltip segue o mouse e fica sempre dentro da tela. Entre barras, ele só desliza pelo teclado.

### DonutChart

| Prop | Tipo | Observação |
|---|---|---|
| `slices` | `{ key, label, value, tone?, fill?, details? }[]` | `tone`: `green \| blue \| amber \| red \| neutral`; `fill` (cor de dado) tem precedência. Agrupa em 6 partes. |
| `center`, `footer`, `empty` | | Número central `{ value, label }`, uma linha abaixo, texto vazio. |
| `formatValue`, `valueLabel`, `shareLabel`, `othersLabel` | | Formatação e substituições de texto (padrões `"Valor"`, `"Participação"`, `"Outros"`). |
| `onSliceClick`, `selected` | | Clique na fatia ou na linha da legenda. |
| `showPercent` | `boolean` | Coluna de % na legenda (padrão `true`). |
| `percentOnRing` | `boolean` | Anel grosso com a % escrita nele. |
| `maxParts` | `number` | Padrão 6; acima disso a legenda encolhe. |
| `animate` | `boolean` | |

A % só aparece nas fatias com 5% ou mais (no anel e na legenda); a legenda usa formatação pt-BR.

### CalendarHeatmap

| Prop | Tipo | Observação |
|---|---|---|
| `days` | `{ date: "yyyy-MM-dd", value, detail? }[]` | |
| `until`, `count` | `string`, `number` | Último dia mostrado e quantos dias (padrão 182). |
| `unit` | `[singular, plural]` | |
| `label` | `string` | Nome acessível do grupo. |
| `extras` | `{ label, value }[]` | Números extras no resumo (cabem até 2). |
| `locale`, `labels` | | Padrão `"pt-BR"`. Os textos padrão são em português (ex.: "Dias ativos", "Maior sequência", "Melhor dia"). |

### ChartTooltipBox / ChartTooltip

`title`, `color` opcional (ponto da fatia + título em maiúsculas), `lines: { label, value, color?, delta?: { text, positive } }[]`. `ChartTooltip` acrescenta `active` (do Recharts) e renderiza a caixa em portal seguindo o ponteiro.

## Teclado e acessibilidade

- `BarChart` é um `role="slider"`: as setas movem entre as barras, Home/End pulam, Enter/Espaço clicam; o leitor de tela fala cada rótulo e valor.
- As células do `CalendarHeatmap` são botões com `aria-label` completo; as setas andam por dia e por semana; o dia focado é repetido em uma região ao vivo.
- As linhas da legenda do donut são botões quando clicáveis. Cores nunca carregam sentido sozinhas: rótulos, valores e tooltips repetem a informação.

## Prévia

### AreaChart

![desktop](./media/area-chart-desktop.png)
![celular](./media/area-chart-mobile.png)
![animação](./media/area-chart.gif)

### BarChart

![desktop](./media/bar-chart-desktop.png)
![celular](./media/bar-chart-mobile.png)
![animação](./media/bar-chart.gif)

### DonutChart

![desktop](./media/donut-chart-desktop.png)
![celular](./media/donut-chart-mobile.png)
![animação](./media/donut-chart.gif)

### CalendarHeatmap

![desktop](./media/calendar-heatmap-desktop.png)
![celular](./media/calendar-heatmap-mobile.png)

### ChartTooltipBox

![desktop](./media/chart-tooltip-box-desktop.png)
![celular](./media/chart-tooltip-box-mobile.png)

### ChartTooltip

![desktop](./media/chart-tooltip-desktop.png)
![celular](./media/chart-tooltip-mobile.png)
