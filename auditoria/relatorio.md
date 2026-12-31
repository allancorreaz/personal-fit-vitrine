# Auditoria automática — 2026-12-31T12:36:20.301Z
Site: https://personal-fit-six.vercel.app

## Lighthouse (celular)
| Página | Perf. | Acess. | Boas práticas | SEO | LCP (s) | CLS |
|---|---|---|---|---|---|---|
| / | 97 | 100 | 100 | 100 | 2.41 | 0 |
| /entrar | 98 | 100 | 100 | 100 | 2.26 | 0 |

## Celular (390px)
| Tela | Status | Rolagem lateral (px) | h1 | Alvos < 40px | Inputs < 16px | Erros console |
|---|---|---|---|---|---|---|
| / | 200 | 0 | 1 | 0 | 0 | 0 |
| /entrar | 200 | 0 | 1 | 1 | 0 | 0 |
| /cadastro | 200 | 0 | 1 | 2 | 0 | 0 |
| /entrar/recuperar | 200 | 0 | 1 | 0 | 0 | 0 |
| /privacidade | 200 | 0 | 1 | 3 | 0 | 0 |
| /termos | 200 | 0 | 1 | 3 | 0 | 0 |
| /cookies | 200 | 0 | 1 | 3 | 0 | 0 |
| /pagina-que-nao-existe | 404 | 0 | 1 | 1 | 0 | 1 |
| /painel/dados/importar | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/dados/importar?modulo=avaliacoes | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel | 200 | 0 | 1 | 8 | 0 | 0 |
| /painel/alunos | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/alunos/novo | 200 | 0 | 1 | 1 | 0 | 0 |
| /painel/treinos | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/treinos/exercicios | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/financeiro | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/financeiro/planos | 200 | 0 | 1 | 1 | 0 | 0 |
| /painel/mensagens | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/relatorios | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/assinatura | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/configuracoes | 200 | 0 | 1 | 2 | 0 | 0 |
| /painel/equipe | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/dados | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/ajuda | 200 | 0 | 1 | 3 | 0 | 0 |
| /painel/alunos/88edb5d7-254d-428d-8947-71a387860754 | 200 | 0 | 1 | 7 | 0 | 0 |
| /painel/alunos/88edb5d7-254d-428d-8947-71a387860754/anamnese | 200 | 0 | 1 | 0 | 0 | 0 |
| /painel/alunos/88edb5d7-254d-428d-8947-71a387860754/chat | 200 | 0 | 1 | 1 | 0 | 0 |
| /painel/treinos/a3c0053a-d876-4adf-a251-dfc174a6789e | 200 | 0 | 1 | 1 | 0 | 0 |
| /app | 200 | 0 | 1 | 2 | 0 | 0 |
| /app/historico | 200 | 0 | 1 | 0 | 0 | 0 |
| /app/evolucao | 200 | 0 | 1 | 0 | 0 | 0 |
| /app/chat | 200 | 0 | 1 | 0 | 0 | 0 |
| /app/pagamentos | 200 | 0 | 1 | 0 | 0 | 0 |
| /app/perfil | 200 | 0 | 1 | 0 | 0 | 0 |
| /app/ajuda | 200 | 0 | 1 | 3 | 0 | 0 |
| /app/treino/34f25de6-0d33-4b1f-8b1e-9b6357222132 | 200 | 0 | 1 | 1 | 0 | 0 |

## Segurança (acesso indevido deve ser bloqueado)
- personal comum abre /admin: 404 → /admin ✅ bloqueado
- personal comum abre /admin/planos: 404 → /admin/planos ✅ bloqueado
- personal comum abre /admin/personais/00000000-0000-4000-8000-000000000000: 404 → /admin/personais/00000000-0000-4000-8000-000000000000 ✅ bloqueado
- aluno abre /painel: 200 → /app ✅ bloqueado
- aluno abre /painel/financeiro: 200 → /app ✅ bloqueado
- aluno abre /admin: 404 → /admin ✅ bloqueado

## Exportação (personal demo)
- alunos.csv: 200 text/html; charset=utf-8 19954 bytes
- alunos.xlsx: 200 application/vnd.openxmlformats-officedocument.spreadsheetml.sheet 2404 bytes
- avaliacoes.pdf: 200 application/pdf 3763 bytes
- fichas.json: 200 application/json; charset=utf-8 52872 bytes
- tudo.zip: 200 application/zip 50925 bytes

## Cabeçalhos
- content-security-policy: ok
- strict-transport-security: ok
- x-frame-options: ok
- x-content-type-options: ok
- referrer-policy: ok
- permissions-policy: ok
- http_redireciona_https: 308 → https://personal-fit-six.vercel.app/

## Arquivos internos (devem estar bloqueados)
- /.env: 404 ✅
- /.env.local: 404 ✅
- /.git/config: 404 ✅
- /supabase/migrations/20261108000001_base_multi_personal.sql: 404 ✅
- /package.json: 404 ✅
- /next.config.ts: 404 ✅
- /_next/static/chunks/main.js.map: 403 ✅

## Públicos
- /robots.txt: 200 text/plain; charset=utf-8
- /sitemap.xml: 200 application/xml
- /manifest.webmanifest: 200 application/manifest+json; charset=utf-8
- /opengraph-image: 200 image/png
- /icon.png: 200 image/png
- /favicon.ico: 404 text/html; charset=utf-8

## Erros
- lighthouse /cadastro: Error: Command failed: npx --yes lighthouse@12 https://personal-fit-six.vercel.app/cadastro --quiet --output=json --output-path=auditoria/lh-cadastro.json --chrome-flags=--headless=new --no-sandbox --only-categories=performance,accessibility,best-practices,seo