import { Suspense, useEffect, useRef, useState } from "react";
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

  // Troca de componente: a página volta ao topo (o menu tem rolagem própria,
  // então o item clicado continua à vista e o componente aparece inteiro).
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    window.scrollTo({ top: 0 });
    navRef.current
      ?.querySelector<HTMLElement>("[data-active=true]")
      ?.scrollIntoView({ block: "nearest" });
  }, [current]);

  return (
    <div className="flex min-h-dvh bg-surface-0 text-fg-1">
      <nav
        ref={navRef}
        className="sticky top-0 hidden h-dvh w-sidebar shrink-0 overflow-y-auto overscroll-contain border-r border-line-1 bg-sidebar p-3 md:block"
      >
        <div className="sticky -top-3 z-10 -mx-3 -mt-3 mb-3 flex items-center justify-between border-b border-line-1 bg-sidebar px-3 py-3">
          <span className="h3">pack-componentes</span>
          <button
            onClick={() => setDark((d) => !d)}
            className="rounded border border-line-1 px-2 py-1 text-xs text-fg-2 hover:border-line-2"
          >
            {dark ? "Claro" : "Escuro"}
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
      <main className="min-w-0 flex-1 bg-canvas bg-tam-canvas px-4 py-6 md:px-10 md:py-10">
        <div className="mx-auto w-full max-w-4xl">
          {/* Abaixo de md o menu some: um select nativo navega no lugar dele. */}
          <select
            aria-label="Componente"
            value={`${current.folder}/${current.name}`}
            onChange={(ev) => (window.location.hash = `#/${ev.target.value}`)}
            className="mb-4 w-full rounded border border-line-1 bg-surface-1 px-2 py-1.5 text-sm text-fg-1 md:hidden"
          >
            {registry.map((e) => (
              <option key={`${e.folder}/${e.name}`} value={`${e.folder}/${e.name}`}>
                {e.folder} / {e.name}
              </option>
            ))}
          </select>
          <header className="mb-6">
            <div className="label-micro mb-1">{current.folder}</div>
            <h1 className="h1">{current.name}</h1>
          </header>
          <div data-demo-root>
            <Suspense fallback={<div className="helper">Carregando...</div>}>
              <current.demo />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
