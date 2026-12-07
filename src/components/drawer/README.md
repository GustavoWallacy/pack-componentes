# Drawer

Painel lateral modal com o mesmo visual de vidro do `Modal`: 12px de folga da borda da tela, cabeçalho e
rodapé fixos, corpo que rola por dentro. Em celulares vira uma folha que sobe de baixo.

**Quando usar:** inspecionar um registro ao lado de um quadro ou tabela e decidir sobre ele sem sair da página.

## Arquivos a copiar

- `Drawer.tsx`
- `../modal/modalScroll.ts` (copie para `src/components/modal/`)
- `@/lib/utils` (`cn`)
- Tokens base (`src/tokens/base.css`) + preset do Tailwind

## Dependências

`react`, `react-dom`, `lucide-react`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { Drawer } from "@/components/drawer/Drawer";

{open && (
  <Drawer
    title="Detalhes da tarefa"
    subtitle="Redesenho do site"
    width="wide"
    onClose={() => setOpen(false)}
    footer={<button onClick={() => setOpen(false)}>Concluir</button>}
  >
    ...conteúdo...
  </Drawer>
)}
```

Um `Modal` aberto sobre um `Drawer` (por exemplo, uma confirmação) não precisa de fiação extra: a gaveta
fica abaixo dele (z-44 contra z-45) e só reage a `Esc` / `Tab` quando é o diálogo modal do topo.

## Props

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `title` | `string` | - | Também é o `aria-label` do diálogo. |
| `subtitle` | `ReactNode` | - | Linha abaixo do título. |
| `onClose` | `() => void` | - | |
| `width` | `"medium" \| "wide"` | `"medium"` | ~420px / ~560px; largura total no celular. |
| `footer` | `ReactNode` | - | Ações fixas; sem ele não há rodapé. |
| `closeOnBackdropClick` | `boolean` | `true` | Passe `false` durante uma ação sensível. |
| `closeLabel` | `string` | `"Fechar"` | `aria-label` do botão fechar. |
| `children` | `ReactNode` | - | Corpo que rola. |

## Teclado e acessibilidade

- `role="dialog"`, `aria-modal="true"`, `aria-label` = título.
- O foco entra no painel, fica preso e volta ao elemento que abriu ao fechar.
- `Esc` fecha (a não ser que um popover interno esteja aberto, ou que outro modal esteja no topo).
- A rolagem da página fica travada enquanto aberto.

## Prévia

![desktop](./media/drawer-desktop.png)
![celular](./media/drawer-mobile.png)
![animação](./media/drawer.gif)
