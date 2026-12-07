# Avatares

- **TeamPresence**: quem está online. Dois grupos de fotos (online / offline); uma foto anima de um grupo
  para o outro quando o status muda. O anel mostra em quais grupos a pessoa está; um ponto âmbar marca
  quem está ocupado.
- **OnlineCard**: um cartão construído sobre o `TeamPresence` com vários layouts: o interruptor próprio do
  usuário, uma equipe com painel de detalhe e um interruptor por grupo, várias seções, grupos somente
  leitura ou apenas contagens.

## Arquivos a copiar

- `TeamPresence.tsx` + `tooltip/AvatarTooltip.tsx`, `tooltip/tooltipStyles.ts`
- `OnlineCard.tsx` + `TeamPresence.tsx`, `cards/Card.tsx`, `switch/Switch.tsx`, `switch/switchColors.ts`, `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts`
- `src/lib/utils.ts` (`cn`, usado pelos arquivos de tooltip e switch)
- `src/tokens/base.css` e `src/theme/tailwind-preset.ts`

## Dependências

`react`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`, `tailwindcss` (3).

## Uso

```tsx
import { TeamPresence } from "@/components/avatars/TeamPresence";

<TeamPresence
  people={[{ id: 1, name: "Ana Souza", groups: { support: true }, online: true, role: "Gerente" }]}
  groups={[{ id: "support", label: "Suporte", color: "var(--series-2)" }]}
  selected={selectedId}
  onSelect={setSelectedId}
/>;
```

```tsx
import { OnlineCard } from "@/components/avatars/OnlineCard";

<OnlineCard
  groups={[{ id: "support", label: "Suporte", color: "green" }]}
  team={people}
  onChangeMember={(personId, group, on) => update(personId, group, on)}
/>;
```

## Props

### TeamPresence

| Prop | Tipo | Observação |
|---|---|---|
| `people` | `PresencePerson[]` | `{ id, name, photo?, groups: Record<groupId, boolean>, online, busy?, isYou?, role? }`. `online` é decidido por você. |
| `groups` | `{ id, label, color }[]` | `color` é uma cor CSS ou variável para o anel. |
| `selected` | `number \| null` | Pessoa aberta em uma visão de detalhe. |
| `onSelect` | `(id \| null) => void` | Sem ela, as fotos são só de exibição (focáveis, tooltip no foco, sem clique). |
| `hideLabel` | `boolean` | Oculta "Online n" / "Offline n". |
| `vertical` | `boolean` | Empilha as fotos em coluna. |
| `labels` | `{ online?, offline?, you?, busy?, onlineIn? }` | Substituições de texto. Padrões: "Online", "Offline", "você", "ocupado", "online em". |

### OnlineCard

| Prop | Tipo | Observação |
|---|---|---|
| `groups` | `OnlineGroup[]` | `{ id, label, longLabel?, color: SwitchColor, onText?, offText? }`; o `id` corresponde às chaves de `PresencePerson.groups`. |
| `self` + `onChangeSelf` | | O interruptor do próprio usuário ("Você em <grupo>"). Aparece quando exatamente um grupo se aplica (`selfGroups` filtra). |
| `team` | `PresencePerson[]` | Fotos + painel de detalhe com um interruptor por grupo quando `onChangeMember` é informado. |
| `sections` | `{ id, title, groups, team }[]` | No lugar de `groups` + `team`: um bloco por seção. |
| `readOnlyGroups` | `{ id, label, on }[]` | Interruptores travados, com cadeado. |
| `counts` | `{ total, groups: { id, label, value, color, section? }[] }` | Só números, mais `extraControl` opcional. |
| `footer` | `{ label, onClick }` | Link no rodapé. |
| `labels` | `Partial<OnlineCardLabels>` | Substituições de texto. Os padrões já estão em pt-BR (ex.: "Online agora", "Membros online", "Seus grupos", "Você em", "Só um gestor pode alterar."). |

## Teclado e acessibilidade

- As fotos clicáveis são botões com `aria-pressed` e um `aria-label` como "Ana Souza (você), online em Suporte, ocupado"; as fotos só de exibição são `role="img"` com `tabIndex=0`, para o tooltip abrir no foco.
- O status nunca é só cor: o anel, o ponto âmbar, a legenda e o aria-label carregam a informação.
- `MotionConfig reducedMotion="user"` desliga a animação de movimento para quem prefere movimento reduzido.

## Prévia

### TeamPresence

![desktop](./media/team-presence-desktop.png)
![celular](./media/team-presence-mobile.png)

### OnlineCard

![desktop](./media/online-card-desktop.png)
![celular](./media/online-card-mobile.png)
