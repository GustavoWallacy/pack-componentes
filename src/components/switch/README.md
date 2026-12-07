# Switch

Interruptor liga/desliga com trilho em gradiente deslizante e um botão que se move junto com ele.
É um `<button role="switch">` simples: sem dependência extra.

## Quando usar

Configurações que valem na hora (notificações, disponibilidade). Para uma escolha de formulário que
depende de um botão Salvar, um checkbox costuma ser mais claro.

## Arquivos a copiar

- `Switch.tsx`, `switchColors.ts`
- `@/lib/utils` (`src/lib/utils.ts`)
- `src/theme/tailwind-preset.ts` e `src/tokens/base.css`

## Dependências npm

`react`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { Switch } from "@/components/switch/Switch";

<Switch checked={on} onChange={setOn} label="Notificações por e-mail" />
<Switch checked label="Gerenciado pelo administrador" locked />
```

## Props

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `checked` | `boolean` | | Obrigatória. |
| `onChange` | `(checked: boolean) => void` | | Sem ela, o interruptor é somente leitura. |
| `label` | `string` | | Obrigatória. Lida pelos leitores de tela. |
| `color` | `"accent" \| "green" \| "blue" \| "amber"` | `"accent"` | Cor do trilho no estado ligado. |
| `disabled` | `boolean` | | Esmaecido e sem foco. |
| `locked` | `boolean` | | Mostra o estado em cor cheia, mas não pode ser alterado (outra pessoa é dona dele). |

`switchColors.ts` também exporta `COLOR_VAR` (cor como variável CSS) e `COLOR_DOT` (cor como classe de
ponto) para legendas e anéis de avatar.

## Teclado e acessibilidade

`role="switch"` com `aria-checked`; Espaço/Enter alternam; anel de foco visível. `locked` define
`aria-disabled` sem esmaecer. A área de toque ultrapassa 40px sem mudar o tamanho visível. As
transições são removidas com `prefers-reduced-motion`.

## Prévia

![desktop](./media/switch-desktop.png)
![celular](./media/switch-mobile.png)
