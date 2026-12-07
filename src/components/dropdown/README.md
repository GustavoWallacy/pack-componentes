# Dropdown

Tudo para controles no estilo dropdown: um `Popover` flutuante, um campo `Select` de escolha única, um
`FilterSelect` pesquisável (única ou múltipla escolha) para barras de filtro, um helper `ScrollIntoView`
e os auxiliares compartilhados de animação e filtro.

## Quando usar

- `Select`: um campo de formulário com uma escolha entre uma lista curta, com o nome dentro da caixa.
- `FilterSelect`: um botão de filtro com uma lista (única ou múltipla, com busca, contagens).
- `Popover`: seu próprio conteúdo flutuante ancorado a um gatilho (menus, calendários).
- `ScrollIntoView`: envolva o conteúdo do popover que pode abrir cortado dentro de uma área com rolagem.

## Arquivos a copiar

- `Popover.tsx`, `dropdownAnimation.ts` (necessários para tudo abaixo)
- `Select.tsx`, `FilterSelect.tsx`, `filterList.ts` (o `Select` precisa do `FilterSelect.tsx`, que exporta `FilterSelectPanel`)
- `ScrollIntoView.tsx` (opcional)
- `src/theme/tailwind-preset.ts` e `src/tokens/base.css`

Nenhuma outra pasta e nenhum `@/lib/utils` são necessários.

## Dependências npm

`react`, `framer-motion`, `lucide-react`.

## Uso

```tsx
import { Select } from "@/components/dropdown/Select";
import { FilterSelect } from "@/components/dropdown/FilterSelect";
import { Popover } from "@/components/dropdown/Popover";

<Select label="Status" value={status} empty="Escolha um status"
        options={["Backlog", "Em andamento", "Concluído"]} onSelect={setStatus} />

<FilterSelect multiple label="Categoria" options={[{ value: "Livros", count: 42 }]}
              value={cats} onChange={setCats} />

<Popover open={open} onClose={() => setOpen(false)} align="left" trigger={<button onClick={() => setOpen(!open)}>Abrir</button>}>
  <div className="w-60 p-3">Conteúdo</div>
</Popover>
```

## Props

### Popover

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `open` | `boolean` | | Controlada. |
| `onClose` | `() => void` | | Chamada no clique fora e no Esc. |
| `trigger` | `ReactNode` | | A caixa abre logo abaixo dele. |
| `align` | `"left" \| "right"` | `"right"` | Com `right`, a borda direita do popover alinha à borda direita do gatilho (o popover abraça o gatilho, a não ser com `fullWidth`). Inverte para o outro lado só se ele couber; se nenhum couber, desloca para dentro da tela. |
| `fullWidth` | `boolean` | `false` | O wrapper ocupa a largura do pai, em vez de abraçar o gatilho. Usado por `Select`, `DatePicker` e `TimePicker`. |

`LEFT_LIMIT` no topo de `Popover.tsx` é a menor distância permitida da borda esquerda (aumente se você
tiver uma barra lateral fixa sobre o conteúdo). Esc fecha e devolve o foco ao gatilho.

### Select

| Prop | Tipo | Observação |
|---|---|---|
| `label` | `string` | Nome do campo, dentro da caixa. |
| `value` | `string \| null` | |
| `empty` | `string` | Texto mostrado sem valor. |
| `icon` | `ReactNode` | Antes do valor. |
| `options` | `readonly string[]` | |
| `onSelect` | `(v: string) => void` | Omita para um campo somente leitura (sem chevron). |
| `noOptions` | `string` | Texto para uma lista vazia. |

### FilterSelect

`Selection & { icon?, width?: "w-56" | "w-64" | "w-72", align? }` em que `Selection` é:

| Prop | Tipo | Observação |
|---|---|---|
| `label` | `string` | Texto do botão e placeholder da busca (ex.: "Buscar categoria"). |
| `options` | `FilterOption[]` | `{ value, label?, count?, color? }`. |
| `multiple` | `true` | Ativa a múltipla escolha: `value: string[]`, `onChange(string[])`. Array vazio = sem filtro = tudo marcado; ação rápida "Somente" e "Selecionar tudo". |
| `value` / `onChange` | `string \| null` | Modo única escolha (padrão). Clicar na opção selecionada limpa. |
| `search` | `boolean` | Padrão: mostrada quando há mais de 6 opções. |
| `empty` | `string` | Padrão `"Nada encontrado."`, mostrado quando a busca não acha nada. |

Também exportados: `FilterSelectPanel` (só a lista, para uma gaveta), `FilterTrigger` (o botão) e, de
`filterList.ts`: `selectedCount(selection)` e `filterMaterial(active)`.

### dropdownAnimation

`useDropdownAnimation()` retorna as props de movimento `{ box, option(i) }`: a caixa desce 6px e cresce a
partir do canto; as opções aparecem em cascata (até a 8ª). Com movimento reduzido, só aparece com fade.

## Teclado e acessibilidade

Popovers fecham com Esc e com clique fora. A lista é um `listbox` com `role="option"` e
`aria-selected`; os gatilhos expõem `aria-expanded`. Botões nativos dão Tab/Enter/Espaço. As linhas têm
40px de altura no celular.

No `Select` e no `FilterSelect`, ao abrir, o foco vai para a opção escolhida (ou para a busca, quando há
busca). As setas ↑/↓ andam entre as opções, inclusive a partir da busca, e Home/End vão para a primeira e
a última; Enter ou Espaço escolhe. Em telas de toque não há foco automático (o teclado não sobe sozinho).

## Prévia

![select desktop](./media/select-desktop.png)
![select celular](./media/select-mobile.png)
![select animação](./media/select.gif)
![filter-select desktop](./media/filter-select-desktop.png)
![filter-select celular](./media/filter-select-mobile.png)
![filter-select animação](./media/filter-select.gif)
![popover desktop](./media/popover-desktop.png)
![popover celular](./media/popover-mobile.png)
![popover animação](./media/popover.gif)
![scroll-into-view desktop](./media/scroll-into-view-desktop.png)
![scroll-into-view celular](./media/scroll-into-view-mobile.png)
![scroll-into-view animação](./media/scroll-into-view.gif)
