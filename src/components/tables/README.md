# Tabelas

Dois componentes de tabela para dados densos: um **DataTable** responsivo (tabela de verdade no desktop,
um cartão por linha no celular) e um **StatsTable** (duas listas empilhadas "rótulo x número" com filtro
cruzado).

## Quando usar

- `DataTable`: rankings, listas de pedidos, qualquer lista em que cada linha tem as mesmas poucas colunas.
- `StatsTable`: dois detalhamentos dos mesmos dados (ex.: pedidos por região e por canal) em que escolher uma linha em um deles fatia o outro.

## Arquivos a copiar

- `DataTable.tsx`
- `StatsTable.tsx`, mais a pasta de tooltip que ele usa: `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts`
- `src/lib/utils.ts` (`cn`, usado pelos arquivos de tooltip)
- `src/tokens/base.css` e `src/theme/tailwind-preset.ts` (classes como `label-micro`, `mono`, `bg-acento-soft`, `h-linha`)

## Dependências

`react`, `tailwindcss` (3). O `StatsTable` também puxa o que o tooltip precisa: `framer-motion`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { DataTable, type DataTableColumn } from "@/components/tables/DataTable";

type Order = { id: string; customer: string; total: number };

const columns: DataTableColumn<Order>[] = [
  { key: "customer", label: "Cliente", render: (o) => o.customer },
  { key: "total", label: "Total", numeric: true, render: (o) => `R$ ${o.total}` },
];

<DataTable columns={columns} rows={orders} rowKey={(o) => o.id} onRowClick={(o) => open(o.id)} />;
```

```tsx
import { StatsTable } from "@/components/tables/StatsTable";

<StatsTable sections={[regionSection, channelSection]} onSelect={(section, key) => setFilter(section, key)} />;
```

## Props

### DataTable

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `columns` | `DataTableColumn<T>[]` | obrigatória | `{ key, label, numeric?, text?, hideOnMobile?, render }`. A primeira coluna é o título do cartão no celular. |
| `rows` | `T[]` | obrigatória | |
| `rowKey` | `(row) => string` | obrigatória | |
| `empty` | `string` | `"Sem dados para este período."` | Mostrado quando `rows` está vazio. |
| `onRowClick` | `(row, event) => void` | | Torna as linhas clicáveis. Ctrl/Cmd ficam no evento. Linhas são focáveis por teclado (Enter/Espaço acionam). |
| `selected` | `string[]` | `[]` | Chaves das linhas destacadas; as outras ficam esmaecidas. |
| `attention` | `(row) => boolean` | | A linha ganha uma faixa âmbar à esquerda. |
| `maxHeight` | `string` | `""` | Classe literal do Tailwind (ex.: `"max-h-96"`): rolagem + cabeçalho fixo. |
| `mobile` | `"card" \| "row"` | `"card"` | Abaixo de 950px: um cartão por linha, ou a própria tabela com linhas de 40px (oculta as colunas `hideOnMobile`). |

### StatsTable

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `sections` | `[StatsTableSection, StatsTableSection]` | obrigatória | `{ id, title, valueLabel, rows: {key,label,value}[], total, selected }`. |
| `onSelect` | `(section, key \| null) => void` | obrigatória | Clicar de novo na linha selecionada envia `null`. Você recalcula a outra seção. |
| `formatValue` | `(n) => string` | número em pt-BR | |
| `totalLabel` | `string` | `"Total"` | |
| `filterNotice` | `string` | `"Filtrando pelas linhas destacadas."` | |
| `clearLabel` | `string` | `"Limpar"` | |

## Teclado e acessibilidade

- As linhas clicáveis do desktop definem `aria-selected`; os cartões do celular são `<button>` reais com `aria-pressed` e anel de foco visível.
- As linhas do `StatsTable` são botões com `aria-pressed`; cada seção é um `role="group"` nomeado pelo seu título.
- As barras de rolagem ficam ocultas, mas a rolagem funciona com roda, toque e teclado.

## Prévia

### DataTable

![desktop](./media/data-table-desktop.png)
![celular](./media/data-table-mobile.png)

### StatsTable

![desktop](./media/stats-table-desktop.png)
![celular](./media/stats-table-mobile.png)
