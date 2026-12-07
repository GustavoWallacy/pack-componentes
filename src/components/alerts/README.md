# Alertas

**HaloAlert**: um alerta crítico no centro da tela, baseado na ideia "Halo Notification" do 21st.dev
(@cult-ui): manchas de cor à deriva sob a borda, um brilho que percorre o contorno e um texto que
aparece letra por letra. Ele não bloqueia a página (o véu deixa os cliques passarem) e não se fecha
sozinho: quem o renderiza decide por quanto tempo ele fica.

## Arquivos a copiar

- `HaloAlert.tsx`
- `src/tokens/base.css` (`--semantic-down`, `--series-4`, `--surface-*`, `--line-2`)

## Dependências

`react`, `react-dom`, `framer-motion`, `lucide-react` (só tipo), `tailwindcss` (3).

## Uso

```tsx
import { AlertTriangle } from "lucide-react";
import { HaloAlert } from "@/components/alerts/HaloAlert";

{show && <HaloAlert icon={AlertTriangle} title="Pico de tráfego detectado" text="As requisições estão 4x acima do normal." />}
```

## Props

| Prop | Tipo | Observação |
|---|---|---|
| `title` | `string` | Aparece letra por letra. |
| `text` | `string` | Aparece letra por letra, um pouco depois. |
| `icon` | `LucideIcon` | Exibido na cor do alerta. |

## Acessibilidade

Renderizado por portal com `role="alert"`. Leitores de tela leem a frase inteira a partir de uma cópia
oculta, enquanto as letras animadas ficam com `aria-hidden`. Com "reduzir movimento" ativo, as manchas
e o brilho da borda são desligados e o texto aparece de uma vez.

## Prévia

### HaloAlert

![desktop](./media/halo-alert-desktop.png)
![celular](./media/halo-alert-mobile.png)
![animação](./media/halo-alert.gif)
