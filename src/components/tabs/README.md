# Abas

Abas sublinhadas (horizontal) ou um trilho de ícones dentro de um card de vidro (vertical), com ícones e
badges de contagem opcionais. Totalmente controladas e genéricas sobre o id da aba.

## Quando usar

Alternar entre visões da mesma tela. Use o trilho vertical para um seletor lateral compacto no desktop;
no celular use a faixa horizontal.

## Arquivos a copiar

- `Tabs.tsx`
- `@/components/tooltip/Tooltip.tsx` (tooltips do trilho vertical; veja a pasta tooltip)
- `src/theme/tailwind-preset.ts` e `src/tokens/base.css` (tokens de vidro `--glass-*` para o trilho)

## Dependências npm

`react`, `lucide-react`, `@radix-ui/react-tooltip` (através do `Tooltip`).

## Uso

```tsx
import { List, BarChart3 } from "lucide-react";
import { Tabs } from "@/components/tabs/Tabs";

const options = [
  { id: "overview", label: "Visão geral", icon: BarChart3 },
  { id: "tasks", label: "Tarefas", icon: List, count: "12" },
] as const;

<Tabs label="Visão do projeto" options={[...options]} value={view} onChange={setView} />
<Tabs label="Visão do projeto" orientation="vertical" options={[...options]} value={view} onChange={setView} />
```

## Props

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `options` | `{ id: T; label: string; icon?: LucideIcon; count?: string }[]` | | Obrigatória. |
| `value` | `T` | | Obrigatória. |
| `onChange` | `(value: T) => void` | | Obrigatória. |
| `label` | `string` | | Obrigatória. Nome acessível da lista de abas. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Só horizontal. |
| `onHighlight` | `boolean` | | Abas inativas usam fg-1 quando sobre um banner tingido. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | |
| `side` | `"left" \| "right"` | `"right"` | Vertical: lado em que o trilho fica; os tooltips abrem em direção ao conteúdo. |
| `className` | `string` | | |

## Teclado e acessibilidade

`role="tablist"` / `role="tab"` com `aria-selected`; `tabIndex` roving. As setas esquerda/direita movem
entre as abas (cima/baixo no trilho vertical) e dão a volta; o foco acompanha a seleção. No trilho, a
contagem vira um ponto e o rótulo fica no tooltip e no `aria-label`. Em telas estreitas, a faixa horizontal
rola, e o anel de foco é interno à aba, para não ser cortado.

## Prévia

![desktop](./media/tabs-desktop.png)
![celular](./media/tabs-mobile.png)
