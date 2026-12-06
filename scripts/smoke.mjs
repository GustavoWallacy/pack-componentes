// Varredura rápida da vitrine: abre cada componente (desktop e celular),
// clica em tudo que é clicável dentro da demo e junta erros de console/página.
// Uso: node scripts/smoke.mjs [pasta]   (precisa do `npm run dev` na 5173)
import { chromium } from "playwright";
const BASE = process.env.SMOKE_URL ?? "http://localhost:5173/";
const only = process.argv[2];

const browser = await chromium.launch();
// As rotas saem do próprio menu da vitrine (o mesmo registry que ela usa).
const probe = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await probe.goto(BASE);
await probe.waitForSelector("nav a[href^='#/']");
const routes = (await probe.$$eval("nav a[href^='#/']", (as) => as.map((a) => a.getAttribute("href").slice(2))))
  .filter((r) => !only || r.startsWith(only + "/"));
await probe.close();

const report = [];
for (const [label, viewport] of [["desktop", { width: 1280, height: 800 }], ["mobile", { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport });
  let errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  for (const route of routes) {
    errors = [];
    await page.goto(`${BASE}#/${route}`);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);
    const root = page.locator("[data-demo-root]");
    const empty = (await root.innerText()).trim().length === 0;
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const clickables = root.locator("button:visible, [role=button]:visible, [role=combobox]:visible, [role=tab]:visible, [role=switch]:visible");
    const n = Math.min(await clickables.count(), 25);
    for (let i = 0; i < n; i++) {
      try {
        await clickables.nth(i).click({ timeout: 1500 });
        await page.waitForTimeout(120);
        await page.keyboard.press("Escape");
      } catch {
        /* coberto por outra camada: segue */
      }
    }
    if (errors.length || empty || overflow) {
      report.push({ viewport: label, route, empty, overflow, errors: [...new Set(errors)].slice(0, 5) });
    }
  }
  await page.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 2));
console.log(`rotas: ${routes.length} · com problema: ${report.length}`);
