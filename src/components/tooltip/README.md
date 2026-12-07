# Tooltip

Três tooltips sobre uma base compartilhada, todos em um portal no `<body>` (nunca cortados por uma coluna
com rolagem nem escondidos atrás de um card):

- **Tooltip** - texto curto, balão arredondado com seta.
- **RichTooltip** - ícone + título + texto explicativo, sem seta.
- **AvatarTooltip** - o nome de uma pessoa (+ uma linha), com entrada de mola que inclina e balança com o mouse.

Use-os no lugar do atributo nativo `title`.

## Arquivos a copiar

- `tooltipStyles.ts` (sempre)
- `TooltipBase.tsx` (para `Tooltip` e `RichTooltip`)
- `Tooltip.tsx`, `RichTooltip.tsx`, `AvatarTooltip.tsx` (os que você precisar)
- `@/lib/utils` (`cn`)
- Tokens base: as variáveis `--dica-*` e o keyframe `dica-entra` ficam em `src/tokens/base.css` (são o tema do tooltip: raio, fundo, borda, sombra, filtro, recorte da seta) + preset do Tailwind.

## Dependências

`react`, `react-dom`, `@radix-ui/react-tooltip` (Tooltip, RichTooltip), `framer-motion` (AvatarTooltip),
`lucide-react` (tipo da prop `icon`), `clsx`, `tailwind-merge`.

## Uso

```tsx
import { Tooltip } from "@/components/tooltip/Tooltip";
import { RichTooltip } from "@/components/tooltip/RichTooltip";
import { AvatarTooltip } from "@/components/tooltip/AvatarTooltip";
import { Info } from "lucide-react";

<Tooltip text="Baixar em PDF" side="bottom"><button>Exportar</button></Tooltip>

<RichTooltip icon={Info} title="Taxa de conclusão" description="Tarefas concluídas divididas por todas as tarefas.">
  <button>Taxa de conclusão</button>
</RichTooltip>

<AvatarTooltip name="Ana Souza" description="Online, disponível">
  <img src="/ana.png" alt="Ana Souza" className="h-10 w-10 rounded-full" />
</AvatarTooltip>
```

O gatilho precisa ser um único elemento que aceite uma ref e receba eventos.

## Props

**Tooltip**

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `text` | `ReactNode` | - | Vazio (`""`, `null`, `undefined`) = sem tooltip; o gatilho é renderizado sozinho. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Troca de lado automaticamente perto da borda da tela. |
| `children` | `ReactElement` | - | O gatilho. |

**RichTooltip**

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `icon` | `LucideIcon` | - | Opcional. |
| `title` / `description` | `string` | - | |
| `side` | `TooltipSide` | `"top"` | |
| `tapToToggle` | `boolean` | `false` | Celulares: um toque abre, outro fecha (ícones de ajuda). |
| `children` | `ReactElement` | - | O gatilho. |

**AvatarTooltip**

| Prop | Tipo | Observação |
|---|---|---|
| `name` | `string` | |
| `description` | `string` | Segunda linha opcional. |
| `children` | `ReactElement` | O avatar; o wrapper dele é o gatilho. |

**TooltipBase** (interno): `content`, `side`, `arrow`, `className`, `tapToToggle`, `children`.

**tooltipStyles.ts**: `TOOLTIP_DELAY_MS` (200), `LONG_PRESS_MS` (450), `TOOLTIP_MATERIAL`, `TOOLTIP_ARROW`. Reestilize todos os tooltips pelas variáveis CSS `--dica-*`, não por estas strings.

## Teclado e acessibilidade

- Abre ao passar o mouse sobre o gatilho e ao receber foco pelo teclado; `Esc` fecha (Radix).
- Celulares não têm hover: pressão longa (450 ms) abre; com `tapToToggle`, um toque alterna.
- A largura máxima respeita o espaço disponível. O `AvatarTooltip` usa `role="tooltip"`, também abre com o foco (dê `tabIndex={0}` ao avatar se ele ainda não for focável), abre abaixo quando não cabe em cima e para de inclinar sob `prefers-reduced-motion`.
- A animação de entrada é desligada sob `prefers-reduced-motion`.

## Prévia

### Tooltip
![desktop](./media/tooltip-desktop.png)
![celular](./media/tooltip-mobile.png)
![animação](./media/tooltip.gif)

### RichTooltip
![desktop](./media/rich-tooltip-desktop.png)
![celular](./media/rich-tooltip-mobile.png)
![animação](./media/rich-tooltip.gif)

### AvatarTooltip
![desktop](./media/avatar-tooltip-desktop.png)
![celular](./media/avatar-tooltip-mobile.png)
![animação](./media/avatar-tooltip.gif)
