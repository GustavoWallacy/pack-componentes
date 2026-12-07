# Layout

A casca da aplicação: **AppShell** compõe um **Background**, uma **Sidebar** (feita de **SidebarItem**s), uma
**Topbar** e uma área de conteúdo com rolagem, com um **UserMenu** opcional na Topbar. `navigation.ts` guarda
os tipos de dados do menu e dois auxiliares.

Comportamento:

- Desktop: a sidebar é um trilho de ícones de 56px que abre para 220px ao passar o mouse ou ao receber foco pelo teclado, flutuando SOBRE o conteúdo (nada se reorganiza); os nomes aparecem no lugar com fade.
- Celular (< 950px): a Topbar mostra um botão de menu que abre a sidebar como uma gaveta. A gaveta é um diálogo (`role="dialog"`): o foco fica preso dentro dela e volta ao botão ao fechar.
- O item ativo é desenhado como um recorte do fundo da página, com cantos côncavos encaixados na borda direita da sidebar.
- A Topbar fica dentro da área com rolagem: transparente em repouso, de vidro quando o conteúdo rola. Conteúdo fixo nas suas páginas deve usar `top-16`.

## Arquivos a copiar

- `AppShell.tsx`, `Sidebar.tsx`, `SidebarItem.tsx`, `Topbar.tsx`, `Background.tsx`, `navigation.ts`
- `UserMenu.tsx` (opcional)
- De outras pastas: `buttons/IconButton.tsx` (Topbar), `glass/LiquidGlassFilter.tsx` (AppShell), `dropdown/dropdownAnimation.ts` (UserMenu)
- `@/lib/utils` (`cn`)
- Tokens base (`--sidebar-*`, `--line-*`, `bg-canvas`, `bg-tam-canvas`, `rounded-nav`, `rounded-recorte`, `w-sidebar`) + preset do Tailwind

## Dependências

`react`, `react-dom`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`.

## Uso

```tsx
import { LayoutDashboard, FolderKanban, BarChart3, Settings } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { UserMenu } from "@/components/layout/UserMenu";
import type { NavSection, NavItem } from "@/components/layout/navigation";

const sections: NavSection[] = [
  { items: [
    { id: "dashboard", title: "Painel", icon: LayoutDashboard },
    { id: "projects", title: "Projetos", icon: FolderKanban, count: 3 },
    { id: "reports", title: "Relatórios", icon: BarChart3, dot: true },
  ] },
];
const footerItems: NavItem[] = [{ id: "settings", title: "Configurações", icon: Settings }];

<AppShell
  sections={sections}
  footerItems={footerItems}
  active={route}
  onNavigate={navigate}
  brandTitle="Acme"
  logo={<img src="/logo.svg" alt="" className="h-7 w-7" />}
  topbarRight={<UserMenu name="Ana Souza" role="Administradora" onSignOut={signOut} />}
>
  {page}
</AppShell>
```

Filtre `sections` pelas suas próprias permissões antes de passar: os componentes só desenham a lista.

## navigation.ts

| Export | Observação |
|---|---|
| `NavItem` | `{ id, title, icon, count?, dot?, warning?, subitems? }`. `count` = badge de contador, `dot` = ponto de "novo", `warning` = triângulo âmbar, `subitems` = grupo de um nível. |
| `NavSection` | `{ title?, items }`. Sem título = um divisor entre seções. |
| `hasSignal(item)` | Verdadeiro se o item tem contador, ponto ou aviso. |
| `pathOfItem(sections, id)` | `["Grupo", "Item"]` de breadcrumb para o id ativo. |

## Props

**AppShell**

| Prop | Tipo | Observação |
|---|---|---|
| `sections` | `NavSection[]` | |
| `footerItems` | `NavItem[]` | Itens fixos no pé da sidebar. |
| `active` | `string` | Id do item ativo. |
| `onNavigate` | `(id: string) => void` | |
| `version` | `string` | Exibida abaixo dos itens do rodapé. |
| `path` | `string[]` | Substitui o breadcrumb (padrão: derivado de `active`). |
| `topbarRight` | `ReactNode` | Sino, `UserMenu`... |
| `logo` / `brandTitle` / `brandSubtitle` | `ReactNode` / `string` / `string` | Cabeçalho da marca na sidebar (nenhuma marca vem embutida; sem `logo`, aparece um espaço reservado neutro com a letra "A"). |
| `contained` | `boolean` | Ocupa o pai (`h-full`) em vez da janela (`h-dvh`). |
| `className` | `string` | |

**Sidebar**: `sections`, `footerItems`, `active`, `onSelect`, `version`, `onClose` (presente = modo gaveta), `logo`, `brandTitle` (padrão `"Nome do app"`), `brandSubtitle`, `navLabel` (padrão `"Navegação principal"`), `closeLabel` (padrão `"Fechar menu"`), `className`.

**SidebarItem**: `item`, `active`, `onSelect`, `collapsed`, `touch`, `level`.

**Topbar**: `path`, `scrolled`, `onOpenDrawer`, `children` (lado direito), `menuLabel` (padrão `"Abrir menu"`), `breadcrumbLabel` (padrão `"Você está aqui"`).

**UserMenu**: `name`, `role`, `email?`, `onSignOut`, `signOutLabel` (padrão `"Sair"`), `accountLabel` (padrão `"Menu da conta de <nome>"`).

**Background**: sem props.

## Teclado e acessibilidade

- A sidebar abre com o foco dentro dela e fecha quando o foco sai; os itens são botões (`aria-current="page"` no ativo, `aria-expanded` nos grupos, `aria-label` no trilho).
- `<nav aria-label>` para o menu e para o breadcrumb (`aria-current="page"` na última parte).
- `Esc` fecha a gaveta do celular e o menu do usuário (`role="menu"`, `aria-haspopup`, `aria-expanded`).
- A animação de largura respeita `prefers-reduced-motion`.

## Prévia

### AppShell
![desktop](./media/app-shell-desktop.png)
![celular](./media/app-shell-mobile.png)

### Sidebar
![desktop](./media/sidebar-desktop.png)
![celular](./media/sidebar-mobile.png)

### SidebarItem
![desktop](./media/sidebar-item-desktop.png)
![celular](./media/sidebar-item-mobile.png)

### Topbar
![desktop](./media/topbar-desktop.png)
![celular](./media/topbar-mobile.png)

### UserMenu
![desktop](./media/user-menu-desktop.png)
![celular](./media/user-menu-mobile.png)
![animação](./media/user-menu.gif)

### Background
![desktop](./media/background-desktop.png)
![celular](./media/background-mobile.png)
