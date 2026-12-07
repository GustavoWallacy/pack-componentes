# Botões

Três botões pequenos que compartilham o mesmo visual: um `Button` de texto (5 variantes), um
`IconButton` só com ícone, com tooltip e contador opcional, e um `ToggleButton` de dois estados para
barras de ferramentas.

## Quando usar

- `Button`: qualquer ação com texto (salvar, cancelar, excluir). Escolha a variante pela ênfase.
- `IconButton`: uma ação compacta sem texto (configurações, notificações).
- `ToggleButton`: uma opção liga/desliga em uma barra de ferramentas (modo foco, "só os meus").

Os três têm 32px de altura no desktop e 40px no celular (área de toque).

## Arquivos a copiar

- `Button.tsx`, `IconButton.tsx`, `ToggleButton.tsx`
- `@/lib/utils` (`src/lib/utils.ts`: `cn()`)
- `@/components/tooltip/Tooltip.tsx` (usado pelo `IconButton`; veja a pasta tooltip para os arquivos dela)
- `@/components/badges/chipStyles.ts` (usado pelo `ToggleButton`)
- `src/theme/tailwind-preset.ts` e `src/tokens/base.css` (classes de tema como `bg-acento`, `shadow-focus`)

## Dependências npm

`react`, `lucide-react`, `clsx`, `tailwind-merge`, além de `@radix-ui/react-tooltip` (através do `Tooltip`).

## Uso

```tsx
import { Plus, Bell, Eye } from "lucide-react";
import { Button } from "@/components/buttons/Button";
import { IconButton } from "@/components/buttons/IconButton";
import { ToggleButton } from "@/components/buttons/ToggleButton";

<Button icon={Plus} onClick={create}>Nova tarefa</Button>
<Button variant="outline" fullOnMobile>Cancelar</Button>
<IconButton icon={Bell} label="Notificações" count={3} />
<ToggleButton icon={Eye} label="Modo foco" pressed={focus} onToggle={setFocus} />
```

## Props

### Button

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive"` | `"primary"` | |
| `icon` | `LucideIcon` | | Ícone à esquerda. |
| `onClick` | `() => void` | | |
| `disabled` | `boolean` | | |
| `fullOnMobile` | `boolean` | | Cresce para preencher a linha no celular. |
| `className` | `string` | | Mesclado com `cn`. |
| `children` | `ReactNode` | | Rótulo. |

### IconButton

| Prop | Tipo | Observação |
|---|---|---|
| `icon` | `LucideIcon` | Obrigatória. |
| `label` | `string` | Obrigatória. Usada no `aria-label` e no tooltip. |
| `count` | `number` | Selo no canto; oculto em 0/undefined, "99+" acima de 99. |
| `onClick` | `() => void` | |
| `className` | `string` | |

### ToggleButton

| Prop | Tipo | Observação |
|---|---|---|
| `pressed` | `boolean` | Estado atual. |
| `onToggle` | `(pressed: boolean) => void` | Recebe o novo estado. |
| `label` | `string` | Texto; com `iconOnly` vira o `aria-label`. |
| `icon` | `LucideIcon` | Opcional. |
| `iconOnly` | `boolean` | Botão quadrado, só com ícone. |

Atributos extras do botão são repassados (e o `ref` é encaminhado), então funciona como filho de um
`Tooltip`.

## Teclado e acessibilidade

`<button>` nativos: Tab para focar, Espaço/Enter para acionar, anel de foco visível. O `ToggleButton`
define `aria-pressed`. O `IconButton` sempre tem `aria-label`.

## Prévia

![button desktop](./media/button-desktop.png)
![button celular](./media/button-mobile.png)
![icon-button desktop](./media/icon-button-desktop.png)
![icon-button celular](./media/icon-button-mobile.png)
![toggle-button desktop](./media/toggle-button-desktop.png)
![toggle-button celular](./media/toggle-button-mobile.png)
