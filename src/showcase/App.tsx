import { Suspense, useEffect, useState } from "react";
import { registry } from "./registry";

// Hash routing: #/<folder>/<Name>
function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash.replace(/^#\/?/, ""));
  useEffect(() => {
    const onChange = () => setHash(window.location.hash.replace(/^#\/?/, ""));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export function App() {
  const route = useHashRoute();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const current = registry.find((e) => `${e.folder}/${e.name}` === route) ?? registry[0];
  const folders = [...new Set(registry.map((e) => e.folder))];

  return (
    <div className="flex min-h-screen bg-surface-0 text-fg-1">
      <nav className="hidden w-sidebar shrink-0 border-r border-line-1 bg-sidebar p-3 md:block">
        <div className="mb-4 flex items-center justify-between">
          <span className="h3">pack-componentes</span>
          <button
            onClick={() => setDark((d) => !d)}
            className="rounded border border-line-1 px-2 py-1 text-xs text-fg-2 hover:border-line-2"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
        {folders.map((folder) => (
          <div key={folder} className="mb-3">
            <div className="label-micro mb-1">{folder}</div>
            {registry
              .filter((e) => e.folder === folder)
              .map((e) => (
                <a
                  key={e.name}
                  href={`#/${e.folder}/${e.name}`}
                  data-active={e === current}
                  className="block rounded-nav px-2 py-1 text-sm text-fg-2 hover:bg-surface-3 data-[active=true]:bg-surface-3 data-[active=true]:text-fg-1"
                >
                  {e.name}
                </a>
              ))}
          </div>
        ))}
      </nav>
      <main className="min-w-0 flex-1 bg-canvas bg-tam-canvas p-4 md:p-6">
        {/* Below md the sidebar is hidden: a native select navigates instead. */}
        <select
          aria-label="Component"
          value={`${current.folder}/${current.name}`}
          onChange={(ev) => (window.location.hash = `#/${ev.target.value}`)}
          className="mb-3 w-full rounded border border-line-1 bg-surface-1 px-2 py-1.5 text-sm text-fg-1 md:hidden"
        >
          {registry.map((e) => (
            <option key={`${e.folder}/${e.name}`} value={`${e.folder}/${e.name}`}>
              {e.folder} / {e.name}
            </option>
          ))}
        </select>
        <h1 className="h1 mb-4">{current.name}</h1>
        <div data-demo-root>
          <Suspense fallback={<div className="helper">Loading...</div>}>
            <current.demo />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
