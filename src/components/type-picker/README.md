# TypePicker

Escolha por blocos (grupo de rádio): cada opção é um bloco com um ícone grande e o nome embaixo, ou - na
variante com prévia - o nome em cima e um número embaixo (para escolher como um cartão mostra um valor:
"Total" x "%"). O bloco selecionado ganha a borda e o fundo de destaque e um check no canto. Os blocos
ocupam a largura toda: uma coluna por opção, até 3 (até 2 com prévias).

No teclado, as setas movem e já escolhem a opção; Tab entra pelo item escolhido.

Também traz dois arquivos de lógica: `typePickerColumns.ts` (dimensionamento da grade) e `typeOrder.ts`
(ordem canônica dos tipos de gráfico).

## Arquivos a copiar

- `TypePicker.tsx`
- `typePickerColumns.ts` (exigido pelo `TypePicker`)
- `typeOrder.ts` (opcional: ordena uma lista de tipos de gráfico na ordem canônica tela)
- `@/lib/utils` (`cn`)
- Tokens base + preset do Tailwind

## Dependências

`react`, `lucide-react`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { PieChart, BarChart3 } from "lucide-react";
import { TypePicker } from "@/components/type-picker/TypePicker";

<TypePicker
  title="Tipo de gráfico"
  value={kind}
  onChange={setKind}
  options={[
    { id: "donut", label: "Rosca", icon: PieChart },
    { id: "bar", label: "Barras", icon: BarChart3 },
  ]}
/>

// Variante com prévia
<TypePicker title="Exibição" value={mode} onChange={setMode}
  options={[{ id: "total", label: "Total", preview: "1.284" }, { id: "percent", label: "%", preview: "68%" }]} />
```

## Props

`TypePickerProps<T extends string>`:

| Prop | Tipo | Observação |
|---|---|---|
| `title` | `string` | Rótulo pequeno acima dos blocos; também é o `aria-label` do grupo. |
| `options` | `TypeOption<T>[]` | `{ id: T; label: string; icon?: LucideIcon; preview?: string }`. Se alguma opção tiver `preview`, a grade fica limitada a 2 colunas. |
| `value` | `T` | Id selecionado. |
| `onChange` | `(value: T) => void` | |

### Arquivos de lógica

| Export | Arquivo | Observação |
|---|---|---|
| `typePickerColumns(count, withPreview)` | `typePickerColumns.ts` | Retorna 1, 2 ou 3. |
| `COLUMN_CLASS` | `typePickerColumns.ts` | Classe literal do Tailwind por número de colunas (não interpole). |
| `TYPE_ORDER`, `ChartType` | `typeOrder.ts` | `["donut", "line", "bar", "heatmap", "table"]`. Edite para os seus próprios tipos. |
| `inScreenOrder(types)` | `typeOrder.ts` | Filtra/ordena os tipos aceitos conforme `TYPE_ORDER`. |

## Teclado e acessibilidade

- `role="radiogroup"` com `role="radio"` + `aria-checked` em cada bloco.
- Cada bloco é um `<button>`: `Tab` move entre os blocos, `Espaço`/`Enter` selecionam; as setas movem e escolhem.
- Anel de foco visível; o check é decorativo (`aria-hidden`).

## Prévia

![desktop](./media/type-picker-desktop.png)
![celular](./media/type-picker-mobile.png)
