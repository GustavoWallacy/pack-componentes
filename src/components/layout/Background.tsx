// Canonical app background: surface-0 + radial glow (--bg-glow, disappears in
// themes without glass) + a 24px dot grid. `bg-fixed` ties the layers to the
// window: the active SidebarItem repeats the same classes, so its cutout
// "leaks" this background without a seam.
export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-surface-0 bg-canvas bg-tam-canvas bg-fixed"
    />
  );
}
