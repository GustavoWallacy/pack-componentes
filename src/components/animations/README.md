# enterAnimation

Só lógica: "animar na entrada, depois desligar" para componentes do tipo gráfico.

Rodar de novo 5 ou mais animações de gráfico de 600 a 900 ms toda vez que um filtro ou um clique de
filtro cruzado muda os dados é o que deixa um dashboard travado. A página chama `useAnimateOnEnter`
UMA vez; ele retorna `true` por cerca de 1,1 s após a montagem (quando `ready` fica `true`) e `false`
depois. Passe o resultado para a prop `animate` de cada gráfico. `CHART_ANIMATION` guarda o tempo que
se deve dar ao Recharts para a animação terminar antes dessa janela fechar.

## Arquivos a copiar

- `enterAnimation.ts`

## Dependências

`react` apenas.

## Uso

```tsx
import { useAnimateOnEnter, CHART_ANIMATION } from "@/components/animations/enterAnimation";

function Dashboard({ data, isLoading }) {
  const animate = useAnimateOnEnter(!isLoading); // chamar uma vez, no nível da página
  return (
    <>
      <AreaChart data={data.a} animate={animate} />
      <DonutChart data={data.b} animate={animate} />
    </>
  );
}

// Em uma série do Recharts:
<Area isAnimationActive={animate} {...CHART_ANIMATION} />
```

## API

| Export | Tipo | Observação |
|---|---|---|
| `useAnimateOnEnter(ready = true)` | `(boolean) => boolean` | `ready`: os dados já estão lá (ex.: `!isLoading`). A janela começa quando ele vira `true`. |
| `CHART_ANIMATION` | `{ animationBegin: 100, animationDuration: 900 }` | Espalhado nas props da série do Recharts. Termina antes de a janela de 1,1 s fechar. |

## Acessibilidade

Combine com o seu próprio tratamento de `prefers-reduced-motion` se algum gráfico animar via CSS; este
hook decide apenas *quando* animar.

Sem prévia própria (é um arquivo de lógica): veja os gráficos que o usam.
