# Glass

Material liquid-glass: um preenchimento translúcido com bordas de luz que também **distorce o que está
atrás dele** (ruído fractal SVG usado como `backdrop-filter`). Vem como um componente de filtro SVG, um
auxiliar de strings de classe e um pequeno arquivo de tokens CSS com temas de tom opcionais.

> A distorção só aparece em navegadores Chromium (Chrome, Edge). Nos demais, você ainda tem o véu
> translúcido e as bordas de luz.

## Arquivos a copiar

- `LiquidGlassFilter.tsx`
- `liquidGlassStyles.ts`
- `glass-themes.css` (importe depois de `src/tokens/base.css`)

## Dependências

Nada além de React e Tailwind. Precisa dos tokens base do pacote (`src/tokens/base.css`: `--surface-2`,
`--glass-*`, `--accent-color`) e do preset do Tailwind.

## Uso

```tsx
import { LiquidGlassFilter } from "@/components/glass/LiquidGlassFilter";
import { LIQUID_GLASS_MATERIAL } from "@/components/glass/liquidGlassStyles";
import "@/components/glass/glass-themes.css";

export function Exemplo() {
  return (
    <>
      <LiquidGlassFilter /> {/* monte uma vez por página */}
      <button className={`${LIQUID_GLASS_MATERIAL} rounded-full px-6 py-3 text-fg-1`}>
        Vidro líquido
      </button>
    </>
  );
}
```

O material não tem raio nem padding próprios, e nenhuma linha de borda (as bordas de luz são sombras
internas). Coloque-o sobre algo colorido (imagem ou gradiente) para ver a distorção.

Temas de tom opcionais: adicione `glass-theme-slate` ou `glass-theme-indigo` a um elemento (ou ao
`<html>`); combine com `.dark` para a variante escura.

## API

| Export | Tipo | Observação |
|---|---|---|
| `LiquidGlassFilter` | componente | Sem props. Renderiza um `<svg>` oculto com o `filter#liquid-glass`. Monte uma vez. |
| `LIQUID_GLASS_MATERIAL` | constante de string | String de classes do Tailwind usando `--liquid-glass-bg`, `--liquid-glass-filter`, `--liquid-glass-shadow`. |

Variáveis CSS (sobrescreva por tema): `--liquid-glass-bg`, `--liquid-glass-filter`, `--liquid-glass-shadow`.

## Acessibilidade

O `<svg>` do filtro é `aria-hidden` e não recebe foco. Mantenha o texto sobre o vidro com contraste de
4,5:1 contra o fundo mais carregado em que ele possa ficar.

## Prévia

![desktop](./media/liquid-glass-filter-desktop.png)
