# Progresso

**ProgressBar**: uma trilha arredondada com preenchimento em gradiente na cor de destaque do tema e a
porcentagem no meio (ou à direita, na variante fina). Cresce na entrada e depois se redimensiona sem animar.

## Arquivos a copiar

- `ProgressBar.tsx`
- `src/tokens/base.css` (`--accent-color`, `--line-2`, `--texto-sobre-dado*`)

## Dependências

`react`, `framer-motion`, `tailwindcss` (3). Para animar só no primeiro carregamento de um dashboard, combine com `animations/enterAnimation.ts` (`useAnimateOnEnter`).

## Uso

```tsx
import { ProgressBar } from "@/components/progress/ProgressBar";

<ProgressBar name="Meta mensal" fraction={0.72} label="72%" />
<ProgressBar name="Armazenamento usado" fraction={0.45} label="45%" size="sm" />
```

## Props

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `fraction` | `number` | obrigatória | De 0 a 1; acima de 1 a barra fica cheia. |
| `name` | `string` | obrigatória | Nome acessível. |
| `label` | `string` | | Texto na barra (md) ou ao lado dela (sm). |
| `animate` | `boolean` | `true` | `false` = sem animação de entrada. |
| `size` | `"md" \| "sm"` | `"md"` | `sm` é fina, com o texto fora. |

## Acessibilidade

`role="progressbar"` com `aria-valuemin/max/now` e `aria-label`. A cor do rótulo muda para branco com
sombra assim que o meio da barra estiver preenchido, para continuar legível tanto na trilha quanto no
preenchimento.

## Prévia

### ProgressBar

![desktop](./media/progress-bar-desktop.png)
![celular](./media/progress-bar-mobile.png)
![animação](./media/progress-bar.gif)
