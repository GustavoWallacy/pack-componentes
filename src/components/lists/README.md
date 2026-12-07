# Listas

- **GroupedList**: opções em pastas recolhíveis (acordeão com ícones +/-), escolha única ou múltipla, explicações "i" opcionais e uma configuração extra sob a opção selecionada.
- **PendingList**: uma coluna de grupos recolhíveis de itens pendentes com ícones de status; no celular vira um único cartão e guarda o estado no `localStorage`.

## Arquivos a copiar

- `GroupedList.tsx` + `tooltip/RichTooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts`, `src/lib/utils.ts`
- `PendingList.tsx` (sem importações entre pastas)
- `src/tokens/base.css` e `src/theme/tailwind-preset.ts`

## Dependências

`react`, `tailwindcss` (3), `lucide-react`. Os arquivos de tooltip do GroupedList acrescentam `framer-motion`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { GroupedList } from "@/components/lists/GroupedList";

<GroupedList
  title="Métrica"
  groups={[{ id: "sales", label: "Vendas", description: "Faturamento e pedidos", icon: BarChart3 }]}
  options={[{ id: "revenue", label: "Faturamento", group: "sales", explanation: "Pedidos pagos, antes de reembolsos." }]}
  selected={selected}
  onChange={setSelected}
/>;
```

```tsx
import { PendingList } from "@/components/lists/PendingList";

<PendingList
  total={3}
  groups={[{ id: "approvals", title: "Aprovações", icon: CheckSquare, count: "2", items: [{ id: "a1", title: "Reembolso #4821", status: "attention" }] }]}
/>;
```

## Props

### GroupedList

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `title` | `string` | obrigatória | Nome do grupo para leitores de tela e cabeçalho. |
| `groups` | `{ id, label, description, icon }[]` | obrigatória | Pastas na ordem; pasta sem nenhuma opção fica oculta. |
| `options` | `{ id, label, detail?, group, disabled?, explanation? }[]` | obrigatória | `group` é o id de uma pasta. |
| `selected` | `string[]` | obrigatória | |
| `onChange` | `(ids: string[]) => void` | obrigatória | |
| `multiple` | `boolean` | `false` | Semântica de checkbox em vez de radio. |
| `minimum` | `number` | `1` | Mínimo selecionado no modo múltiplo. |
| `selectedExtra` | `(id) => ReactNode` | | Configuração exibida logo abaixo da opção selecionada. |
| `explanationLabel` | `string` | `"O que é"` | Prefixo do nome acessível do botão "i". |

No celular (abaixo de 950px), a explicação (RichTooltip) abre acima da opção.

### PendingList

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `total` | `number` | obrigatória | Badge no cabeçalho (âmbar quando > 0). |
| `groups` | `PendingGroup[]` | obrigatória | `{ id, title, icon, count, attention?, items, empty?, footer? }`; item `{ id, title, detail?, meta?, status: "pending" \| "attention" \| "done", onClick? }`. `empty` padrão `"Nada pendente."`. |
| `title` | `string` | `"Pendências"` | |
| `storageKey` | `string` | `"pending-list:state"` | Chave do `localStorage` para os grupos abertos e o cartão do celular. |
| `className` | `string` | | |

## Teclado e acessibilidade

- Cabeçalhos de pasta e de grupo são botões com `aria-expanded`. As opções usam `role="radio"` / `"checkbox"` com `aria-checked`; opções desabilitadas não recebem foco.
- No celular, as áreas de toque crescem para 40px; o botão "i" abre o tooltip com um toque.
- Itens concluídos ficam riscados e usam um ícone verde (não só cor).

## Prévia

### GroupedList

![desktop](./media/grouped-list-desktop.png)
![celular](./media/grouped-list-mobile.png)

### PendingList

![desktop](./media/pending-list-desktop.png)
![celular](./media/pending-list-mobile.png)
