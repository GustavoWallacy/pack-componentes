# Modal

Caixa de diálogo centralizada com superfície de vidro. Título, ícone, badge e ações do cabeçalho opcionais,
conteúdo e um rodapé opcional ficam em uma caixa que rola como um todo. Em celulares (< 950px) vira uma
folha de largura total, subindo de baixo. Também traz `modalScroll.ts`, as constantes compartilhadas de
classe "rolar dentro da caixa" que o `Drawer` reaproveita.

**Quando usar:** formulários, detalhes, confirmações. Para um painel ao lado do conteúdo da página, use
[`Drawer`](../drawer/README.md).

## Arquivos a copiar

- `Modal.tsx`
- `modalScroll.ts` (também exigido por `drawer/Drawer.tsx`)
- `@/lib/utils` (`cn`) - `src/lib/utils.ts`
- Tokens base: `src/tokens/base.css` + o preset do Tailwind (`--glass-*`, `--line-*`, `bg-glass`, `shadow-glass`)

## Dependências

`react`, `react-dom`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { useState } from "react";
import { Modal } from "@/components/modal/Modal";

export function Exemplo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Abrir</button>
      {open && (
        <Modal
          title="Renomear projeto"
          description="Responsável: Ana Souza"
          onClose={() => setOpen(false)}
          footer={<button onClick={() => setOpen(false)}>Salvar</button>}
        >
          <input defaultValue="Redesenho do site" />
        </Modal>
      )}
    </>
  );
}
```

Monte só enquanto estiver aberto (`{open && <Modal />}`): foco, trava de rolagem e listeners são
configurados na montagem e liberados na desmontagem.

## Props

| Prop | Tipo | Padrão | Observação |
|---|---|---|---|
| `title` | `string` | - | Também nomeia o diálogo (`aria-labelledby`). |
| `description` | `ReactNode` | - | Linha abaixo do título. |
| `icon` | `ReactNode` | - | À esquerda do título (envolva em um quadrado tingido seu). |
| `titleAction` | `ReactNode` | - | Ao lado do título (badge, contador). |
| `actions` | `ReactNode` | - | Botões do cabeçalho, à esquerda do botão fechar. |
| `onClose` | `() => void` | - | Esc, clique no fundo e botão fechar. |
| `footer` | `ReactNode` | - | Abaixo de uma linha divisória. |
| `closeLabel` | `string` | `"Fechar"` | `aria-label` do botão fechar. |
| `children` | `ReactNode` | - | Conteúdo do corpo. |

### modalScroll.ts

| Export | Uso |
|---|---|
| `MODAL_FRAME_SCROLL` | Na caixa arredondada: recorta o overflow e tira a barra de rolagem dos cantos. |
| `SCROLL_AREA` | No filho interno que de fato rola. |
| `THIN_SCROLLBAR` | Barra de rolagem fina na cor da linha, para qualquer região com rolagem. |

## Teclado e acessibilidade

- `role="dialog"`, `aria-modal="true"`, rotulado pelo título.
- O foco entra no diálogo ao abrir, fica preso com `Tab` / `Shift+Tab` e volta ao elemento que abriu o modal ao fechar (inclusive quando há `autoFocus`).
- `Esc` fecha; se um popover interno estiver aberto (`aria-expanded="true"`), `Esc` fecha só esse popover.
- A rolagem da página fica travada enquanto aberto. Clique no fundo fecha.

## Prévia

![desktop](./media/modal-desktop.png)
![celular](./media/modal-mobile.png)
![animação](./media/modal.gif)
