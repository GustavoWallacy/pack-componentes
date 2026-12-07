# Badges

Elementos pequenos de status e filtro: `Pill` (pílula de status com um ponto), `HeatPill` (valor colorido
para tabelas de ranking), `FilterChip` (chip removível de filtro ativo) e `CounterChip` (chip de barra de
ferramentas com um ou mais contadores ao vivo). `chipStyles.ts` guarda as formas e tons compartilhados
dos chips.

## Quando usar

- `Pill`: um status ou tag com ponto, ícone e dica opcionais.
- `HeatPill`: um valor em tabela que deve parecer bom/ruim de relance.
- `FilterChip`: mostra os filtros aplicados sob uma barra de filtros; clique para remover.
- `CounterChip`: números compactos em uma barra de ferramentas; opcionalmente um botão que abre uma caixa.

## Arquivos a copiar

- `Pill.tsx`, `HeatPill.tsx`, `FilterChip.tsx`, `CounterChip.tsx`, `chipStyles.ts`
- `@/components/tooltip/Tooltip.tsx` (usado por `Pill` e `FilterChip`; veja a pasta tooltip)
- `src/theme/tailwind-preset.ts` e `src/tokens/base.css`

`@/lib/utils` não é necessário aqui. `ToggleButton` (pasta buttons) também importa `chipStyles.ts`.

## Dependências npm

`react`, `lucide-react`, `@radix-ui/react-tooltip` (através do `Tooltip`).

## Uso

```tsx
import { Pill } from "@/components/badges/Pill";
import { HeatPill } from "@/components/badges/HeatPill";
import { FilterChip } from "@/components/badges/FilterChip";
import { CounterChip } from "@/components/badges/CounterChip";

<Pill tone="up" dot>Ativo</Pill>
<HeatPill band="excellent">34%</HeatPill>
<FilterChip label="Categoria" value="Livros" onRemove={() => clear("category")} />
<CounterChip items={[{ id: "open", label: "Abertas", value: 12, tone: "warn", live: true }]} />
```

## Props

### Pill

| Prop | Tipo | Observação |
|---|---|---|
| `tone` | `"up" \| "info" \| "warn" \| "down" \| "neutral"` | Padrão `neutral`. |
| `dot` | `boolean \| string` | `true` = cor do tom; string = uma cor de dado. |
| `icon` | `LucideIcon` | Substitui o ponto (só quando `dot` está definido). |
| `hint` | `string` | Texto do tooltip. |
| `shrinks` | `boolean` | Trunca com reticências em vez de cortar. |

### HeatPill

| Prop | Tipo | Observação |
|---|---|---|
| `band` | `"excellent" \| "good" \| "warning" \| "low"` | Você decide a faixa com a sua própria regra. |

### FilterChip

| Prop | Tipo | Observação |
|---|---|---|
| `label` | `string` | Nome da dimensão. |
| `value` | `string` | Valor formatado. |
| `onRemove` | `() => void` | |

### CounterChip

| Prop | Tipo | Observação |
|---|---|---|
| `items` | `CounterItem[]` | `{ id, label, shortLabel?, value, tone?, live? }`. `shortLabel` substitui o rótulo abaixo de 950px (`null` = só o número). |
| `onPress` | `() => void` | Transforma o chip em um botão com chevron. Não é `onClick`, para que um Tooltip possa repassar o próprio handler sem mudar o papel do chip. |
| `open` | `boolean` | Rotação do chevron e `aria-expanded`. |
| `ariaLabel` | `string` | |

`chipStyles.ts` exporta `ChipTone`, `CHIP_SHAPE`, `CHIP_BASE`, `CHIP_SQUARE`, `CHIP_TONE`, `CHIP_DOT`,
`CHIP_OUTLINE`, `TOUCHABLE`.

## Teclado e acessibilidade

`FilterChip` e um `CounterChip` clicável são botões nativos com anel de foco visível. Um `CounterChip`
somente leitura é um `group` quando `ariaLabel` é informado. O ponto pulsante respeita
`prefers-reduced-motion` (`motion-safe:`). As cores de texto das pílulas passam de 4,5:1 nos temas
entregues.

## Prévia

![pílula desktop](./media/pill-desktop.png)
![pílula celular](./media/pill-mobile.png)
![heat-pill desktop](./media/heat-pill-desktop.png)
![heat-pill celular](./media/heat-pill-mobile.png)
![filter-chip desktop](./media/filter-chip-desktop.png)
![filter-chip celular](./media/filter-chip-mobile.png)
![counter-chip desktop](./media/counter-chip-desktop.png)
![counter-chip celular](./media/counter-chip-mobile.png)
