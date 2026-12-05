# pack-componentes — plano (brainstorm de 2026-12-05)

Biblioteca pública de componentes React extraída do Design System v2 do
painel-sdr, para reutilizar em outros projetos no modelo **copiar e colar**
(estilo shadcn). Repositório: `https://github.com/GustavoWallacy/pack-componentes`.

## Decisões do usuário

| Tema | Decisão |
|---|---|
| Local | `C:\Users\porta\Componentes` (git próprio; ainda não está no GitHub) |
| Origem | último commit da branch `feat/design-system-v2` (`7d540ca`), nunca o working tree. O painel-sdr **não é alterado**. |
| Escopo | só componentes genéricos (lista abaixo). `EditableCard` e `TypePicker` entram. |
| Distribuição | (a) copiar e colar: cada pasta tem o código + README + mídia |
| Nomes | **inglês**: pastas, arquivos, componentes, props, tipos e comentários |
| Cores | neutras nos exemplos; o efeito de vidro vira um componente à parte (`glass/`) |
| Fonte | Geomatrix referenciada no CSS (`"Geomatrix", "Inter", system-ui`), **arquivos da fonte NÃO entram** (licença só pessoal/não comercial). README explica onde obter. |
| Licença | MIT |
| Mídia | prints automáticos (Playwright) desktop + celular de cada componente; GIF só dos animados |
| Dados | todos refeitos, fictícios e neutros: nada de lead, SDR, mentoria, aluno, vendedor, Portal, concurso, nomes reais |

## Estrutura

```
Componentes/
  LICENSE (MIT) · README.md (en) · package.json · vite.config.ts · tailwind.config.ts · tsconfig.json
  src/
    lib/utils.ts            cn() = twMerge(clsx())
    theme/tailwind-preset.ts  (era tailwind-tema.ts)
    tokens/base.css         tokens neutros (claro/escuro)
    components/<folder>/
      <Name>.tsx
      README.md             o que é, instalação (arquivos + deps), uso, props, a11y, mídia
      media/<name>-desktop.png · <name>-mobile.png · <name>.gif (animados)
    showcase/               vitrine Vite: uma rota por componente (#/<folder>/<Name>) com dados fictícios
  scripts/capture.mjs       Playwright: prints + GIFs → media/
  docs/brainstorms/         este arquivo
```

Imports entre componentes: `@/components/<folder>/<Name>` (alias `@` → `src`).

## Mapa de nomes (origem → destino)

| Pasta | Origem (src/components/ds) | Destino |
|---|---|---|
| `buttons/` | Botao · BotaoIcone · BotaoAlternar | Button · IconButton · ToggleButton |
| `switch/` | Interruptor · coresInterruptor.ts | Switch · switchColors.ts |
| `dropdown/` | CampoEscolha · SeletorFiltro · CaixaFlutuante · AparecerInteiro · animacaoDropdown.ts · filtroLista.ts | Select · FilterSelect · Popover · ScrollIntoView · dropdownAnimation.ts · filterList.ts |
| `date-time/` | CampoData · CampoPeriodo · CampoHora · RodaHora · hora.ts · periodo.ts · (src/lib/calendarioNav.ts) | DatePicker · DateRangePicker · TimePicker · TimeWheel · time.ts · dateRange.ts · calendarNav.ts |
| `number-input/` | CampoNumero | NumberInput |
| `tables/` | TabelaDados · TabelaEstatistica | DataTable · StatsTable |
| `charts/` | GraficoArea · GraficoBarras · GraficoRosca · CalendarioCalor · CaixaDicaGrafico · DicaGrafico · eixoGrafico.ts · agruparOutros.ts | AreaChart · BarChart · DonutChart · CalendarHeatmap · ChartTooltipBox · ChartTooltip · chartAxis.ts · groupOthers.ts |
| `cards/` | Card · CardKpi · CardSemDado · CardDestaque · CardEditavel | Card · KpiCard · EmptyCard · HighlightCard · EditableCard |
| `tooltip/` | Dica · DicaBase · DicaRica · DicaAvatar · estiloDica.ts | Tooltip · TooltipBase · RichTooltip · AvatarTooltip · tooltipStyles.ts |
| `modal/` | Janela · rolagemJanela.ts | Modal · modalScroll.ts |
| `drawer/` | PainelLateral | Drawer |
| `tabs/` | Abas | Tabs |
| `badges/` | Pilula · PilulaCalor · ChipFiltro · ChipContador · estiloChip.ts | Pill · HeatPill · FilterChip · CounterChip · chipStyles.ts |
| `filters/` | BarraFiltros | FilterBar |
| `lists/` | ListaAgrupada · ListaPendencias | GroupedList · PendingList (tipo de `@/lib/home/pendenciasAbertas` vira tipo local genérico) |
| `progress/` | BarraProgresso | ProgressBar |
| `alerts/` | AvisoHalo | HaloAlert |
| `avatars/` | PresencaEquipe · CardOnline | TeamPresence · OnlineCard |
| `layout/` | AppShell · Sidebar · SidebarItem · Topbar · MenuUsuario · Fundo · navegacao.ts | AppShell · Sidebar · SidebarItem · Topbar · UserMenu · Background · navigation.ts |
| `type-picker/` | SeletorTipo · colunasSeletorTipo.ts · ordemTipos.ts | TypePicker · typePickerColumns.ts · typeOrder.ts |
| `animations/` | animacaoEntrada.ts | enterAnimation.ts |
| `glass/` | FiltroVidroLiquido · estiloVidroLiquido.ts · tokens/temas-vidro.css | LiquidGlassFilter · liquidGlassStyles.ts · glass-themes.css |

Base compartilhada: `tailwind-tema.ts` → `src/theme/tailwind-preset.ts`;
`tokens/*.css` → `src/tokens/base.css` (paleta neutra; temas de vidro só em `glass/`).

## Fora (negócio ou marca)

CartaoTicket, tomTicket, IconesEtiqueta, coresTagLead, KpiDoCatalogo,
PainelKpi, PainelComposicao, PainelSerie, PainelTabela, PainelEdicao,
BarraEdicao, personalizacao.ts, CardBoasVindas, Personagem, personagemCena,
personagens + imagens, logos, fonte Geomatrix (arquivos), fichas HTML de
`fundamentos/` e `componentes/`, `_meta/`, `modelos-de-pagina.md`, README/LEIAME/SKILL do painel.

## Execução

| Onda | Pacote | Modelo | Effort |
|---|---|---|---|
| 1 | Esqueleto: git, Vite+TS+Tailwind 3, preset, tokens neutros, cn, LICENSE, README raiz, `glass/` | sonnet | medium |
| 2 | Controles: buttons, switch, dropdown, date-time, number-input, badges, tabs | sonnet | medium |
| 2 | Dados: tables, charts, cards, lists, progress, alerts, avatars | sonnet | medium |
| 2 | Estrutura: modal, drawer, tooltip, filters, layout, type-picker, animations | sonnet | medium |
| 3 | Vitrine + capture.mjs + README por pasta | haiku | low |

Avaliação (orquestrador): `npx tsc --noEmit`, build da vitrine, busca por termos
do negócio, prints. Máx. 3 rodadas por pacote.
