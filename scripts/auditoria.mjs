// Auditoria automática em produção: celular (390px), Lighthouse, cabeçalhos e arquivos internos.
// Gera auditoria/relatorio.json, auditoria/relatorio.md e prints de celular em auditoria/celular/.
import { chromium } from "playwright";
import fs from "fs";
import { execFileSync } from "child_process";

const BASE = process.env.BASE_URL || "https://personal-fit-six.vercel.app";
const SAIDA = "auditoria";
fs.rmSync(`${SAIDA}/celular`, { recursive: true, force: true });
fs.mkdirSync(`${SAIDA}/celular`, { recursive: true });
const rel = { seguranca: [], base: BASE, data: new Date().toISOString(), celular: [], lighthouse: [], cabecalhos: {}, arquivos: [], publicas: [], erros: [] };

const browser = await chromium.launch();
async function ctxCelular() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: "pt-BR" });
  return ctx.newPage();
}
async function entrar(page, perfil) {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: perfil === "aluno" ? "Ver o app do aluno" : "Ver demonstração" }).first().click();
  await page.waitForURL(perfil === "aluno" ? /\/app/ : /\/painel/, { timeout: 30000 });
  await page.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith("pf-tour")) localStorage.setItem(k, "1"); for (const id of ["painel-inicio", "aluno-inicio"]) localStorage.setItem(`pf-tour-${id}`, "1"); });
}
async function medir(page, caminho, nome) {
  const errosConsole = [];
  page.removeAllListeners("console");
  page.on("console", (m) => { if (m.type() === "error") errosConsole.push(m.text().slice(0, 200)); });
  const resp = await page.goto(BASE + caminho, { waitUntil: "networkidle" }).catch((e) => ({ status: () => "ERRO " + e.message }));
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: "Pular" }).click({ timeout: 800 }).catch(() => {});
  const r = await page.evaluate(() => {
    const vis = (el) => { const b = el.getBoundingClientRect(); const s = getComputedStyle(el); return b.width > 0 && b.height > 0 && s.visibility !== "hidden" && s.display !== "none" && b.left > -100; };
    const pequenos = [...document.querySelectorAll("a, button, input:not([type=hidden]), select, summary, textarea")]
      .filter((el) => vis(el) && !el.closest(".creditos") && !el.closest(".rodape-pf") && !el.closest("p") && !el.closest("li") && !el.closest("td") && el.type !== "checkbox" && el.type !== "radio" && el.type !== "range")
      .map((el) => { const b = el.getBoundingClientRect(); return { t: (el.innerText || el.getAttribute("aria-label") || el.name || el.tagName).trim().slice(0, 40), w: Math.round(b.width), h: Math.round(b.height) }; })
      .filter((x) => x.h < 40 || x.w < 40);
    const fonte = [...document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea")]
      .filter(vis).map((el) => ({ n: el.name || el.getAttribute("aria-label") || "", f: parseFloat(getComputedStyle(el).fontSize) })).filter((x) => x.f < 16);
    return {
      larguraExtra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: document.querySelectorAll("h1").length,
      pequenos: pequenos.slice(0, 12), nPequenos: pequenos.length,
      fonteMenor16: fonte,
      imgSemAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
      titulo: document.title
    };
  });
  await page.screenshot({ path: `${SAIDA}/celular/${nome}.jpg`, type: "jpeg", quality: 70, fullPage: true });
  rel.celular.push({ nome, caminho, status: typeof resp?.status === "function" ? resp.status() : null, errosConsole, ...r });
}

try {
  // Páginas públicas
  const v = await ctxCelular();
  for (const [c, n] of [["/", "landing"], ["/entrar", "entrar"], ["/cadastro", "cadastro"], ["/entrar/recuperar", "recuperar"], ["/privacidade", "privacidade"], ["/termos", "termos"], ["/cookies", "cookies"], ["/pagina-que-nao-existe", "404"]]) await medir(v, c, "pub-" + n);

  const p = await ctxCelular();
  await entrar(p, "personal");
  // Segurança: personal comum NÃO pode abrir a área do dono
  for (const c of ["/admin", "/admin/planos", "/admin/personais/00000000-0000-4000-8000-000000000000"]) {
    const r = await p.goto(BASE + c, { waitUntil: "domcontentloaded" });
    rel.seguranca.push({ teste: `personal comum abre ${c}`, status: r?.status(), url: p.url().replace(BASE, ""), bloqueado: r?.status() === 404 || !p.url().includes("/admin") });
  }
  const rotas = ["/painel/dados/importar", "/painel/dados/importar?modulo=avaliacoes", "/painel", "/painel/alunos", "/painel/alunos/novo", "/painel/treinos", "/painel/treinos/exercicios", "/painel/financeiro", "/painel/financeiro/planos", "/painel/mensagens", "/painel/relatorios", "/painel/assinatura", "/painel/configuracoes", "/painel/equipe", "/painel/dados", "/painel/ajuda"];
  for (const c of rotas) await medir(p, c, "personal" + c.replaceAll("/", "-"));
  // Exportação (como o personal demo): cada formato precisa baixar
  rel.exportacao = [];
  for (const [mod, f] of [["alunos", "csv"], ["alunos", "xlsx"], ["avaliacoes", "pdf"], ["fichas", "json"], ["tudo", "zip"]]) {
    const r = await p.request.get(`${BASE}/painel/dados/exportar?modulo=${mod}&formato=${f}`);
    const corpo = await r.body();
    rel.exportacao.push({ modulo: mod, formato: f, status: r.status(), tipo: r.headers()["content-type"], bytes: corpo.length, inicio: corpo.slice(0, 4).toString("hex") });
  }
  await p.goto(BASE + "/painel/alunos", { waitUntil: "networkidle" });
  const hAluno = await p.locator('a[href^="/painel/alunos/"]').filter({ hasText: "Lucas" }).first().getAttribute("href").catch(() => null);
  if (hAluno) for (const s of ["", "/anamnese", "/chat"]) await medir(p, hAluno + s, "personal-aluno" + s.replace("/", "-"));
  await p.goto(BASE + "/painel/treinos", { waitUntil: "networkidle" });
  const hFicha = await p.locator('a[href^="/painel/treinos/"]:not([href*="exercicios"]):not([href*="nova"])').first().getAttribute("href").catch(() => null);
  if (hFicha) await medir(p, hFicha, "personal-ficha");

  const a = await ctxCelular();
  await entrar(a, "aluno");
  for (const c of ["/painel", "/painel/financeiro", "/admin"]) {
    const r = await a.goto(BASE + c, { waitUntil: "domcontentloaded" });
    rel.seguranca.push({ teste: `aluno abre ${c}`, status: r?.status(), url: a.url().replace(BASE, ""), bloqueado: r?.status() === 404 || !a.url().includes(c) });
  }
  for (const c of ["/app", "/app/historico", "/app/evolucao", "/app/chat", "/app/pagamentos", "/app/perfil", "/app/ajuda"]) await medir(a, c, "aluno" + c.replaceAll("/", "-"));
  await a.goto(BASE + "/app", { waitUntil: "networkidle" });
  const hTreino = await a.locator('a[href^="/app/treino/"]').first().getAttribute("href").catch(() => null);
  if (hTreino) await medir(a, hTreino, "aluno-treino");
} catch (e) {
  rel.erros.push(String(e?.stack || e).slice(0, 800));
} finally {
  await browser.close();
}

// Cabeçalhos de segurança e arquivos que não podem estar acessíveis
const h = await fetch(BASE + "/", { redirect: "manual" });
for (const k of ["content-security-policy", "strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy"]) rel.cabecalhos[k] = h.headers.get(k) ? "ok" : "FALTANDO";
const http = await fetch(BASE.replace("https://", "http://") + "/", { redirect: "manual" }).catch(() => null);
rel.cabecalhos.http_redireciona_https = http ? `${http.status} → ${http.headers.get("location") ?? ""}` : "sem resposta em http";
for (const c of ["/.env", "/.env.local", "/.git/config", "/supabase/migrations/20261108000001_base_multi_personal.sql", "/package.json", "/next.config.ts", "/_next/static/chunks/main.js.map"]) {
  const r = await fetch(BASE + c, { redirect: "manual" });
  rel.arquivos.push({ caminho: c, status: r.status, ok: r.status >= 300 });
}
for (const c of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/opengraph-image", "/icon.png", "/favicon.ico"]) {
  const r = await fetch(BASE + c);
  rel.publicas.push({ caminho: c, status: r.status, tipo: r.headers.get("content-type"), inicio: r.ok && /text|xml|json/.test(r.headers.get("content-type") ?? "") ? (await r.text()).slice(0, 400) : "" });
}

// Lighthouse (celular) nas páginas públicas
const chrome = chromium.executablePath();
for (const c of ["/", "/entrar", "/cadastro"]) {
  try {
    const arq = `${SAIDA}/lh${c === "/" ? "-inicio" : c.replace("/", "-")}.json`;
    execFileSync("npx", ["--yes", "lighthouse@12", BASE + c, "--quiet", "--output=json", `--output-path=${arq}`, "--chrome-flags=--headless=new --no-sandbox", "--only-categories=performance,accessibility,best-practices,seo"], { env: { ...process.env, CHROME_PATH: chrome }, stdio: "inherit", timeout: 180000 });
    const j = JSON.parse(fs.readFileSync(arq, "utf8"));
    const falhas = Object.values(j.audits).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode === "binary").map((x) => x.id);
    rel.lighthouse.push({
      pagina: c,
      performance: Math.round(j.categories.performance.score * 100), acessibilidade: Math.round(j.categories.accessibility.score * 100),
      boasPraticas: Math.round(j.categories["best-practices"].score * 100), seo: Math.round(j.categories.seo.score * 100),
      LCP_s: +(j.audits["largest-contentful-paint"].numericValue / 1000).toFixed(2), CLS: +j.audits["cumulative-layout-shift"].numericValue.toFixed(3),
      TBT_ms: Math.round(j.audits["total-blocking-time"].numericValue), falhas
    });
    fs.rmSync(arq);
  } catch (e) { rel.erros.push(`lighthouse ${c}: ${String(e).slice(0, 300)}`); }
}

fs.writeFileSync(`${SAIDA}/relatorio.json`, JSON.stringify(rel, null, 2));
const md = [
  `# Auditoria automática — ${rel.data}`, `Site: ${BASE}`, "",
  "## Lighthouse (celular)", "| Página | Perf. | Acess. | Boas práticas | SEO | LCP (s) | CLS |", "|---|---|---|---|---|---|---|",
  ...rel.lighthouse.map((l) => `| ${l.pagina} | ${l.performance} | ${l.acessibilidade} | ${l.boasPraticas} | ${l.seo} | ${l.LCP_s} | ${l.CLS} |`), "",
  "## Celular (390px)", "| Tela | Status | Rolagem lateral (px) | h1 | Alvos < 40px | Inputs < 16px | Erros console |", "|---|---|---|---|---|---|---|",
  ...rel.celular.map((c) => `| ${c.caminho} | ${c.status} | ${c.larguraExtra} | ${c.h1} | ${c.nPequenos} | ${c.fonteMenor16.length} | ${c.errosConsole.length} |`), "",
  "## Segurança (acesso indevido deve ser bloqueado)", ...rel.seguranca.map((x) => `- ${x.teste}: ${x.status} → ${x.url} ${x.bloqueado ? "✅ bloqueado" : "❌ ACESSOU"}`), "",
  "## Exportação (personal demo)", ...(rel.exportacao ?? []).map((x) => `- ${x.modulo}.${x.formato}: ${x.status} ${x.tipo} ${x.bytes} bytes`), "",
  "## Cabeçalhos", ...Object.entries(rel.cabecalhos).map(([k, v]) => `- ${k}: ${v}`), "",
  "## Arquivos internos (devem estar bloqueados)", ...rel.arquivos.map((a) => `- ${a.caminho}: ${a.status} ${a.ok ? "✅" : "❌"}`), "",
  "## Públicos", ...rel.publicas.map((a) => `- ${a.caminho}: ${a.status} ${a.tipo ?? ""}`), "",
  rel.erros.length ? "## Erros\n" + rel.erros.map((e) => "- " + e).join("\n") : ""
].join("\n");
fs.writeFileSync(`${SAIDA}/relatorio.md`, md);
console.log(md);
