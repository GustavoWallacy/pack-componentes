# Cards

Cards de vidro para dashboards: um **Card** base, um **KpiCard** com um mini gráfico de linha, um
**EmptyCard**, um **HighlightCard** (destaque de desempenho) e um wrapper **EditableCard** que faz o card
tremer no "modo de edição".

## Arquivos a copiar

- `Card.tsx` (necessário para `EmptyCard` e `HighlightCard`)
- `KpiCard.tsx`, `EmptyCard.tsx`, `HighlightCard.tsx`, `EditableCard.tsx` (escolha o que precisar)
- `KpiCard` e `HighlightCard` também precisam de `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts` e `src/lib/utils.ts`
- `src/tokens/base.css` e `src/theme/tailwind-preset.ts` (tokens de vidro, `p-card`, `kpi-num`, os keyframes `treme` do tremor)

## Dependências

`react`, `tailwindcss` (3), `lucide-react` (prop `icon` do `KpiCard`, lápis do `EditableCard`). Os arquivos de tooltip acrescentam `framer-motion`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { Card } from "@/components/cards/Card";
import { KpiCard } from "@/components/cards/KpiCard";

<Card title="Resumo semanal" action={<a href="/relatorios">Ver tudo</a>}>
  <p>Os pedidos subiram 12%.</p>
</Card>

<KpiCard label="Faturamento" value="R$ 18.420" change={{ value: 8.4, unit: "%" }} series={[12, 14, 18, 17, 22]} />
```

## Props

### Card
`title?: string` (rótulo em maiúsculas e monoespaçado no topo), `action?: ReactNode` (lado direito do cabeçalho), `className?`, `children`.

### KpiCard

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `label` | `string` | obrigatória | |
| `shortLabel` | `string` | | Rótulo usado abaixo de 950px quando o completo não cabe. |
| `value` | `string` | obrigatória | Já formatado. Valores longos encolhem no celular. |
| `suffix` | `string` | | Texto pequeno ao lado do número ("de 24"). |
| `change` | `{ value, unit: "%" \| "pp" \| "positions" } \| null` | | `positions` = movimento de posição no ranking. |
| `series` | `number[]` | | Mini gráfico ao lado do número; oculto se não houver espaço. |
| `detail` | `ReactNode` | | Uma linha curta abaixo. |
| `tone` | `"accent" \| "green" \| "red"` | `"accent"` | Cor do ícone e do mini gráfico. |
| `lowerIsBetter` | `boolean` | | A seta segue o número, e a cor se inverte (ex.: reembolsos). |
| `icon` | `LucideIcon` | | |

### EmptyCard
`title: string`, `message?: string` (padrão `"Sem dados para este período. Escolha outro card."`).

### HighlightCard
`title: string`, `person: { name, photo?, ringColor?, rank, value, detail } | null`, `empty?: string` (padrão `"Sem resultados neste período."`). Sem `photo`, desenha as iniciais. `ringColor` é uma cor de dado, como `"var(--series-1)"`.

### EditableCard
`editing: boolean`, `label: string`, `onEdit: () => void`, `wide?`, `index?` (varia o atraso da animação), `active?` (para de tremer), `editLabel?` (padrão `"Editar"`), `children`. Quando `editing` é false, renderiza `children` sem alterações.

## Teclado e acessibilidade

- O `EditableCard` sobrepõe um `<button>` real chamado "Editar <label>" (com anel de foco); o conteúdo interno não recebe cliques durante a edição. `prefers-reduced-motion` desliga o tremor.
- O movimento de posição do `KpiCard` tem um `aria-label` e um tooltip com o texto completo; as setas não são o único sinal (cor + sinal).
- A foto do `HighlightCard` é um SVG `role="img"` nomeado pela pessoa.

## Prévia

### Card

![desktop](./media/card-desktop.png)
![celular](./media/card-mobile.png)

### KpiCard

![desktop](./media/kpi-card-desktop.png)
![celular](./media/kpi-card-mobile.png)

### EmptyCard

![desktop](./media/empty-card-desktop.png)
![celular](./media/empty-card-mobile.png)

### HighlightCard

![desktop](./media/highlight-card-desktop.png)
![celular](./media/highlight-card-mobile.png)

### EditableCard

![desktop](./media/editable-card-desktop.png)
![celular](./media/editable-card-mobile.png)
![animação](./media/editable-card.gif)
