# NumberInput

Campo numérico em formato de pílula, com botões -/+, valor digitável e passo com as setas do teclado.
O valor só é confirmado ao confirmar (-/+, setas, Enter, blur), nunca a cada tecla.

Exibe o número em pt-BR (ex.: 1.250.000).

## Quando usar

Números pequenos e limitados: percentuais, quantidades, limites. Bom quando cada mudança dispara um
salvamento, porque não dispara a cada tecla.

## Arquivos a copiar

- `NumberInput.tsx`
- `src/theme/tailwind-preset.ts` e `src/tokens/base.css`

## Dependências npm

`react`, `lucide-react`.

## Uso

```tsx
import { NumberInput } from "@/components/number-input/NumberInput";

<NumberInput label="Desconto" value={discount} onChange={setDiscount} suffix="%" />
<NumberInput label="Orçamento" value={budget} onChange={setBudget} max={9999999} step={50000} width="long" />
```

## Props

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `value` | `number` | | Obrigatória. |
| `onChange` | `(value: number) => void` | | Chamada só quando o valor confirmado é diferente. Os valores são limitados a `min`/`max`. |
| `label` | `string` | | Obrigatória. Nome acessível; também monta "Diminuir/Aumentar <label>". |
| `min` / `max` | `number` | `0` / `100` | |
| `step` | `number` | `1` | |
| `suffix` | `string` | | Texto depois do número (ex.: "%"). |
| `disabled` | `boolean` | | |
| `width` | `"short" \| "long"` | `"short"` | `long` cabe 7 ou mais dígitos. |

## Teclado e acessibilidade

O campo é um `spinbutton` com `aria-valuemin/max/now`. As setas para cima e para baixo dão o passo, Enter
confirma, e sair do campo (blur) também confirma. Caracteres não numéricos são descartados. Áreas de
toque de 44px no celular.

## Prévia

![desktop](./media/number-input-desktop.png)
![celular](./media/number-input-mobile.png)
