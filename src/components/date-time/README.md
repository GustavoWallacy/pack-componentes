# Data e hora

Seletores de data, de intervalo de datas e de hora que nunca usam os inputs nativos do navegador (assim
têm a mesma aparência e o mesmo comportamento em qualquer lugar): `DatePicker`, `DateRangePicker` (com um
`DateRangePanel` para gavetas), `TimePicker` (digitável) e `TimeWheel` (roda estilo iPhone).

## Quando usar

- `DatePicker`: uma data em um formulário.
- `DateRangePicker`: um filtro de período com atalhos prontos e um calendário.
- `TimePicker`: uma hora que você pode digitar ou girar, opcionalmente limitada a uma grade (ex.: :00 / :30).
- `TimeWheel`: só a roda.

Os valores trafegam como strings: datas como ISO `yyyy-MM-dd`, horas como `HH:mm` (24 h).
Nunca use `new Date("yyyy-MM-dd")`: a data cai no dia anterior a oeste do UTC.
Passe `today` de fora para que os componentes nunca leiam o relógio.

Exibição: datas curtas como `dd/MM` e completas como `dd/MM/yyyy`; meses e dias da semana em português;
a semana começa na segunda-feira.

## Arquivos a copiar

- `DatePicker.tsx`, `DateRangePicker.tsx`, `TimePicker.tsx`, `TimeWheel.tsx`
- `dateRange.ts`, `time.ts`, `calendarNav.ts`
- Da pasta `@/components/dropdown/`: `Popover.tsx`, `dropdownAnimation.ts`, `filterList.ts` (+ `FilterSelect.tsx`, que o `filterList.ts` importa como tipo), `ScrollIntoView.tsx`
- `src/theme/tailwind-preset.ts` e `src/tokens/base.css`

## Dependências npm

`react`, `date-fns`, `framer-motion`, `lucide-react`.

## Uso

```tsx
import { DatePicker } from "@/components/date-time/DatePicker";
import { DateRangePicker } from "@/components/date-time/DateRangePicker";
import { TimePicker } from "@/components/date-time/TimePicker";

<DatePicker label="Vencimento" value={due} today="2026-10-16" onChange={setDue} />

<DateRangePicker value={range} onChange={setRange} today="2026-10-16"
  defaultValue={defaultRange}
  presets={[{ id: "7d", label: "Últimos 7 dias", range: { from: "2026-10-10", to: "2026-10-16" } }]} />

<TimePicker label="Hora de início" value={start} onChange={setStart}
  grid={{ hours: [9, 10, 11, 12], minutes: [0, 30] }} />
```

## Props

### DatePicker

| Prop | Tipo | Observação |
|---|---|---|
| `label` | `string` | Nome do campo, dentro da caixa. |
| `value` | `string \| null` | Data ISO. Sem valor, o calendário não marca nenhum dia. |
| `today` | `string` | ISO; marca hoje e é onde o calendário abre quando não há valor. |
| `onChange` | `(iso: string) => void` | Um clique escolhe e fecha. |
| `empty` | `string` | Padrão `"Escolher data"`. |

O botão "Aplicar" fica em destaque quando está habilitado.

### DateRangePicker

| Prop | Tipo | Observação |
|---|---|---|
| `value` / `onChange` | `DateRange` (`{ from, to }`) | |
| `presets` | `DateRangePreset[]` | `{ id, label, range }`. O chevron abre os atalhos; "Personalizado" abre o calendário. |
| `defaultValue` | `DateRange` | Fora dele, o campo parece ativo. |
| `today` | `string` | ISO. |
| `align` | `"left" \| "right"` | Padrão `"left"`. |

`DateRangePanel` (mesmas props, menos `defaultValue`/`align`, mais `onApplied`) é o painel de atalhos
mais calendário para uma gaveta no celular. `Calendar` também é exportado (o modo `single` escolhe um dia;
`unset?: boolean` começa sem nenhum dia marcado). `dateRange.ts` exporta `shortDate` (dd/MM),
`fullDate` (dd/MM/yyyy) e `dateRangeLabel`: edite-os para mudar o formato da data.

### TimePicker

| Prop | Tipo | Observação |
|---|---|---|
| `label` | `string` | |
| `value` | `string \| null` | `"HH:mm"`. |
| `onChange` | `(hhmm: string) => void` | |
| `grid` | `{ hours: number[]; minutes: number[] }` | Só esses horários; o texto digitado é ajustado ao mais próximo. |
| `empty` | `string` | Placeholder, padrão `"--:--"`. |

Aceita digitação como "930", "14:30", "14h30", "2:30 pm", "2pm". Aplica com Enter ou ao sair do campo;
texto inválido volta ao valor anterior. A roda fecha quando o foco sai do seletor. `time.ts` exporta os
auxiliares puros (`parseTime`, `addMinutes`, `snapToGrid`, `stepInGrid`, `gridTimes`, `shortTime`).

### TimeWheel

| Prop | Tipo | Observação |
|---|---|---|
| `value` | `string \| null` | `"HH:mm"`. |
| `onChange` | `(hhmm: string) => void` | Dispara toda vez que uma coluna para. |
| `grid` | `TimeGrid` | Padrão: o dia inteiro. Coluna incompleta não dá a volta. |
| `label` | `string` | Nome acessível, padrão `"Horário"`. |

## Teclado e acessibilidade

- Os dias do calendário são botões com `aria-pressed` e `aria-label` com a data completa; o título faz a navegação dias > meses > anos.
- `TimePicker` é um campo `combobox`: setas para cima/baixo andam (de 5 em 5 minutos ou pela grade), Enter confirma.
- As colunas do `TimeWheel` são `spinbutton`s: arrastar, arremessar, roda do mouse, setas, PageUp/PageDown, Home/End; vibração leve em dispositivos de toque; respeita o movimento reduzido.
- As semanas começam na segunda-feira. Os nomes de meses e dias da semana estão em pt-BR, em constantes no topo de `DateRangePicker.tsx` e `calendarNav.ts` (edite para outro idioma).

## Prévia

![date-picker desktop](./media/date-picker-desktop.png)
![date-picker celular](./media/date-picker-mobile.png)
![date-picker animação](./media/date-picker.gif)
![date-range-picker desktop](./media/date-range-picker-desktop.png)
![date-range-picker celular](./media/date-range-picker-mobile.png)
![date-range-picker animação](./media/date-range-picker.gif)
![time-picker desktop](./media/time-picker-desktop.png)
![time-picker celular](./media/time-picker-mobile.png)
![time-picker animação](./media/time-picker.gif)
![time-wheel desktop](./media/time-wheel-desktop.png)
![time-wheel celular](./media/time-wheel-mobile.png)
![time-wheel animação](./media/time-wheel.gif)
