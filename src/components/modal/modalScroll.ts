// Scrolling INSIDE every modal-like surface (Modal, Drawer, filter sheets).
// A box with rounded corners must never scroll itself: with overflow-y-auto on
// it, the browser scrollbar is painted on the border and cuts across the
// corner and the outline. The pattern:
// - the box (glass, border, radius) takes MODAL_FRAME_SCROLL: it clips the
//   overflow and keeps the scrollbar away from the edge (pr-1) and the corners (py-2);
// - the content goes in a child with SCROLL_AREA: it scrolls there, with a thin
//   scrollbar in the theme's line color (it fades into the background at rest).
// Used by Modal and Drawer; a bottom sheet that scrolls between a header and a
// footer only needs THIN_SCROLLBAR.

export const THIN_SCROLLBAR = "[scrollbar-width:thin] [scrollbar-color:var(--line-2)_transparent]";

export const MODAL_FRAME_SCROLL = "overflow-hidden py-2 pr-1";

export const SCROLL_AREA = `min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain ${THIN_SCROLLBAR}`;
