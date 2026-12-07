# FilterBar

Uma lista de filtros, duas apresentações. A página passa a lista uma vez; no desktop ela vira uma linha de
botões com popovers flutuantes (período, seleção única/múltipla, liga/desliga, limpar), e no celular
(< 950px) um único botão "Filtros" com um badge dos filtros ativos, que abre uma folha inferior com as
mesmas entradas. Adicionar um filtro é adicionar um item à lista.

No celular, a folha trava a rolagem do fundo, prende o foco dentro dela e desliza ao abrir e fechar.

## Arquivos a copiar

- `FilterBar.tsx`
- De outras pastas do pacote (mantenha os mesmos caminhos, ou ajuste os imports):
  - `date-time/DateRangePicker.tsx` (`DateRangePicker`, `DateRangePanel`) e `date-time/dateRange.ts` (+ o que eles importam)
  - `dropdown/FilterSelect.tsx` (`FilterSelect`, `FilterSelectPanel`, `Selection`), `dropdown/filterList.ts` e o que eles importam (`Popover`, `dropdownAnimation.ts`)
  - `switch/Switch.tsx`
  - `tooltip/Tooltip.tsx` (+ `TooltipBase.tsx`, `tooltipStyles.ts`)
- `@/lib/utils` (`cn`)
- Tokens base + preset do Tailwind

## Dependências

`react`, `react-dom`, `lucide-react`, `clsx`, `tailwind-merge`, mais as dependências npm dos arquivos
acima (`date-fns`, `framer-motion`, `@radix-ui/react-tooltip`).

## Uso

```tsx
import { FilterBar, type FilterBarItem } from "@/components/filters/FilterBar";

const filters: FilterBarItem[] = [
  { type: "dateRange", id: "range", value: range, onChange: setRange,
    presets, defaultValue: DEFAULT_RANGE, today: "2026-12-05" },
  { type: "list", id: "status", label: "Status", options, value: status, onChange: setStatus },
  { type: "list", id: "projects", label: "Projetos", options, multiple: true, value: projects, onChange: setProjects },
  { type: "toggle", id: "mine", label: "Só os meus", value: mine, onChange: setMine, tooltip: "Mostrar só os meus itens" },
];

<FilterBar filters={filters} onReset={resetAll} />
```

## Props

| Prop | Tipo | Observação |
|---|---|---|
| `filters` | `FilterBarItem[]` | A lista única de filtros. |
| `onReset` | `() => void` | Volta tudo ao padrão da página. |
| `labels` | `Partial<FilterBarLabels>` | Substitui textos visíveis e aria-labels (`filters`, `dateRange`, `reset`, `resetTooltip`, `close`, `closeFilters`, `showResults`, `all`, `chosen(n)`). Padrões em pt-BR: "Filtros", "Período", "Limpar", "Fechar", "Fechar filtros", "Mostrar resultados", "Todos". |

**Itens de filtro** (discriminados por `type`):

| `type` | Campos |
|---|---|
| `"dateRange"` | `id`, `value`, `onChange`, `presets`, `defaultValue` (um valor igual a ele conta como inativo), `today` (ISO `yyyy-MM-dd`). |
| `"list"` | `id`, `icon?`, `width?` (`"w-56" \| "w-64" \| "w-72"`), mais um `Selection` do `FilterSelect`: `label`, `options`, e `multiple: true` + `value: string[]` ou um `value: string \| null` único. |
| `"toggle"` | `id`, `label`, `icon?`, `value`, `onChange`, `tooltip?`. |

Contagem de ativos (badge no celular): um intervalo de datas diferente de `defaultValue`, cada `toggle`
ligado e cada lista com algo escolhido.

## Teclado e acessibilidade

- Os botões são `<button>` reais com anéis de foco; o toggle usa `aria-pressed`.
- A folha do celular é `role="dialog"` + `aria-modal`, fecha com `Esc` ou clique no fundo.
- As seções da folha são botões de disclosure (`aria-expanded`), uma aberta por vez.
- Abaixo de 1366px, os botões do desktop escondem o texto e mantêm o ícone (com `aria-label`).

## Prévia

![desktop](./media/filter-bar-desktop.png)
![celular](./media/filter-bar-mobile.png)
