// Gera as mídias dos READMEs (desktop, mobile e GIF) a partir da vitrine.
//
//   npm run capture            -> todas as pastas
//   npm run capture buttons    -> só src/components/buttons
//
// Sobe o Vite na porta 5199, lê os placeholders "](./media/...)" de cada
// src/components/<folder>/README.md e grava os arquivos com o mesmo nome.
// Os GIFs saem direto do Playwright + gifenc (sem ffmpeg).
import { spawn, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import gifenc from "gifenc";
import pngjs from "pngjs";

// gifenc e pngjs são CommonJS: os exports nomeados não são detectados pelo ESM.
const { GIFEncoder, applyPalette, quantize } = gifenc;
const { PNG } = pngjs;

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const COMPONENTS = join(ROOT, "src", "components");
const PORT = 5199;
const BASE = `http://localhost:${PORT}/`;
const FILTER = process.argv[2];

const DESKTOP = { width: 1280, height: 800 };
const MOBILE = { width: 390, height: 844, dpr: 2 };
const GIF = { width: 800, height: 600, frames: 25, fps: 10, triggerAt: 2 };

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

// ---------- registro (lido do código-fonte, sem importar TS) ----------
function readRegistry() {
  const dir = join(ROOT, "src", "showcase", "registry");
  const texts = [
    readFileSync(join(ROOT, "src", "showcase", "registry.ts"), "utf8"),
    ...readdirSync(dir).map((f) => readFileSync(join(dir, f), "utf8")),
  ].join("\n");
  const entries = [];
  for (const m of texts.matchAll(/folder:\s*"([^"]+)",\s*name:\s*"([^"]+)"/g)) entries.push({ folder: m[1], name: m[2] });
  for (const m of texts.matchAll(/\be\("([^"]+)",\s*"([^"]+)"/g)) entries.push({ folder: m[1], name: m[2] });
  return entries;
}

// ---------- placeholders dos READMEs ----------
function readPlaceholders() {
  const items = [];
  for (const folder of readdirSync(COMPONENTS)) {
    if (FILTER && folder !== FILTER) continue;
    const readme = join(COMPONENTS, folder, "README.md");
    if (!existsSync(readme)) continue;
    const seen = new Set();
    for (const m of readFileSync(readme, "utf8").matchAll(/\]\(\.\/media\/([^)\s]+)\)/g)) {
      const file = m[1];
      if (seen.has(file)) continue;
      seen.add(file);
      const parsed = file.match(/^(.+?)(?:-(desktop|mobile))?\.(png|gif)$/);
      if (!parsed) continue;
      const [, base, suffix, ext] = parsed;
      const kind = ext === "gif" ? "gif" : suffix;
      items.push({ folder, base, file, kind, out: join(COMPONENTS, folder, "media", file) });
    }
  }
  return items;
}

// ---------- servidor Vite ----------
function startVite() {
  const child = spawn("npx", ["vite", "--port", String(PORT), "--strictPort"], {
    cwd: ROOT,
    shell: true,
    stdio: "ignore",
  });
  return child;
}

function stopVite(child) {
  if (!child || child.exitCode !== null) return;
  try {
    if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    else child.kill("SIGTERM");
  } catch {
    /* já encerrado */
  }
}

async function waitForVite(timeoutMs = 90_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(BASE);
      if (r.ok) return;
    } catch {
      /* ainda subindo */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Vite não respondeu em ${BASE} em ${timeoutMs / 1000}s`);
}

// ---------- captura ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Dentro do elemento marcado, prefere o controle clicável (botão, combobox, input).
function innerTarget(loc) {
  return loc.locator('button, [role="button"], [role="combobox"], input, a, [tabindex="0"]').first();
}

async function runTrigger(page) {
  const hover = page.locator("[data-capture-hover]").first();
  if ((await hover.count()) > 0) {
    const inner = innerTarget(hover);
    const target = (await inner.count()) > 0 ? inner : hover;
    await target.hover({ timeout: 5000 });
    return;
  }
  const click = page.locator("[data-capture-trigger]").first();
  if ((await click.count()) > 0) {
    const inner = innerTarget(click);
    const target = (await inner.count()) > 0 ? inner : click;
    await target.click({ timeout: 5000 });
  }
}

async function captureStill(browser, url, item) {
  const isMobile = item.kind === "mobile";
  const context = await browser.newContext({
    viewport: isMobile ? { width: MOBILE.width, height: MOBILE.height } : DESKTOP,
    deviceScaleFactor: isMobile ? MOBILE.dpr : 1,
  });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "load", timeout: 60_000 });
    await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
    await sleep(800);
    const root = page.locator("[data-demo-root]").first();
    if ((await root.count()) > 0) await root.screenshot({ path: item.out, timeout: 30_000 });
    else await page.screenshot({ path: item.out, fullPage: true });
  } finally {
    await context.close();
  }
}

async function captureGif(browser, url, item) {
  const context = await browser.newContext({ viewport: { width: GIF.width, height: GIF.height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
    // Grava desde o início da montagem: a animação de entrada fica no GIF.
    await page.waitForSelector("[data-demo-root] *", { timeout: 20_000 });
    const frames = [];
    const frameMs = 1000 / GIF.fps;
    for (let i = 0; i < GIF.frames; i++) {
      const t0 = Date.now();
      if (i === GIF.triggerAt) await runTrigger(page).catch((e) => console.warn(`    (trigger ignorado: ${e.message.split("\n")[0]})`));
      frames.push(await page.screenshot({ type: "png", timeout: 10_000 }));
      const spent = Date.now() - t0;
      if (spent < frameMs) await sleep(frameMs - spent);
    }
    const encoder = GIFEncoder();
    for (const buf of frames) {
      const png = PNG.sync.read(buf);
      const rgba = png.data;
      const palette = quantize(rgba, 256);
      const index = applyPalette(rgba, palette);
      encoder.writeFrame(index, png.width, png.height, { palette, delay: 100 });
    }
    encoder.finish();
    writeFileSync(item.out, Buffer.from(encoder.bytes()));
  } finally {
    await context.close();
  }
}

// ---------- main ----------
async function main() {
  const registry = readRegistry();
  const placeholders = readPlaceholders();
  if (placeholders.length === 0) {
    console.log(FILTER ? `Nenhum placeholder em ${FILTER}` : "Nenhum placeholder encontrado");
    return;
  }

  // Mapeia cada placeholder à rota (kebab do nome do componente).
  const jobs = [];
  const unmapped = [];
  for (const p of placeholders) {
    const entry = registry.find((e) => e.folder === p.folder && kebab(e.name) === p.base);
    if (!entry) {
      unmapped.push(`${p.folder}/${p.file}`);
      continue;
    }
    mkdirSync(dirname(p.out), { recursive: true });
    jobs.push({ ...p, url: `${BASE}#/${entry.folder}/${entry.name}` });
  }

  const vite = startVite();
  const done = [];
  const failed = [];
  let browser;
  try {
    await waitForVite();
    browser = await chromium.launch({ headless: true });
    // Aquecimento: o Vite pode otimizar dependências e recarregar na primeira visita.
    const warm = await browser.newPage();
    await warm.goto(BASE, { waitUntil: "load", timeout: 90_000 }).catch(() => {});
    await warm.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => {});
    await warm.close();

    for (const job of jobs) {
      const rel = `${job.folder}/media/${job.file}`;
      try {
        if (job.kind === "gif") await captureGif(browser, job.url, job);
        else await captureStill(browser, job.url, job);
        done.push(job);
        console.log(`ok   ${rel}`);
      } catch (err) {
        failed.push({ rel, err: err.message.split("\n")[0] });
        console.log(`FAIL ${rel}: ${err.message.split("\n")[0]}`);
      }
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    stopVite(vite);
  }

  const gifs = done.filter((j) => j.kind === "gif").length;
  const imgs = done.length - gifs;
  const missing = placeholders.filter((p) => !existsSync(p.out)).map((p) => `${p.folder}/media/${p.file}`);
  console.log("\n--- resumo ---");
  console.log(`imagens geradas: ${imgs}`);
  console.log(`gifs gerados:    ${gifs}`);
  console.log(`falhas:          ${failed.length}`);
  for (const f of failed) console.log(`  - ${f.rel}: ${f.err}`);
  if (unmapped.length) {
    console.log(`sem rota no registry (${unmapped.length}):`);
    for (const u of unmapped) console.log(`  - ${u}`);
  }
  console.log(`placeholders sem arquivo (${missing.length}):`);
  for (const m of missing) console.log(`  - ${m}`);
  if (failed.length || missing.length || unmapped.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
