import type { MouseEvent, ReactNode } from "react";

export type DataTableColumn<T> = {
  key: string;
  label: string;
  /** Numeric column: monospace, right-aligned. */
  numeric?: boolean;
  /** Running text (e.g. a description): in the mobile card it takes the full row, label on top. */
  text?: boolean;
  /** Hidden below 950px when the table uses `mobile="row"`. */
  hideOnMobile?: boolean;
  render: (row: T) => ReactNode;
};

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Message shown when there are no rows. */
  empty?: string;
  /** Row click (cross-filter, open details). Ctrl/Cmd come on the event. */
  onRowClick?: (row: T, event: MouseEvent) => void;
  /** Keys of the selected rows: they stay highlighted and the others fade. */
  selected?: string[];
  /** Row that needs attention (e.g. a mismatch): amber stripe on the left. */
  attention?: (row: T) => boolean;
  /** Max height with scroll and sticky header (literal class, e.g. "max-h-96"). */
  maxHeight?: string;
  /**
   * Mobile (<950px): "card" (default) = each row becomes a card; "row" = the
   * table itself, one record per 40px row, without the `hideOnMobile` columns
   * (the 1st column takes the leftover width and truncates with "...").
   */
  mobile?: "card" | "row";
};

// Dense table (mono header, rows sized by --row-h, numbers on the right). On
// mobile (<950px) each row becomes a card: the 1st column is the title and the
// others become label/value pairs, so the column list is written only once.
// Scrolling never shows a scrollbar: it scrolls with wheel, touch and keyboard.
export function DataTable<T>({
  columns, rows, rowKey, empty = "Sem dados para este período.", onRowClick, selected = [], attention, maxHeight = "", mobile = "card",
}: DataTableProps<T>) {
  const asRow = mobile === "row";
  if (rows.length === 0) return <p className="helper py-4 text-center">{empty}</p>;
  const [first, ...rest] = columns;
  const hasSelection = selected.length > 0;
  const state = (r: T) => {
    const sel = selected.includes(rowKey(r));
    return [
      sel ? "bg-acento-soft" : "",
      hasSelection && !sel ? "opacity-50" : "",
      attention?.(r) ? "bg-[color-mix(in_srgb,var(--semantic-warn)_8%,transparent)] shadow-[inset_3px_0_0_var(--semantic-warn)]" : "",
    ].join(" ");
  };

  return (
    <>
      <div className={`overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${asRow ? "" : "max-[949px]:hidden"} ${maxHeight}`}>
        <table data-filter-source={onRowClick ? "" : undefined} className={`w-full border-collapse text-sm ${asRow ? "max-[949px]:table-fixed" : ""}`}>
          <thead className={maxHeight ? "sticky top-0 z-[1] bg-surface-2" : undefined}>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  className={`label-micro border-b px-3 py-2 font-medium ${c.numeric ? "text-right" : "text-left"} ${
                    asRow && c.hideOnMobile ? "max-[949px]:hidden" : ""
                  } ${asRow && c.numeric ? "max-[949px]:w-24" : ""}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={rowKey(r)}
                onClick={onRowClick ? (e) => onRowClick(r, e) : undefined}
                // Keyboard: Tab reaches the row, Enter/Space does what a click does.
                tabIndex={onRowClick ? 0 : undefined}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
                        e.preventDefault();
                        e.currentTarget.click();
                      }
                    : undefined
                }
                aria-selected={onRowClick ? selected.includes(rowKey(r)) : undefined}
                data-filter-cross={onRowClick ? "" : undefined}
                className={`h-linha border-b border-[color:var(--line-0)] transition-opacity duration-120 last:border-b-0 hover:bg-acento-soft ${asRow ? "max-[949px]:h-10" : ""} ${onRowClick ? "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--accent-color)]" : ""} ${state(r)}`}
              >
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={`px-3 ${c.numeric ? "mono whitespace-nowrap text-right" : "text-fg-1"} ${asRow && c.hideOnMobile ? "max-[949px]:hidden" : ""}`}
                  >
                    {c.render(r)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!asRow && <ul data-filter-source={onRowClick ? "" : undefined} className={`flex flex-col gap-2 overflow-y-auto [scrollbar-width:none] min-[950px]:hidden [&::-webkit-scrollbar]:hidden ${maxHeight}`}>
        {rows.map((r) => {
          const content = (
            <>
              <span className="truncate text-sm font-medium text-fg-1">{first.render(r)}</span>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-1">
                {rest.map((c) => (
                  <div
                    key={c.key}
                    className={c.text ? "col-span-2 flex flex-col gap-0.5" : "flex items-center justify-between gap-2"}
                  >
                    <dt className="label-micro">{c.label}</dt>
                    <dd className={c.numeric ? "mono text-sm text-fg-1" : "text-sm text-fg-1"}>{c.render(r)}</dd>
                  </div>
                ))}
              </dl>
            </>
          );
          const box = `flex w-full flex-col gap-2 rounded border border-[color:var(--line-1)] bg-surface-2 p-3 text-left ${state(r)}`;
          return (
            <li key={rowKey(r)}>
              {onRowClick ? (
                <button
                  type="button"
                  onClick={(e) => onRowClick(r, e)}
                  aria-pressed={selected.includes(rowKey(r))}
                  data-filter-cross=""
                  className={`${box} focus-visible:shadow-focus focus-visible:outline-none`}
                >
                  {content}
                </button>
              ) : (
                <div className={box}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>}
    </>
  );
}
