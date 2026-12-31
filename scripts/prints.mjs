// Tira os prints das telas (conta demo, dados fictícios) para a central de ajuda e a vitrine.
// Roda no GitHub Actions (workflow "Prints das telas") ou localmente: node scripts/prints.mjs
import { chromium } from "playwright";
import fs from "fs";

const BASE = process.env.BASE_URL || "https://personal-fit-six.vercel.app";
const SAIDA = process.env.SAIDA || "imagens";
fs.mkdirSync(SAIDA, { recursive: true });

const browser = await chromium.launch();
const feitos = [];

async function novaPagina(celular) {
  const ctx = await browser.newContext(
    celular
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "pt-BR" }
      : { viewport: { width: 1366, height: 860 }, locale: "pt-BR" }
  );
  return ctx.newPage();
}

async function entrar(page, perfil) {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: perfil === "aluno" ? "Ver o app do aluno" : "Ver demonstração" }).first().click();
  await page.waitForURL(perfil === "aluno" ? /\/app/ : /\/painel/, { timeout: 30000 });
  // Marca todos os tours como vistos para não cobrir a tela.
  await page.evaluate(() => { for (const id of ["painel-inicio", "aluno-inicio"]) localStorage.setItem(`pf-tour-${id}`, "1"); });
  await page.getByRole("button", { name: "Pular" }).click({ timeout: 2000 }).catch(() => {});
}

async function print(page, caminho, nome) {
  await page.goto(BASE + caminho, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Recusar" }).first().click({ timeout: 1500 }).catch(() => {});
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${SAIDA}/${nome}.jpg`, type: "jpeg", quality: 82 });
  feitos.push(nome);
}

try {
  // Visitante
  const v = await novaPagina(false);
  await print(v, "/", "landing");
  const planos = v.locator("#planos");
  if (await planos.count()) { await planos.screenshot({ path: `${SAIDA}/planos.jpg`, type: "jpeg", quality: 82 }); feitos.push("planos"); }
  const vm = await novaPagina(true);
  await print(vm, "/", "celular-landing");

  // Personal (computador)
  const p = await novaPagina(false);
  await entrar(p, "personal");
  await print(p, "/painel", "inicio");
  // Radar de treino: recorte do quadro com a primeira mensagem pronta aberta
  const radar = p.locator('[data-tour="sumidos"]');
  if (await radar.count()) {
    await radar.locator(".radar-msg summary").first().click().catch(() => {});
    await p.waitForTimeout(300);
    await radar.screenshot({ path: `${SAIDA}/radar-treino.jpg`, type: "jpeg", quality: 82 });
    feitos.push("radar-treino");
  }
  await print(p, "/painel/alunos", "alunos");
  const hrefAluno = await p.locator('a[href^="/painel/alunos/"]').filter({ hasText: "Lucas" }).first().getAttribute("href");
  await print(p, hrefAluno, "aluno");
  const hrefSessao = await p.locator(`a[href^="${hrefAluno}/sessoes/"]`).first().getAttribute("href").catch(() => null);
  if (hrefSessao) await print(p, hrefSessao, "sessao");
  await print(p, `${hrefAluno}/anamnese`, "anamnese");
  await print(p, `${hrefAluno}/importar-avaliacoes`, "importar-avaliacoes");
  await print(p, "/painel/treinos", "fichas");
  const hrefFicha = await p.locator('a[href^="/painel/treinos/"]:not([href*="exercicios"])').first().getAttribute("href").catch(() => null);
  if (hrefFicha) await print(p, hrefFicha, "ficha");
  await print(p, "/painel/treinos/exercicios", "biblioteca");
  await print(p, "/painel/financeiro", "financeiro");
  await print(p, "/painel/mensagens", "mensagens");
  await print(p, "/painel/relatorios", "relatorios");
  await print(p, "/painel/assinatura", "assinatura");
  await print(p, "/painel/configuracoes", "ajustes");
  await print(p, "/painel/ajuda", "central-ajuda");
  await print(p, "/painel/dados", "dados");
  await print(p, "/painel/dados/importar", "importar");
  await print(p, "/painel/equipe", "equipe");
  await print(p, "/painel/assistente", "assistente");
  // pergunta de exemplo no chat do assistente
  await p.getByLabel("Sua pergunta").fill("Quem está atrasado?").catch(() => {});
  await p.getByRole("button", { name: "Perguntar" }).click().catch(() => {});
  await p.getByText("Você: Quem está atrasado?").waitFor({ timeout: 15000 }).catch(() => {});
  await p.screenshot({ path: `${SAIDA}/assistente-pergunta.jpg`, type: "jpeg", quality: 82, fullPage: true });
  feitos.push("assistente-pergunta");

  // Aluno (celular)
  const a = await novaPagina(true);
  await entrar(a, "aluno");
  await print(a, "/app", "aluno-inicio");
  const hrefTreino = await a.locator('a[href^="/app/treino/"]').first().getAttribute("href");
  await print(a, hrefTreino, "aluno-treino");
  await print(a, "/app/historico", "aluno-historico");
  await print(a, "/app/evolucao", "aluno-evolucao");
  await print(a, "/app/chat", "aluno-chat");
  await print(a, "/app/pagamentos", "aluno-pagamentos");
  await print(a, "/app/perfil", "aluno-perfil");

  // Personal (celular), para a vitrine
  const m = await novaPagina(true);
  await entrar(m, "personal");
  await print(m, "/painel", "celular-painel");
  await print(m, "/painel/assistente", "celular-assistente");
} finally {
  await browser.close();
}
console.log(`${feitos.length} prints: ${feitos.join(", ")}`);
