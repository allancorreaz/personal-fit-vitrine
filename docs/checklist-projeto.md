# Checklist de projeto — Personal Fit (30/12/2026)

**Resultado: PENDÊNCIAS** — o sistema está tecnicamente pronto para homologação; faltam itens que dependem do Allan (domínio, CNPJ, 2FA, revisão jurídica, migrações do banco).
Medições: workflow "Auditoria" da vitrine (`auditoria/relatorio.md`), rodado em 30/12/2026 em https://personal-fit-six.vercel.app.

| Item | Situação | Observação |
|---|---|---|
| **Conteúdo e conversão** | | |
| Título principal claro | Aprovado | "App para personal trainer: treinos, alunos e cobranças em um só lugar." |
| Botão de ação no topo | Aprovado | "Testar grátis" no topo e "Começar 30 dias grátis" no início da página |
| Botão de ação fixo no celular | Aprovado | Barra fixa com "Testar grátis" e "Ver demonstração" |
| Página de obrigado após o formulário | Aprovado | `/cadastro/obrigado` (não há formulário de contato no site; o contato é o portfólio) |
| Perguntas frequentes | Aprovado | 9 perguntas com resposta direta + dados estruturados FAQPage |
| Depoimentos reais e autorizados | Pendente | Seção pronta e escondida (`lib/depoimentos.ts`). Nada inventado. |
| Contato e endereço reais no rodapé | Pendente | Há link de contato; falta e-mail/endereço/CNPJ (`lib/empresa.ts`) |
| Página 404 personalizada | Aprovado | `app/not-found.tsx` |
| **Visual e celular** | | |
| Logo, cores e fontes da marca | Aprovado | Tema do portfólio (#171717, DM Sans, Space Grotesk, JetBrains Mono) |
| Celular, tablet e computador | Aprovado | 36 telas em 390px sem rolagem lateral; computador nos prints; tablet não medido à parte |
| Botões grandes | Aprovado | Mínimo 44px no celular |
| Contraste e legibilidade (WCAG AA) | Aprovado | Lighthouse acessibilidade 96 → links em texto agora sublinhados (corrigido após a medição) |
| Navegação pelo teclado | Aprovado | "Pular para o conteúdo", foco visível verde. Não testei com leitor de tela |
| Animações leves / reduced-motion | Aprovado | Respeita `prefers-reduced-motion` |
| Ícone na aba | Aprovado | `icon.png` e ícones do PWA |
| **Velocidade** (Lighthouse celular) | | |
| LCP até 2,5 s | Aprovado | / 1,96 s · /entrar 2,37 s · /cadastro 2,36 s (desempenho 98–99) |
| Imagens leves | Aprovado | Exercícios em WebP com lazy loading |
| CLS baixo | Aprovado | 0 a 0,003 |
| **Google e IAs** | | |
| Título e descrição por página | Aprovado | Páginas públicas com título e descrição próprios |
| Um só H1 por página | Aprovado | 36 de 36 telas |
| Imagens com texto alternativo | Aprovado | 0 imagens sem `alt` |
| Open Graph / Twitter com imagem | Aprovado | Imagem 1200×630 gerada (`opengraph-image`) |
| sitemap.xml | Aprovado / Pendente | Publicado; **enviar ao Google Search Console e Bing** (passo a passo em `docs/acessos.md` do repositório) |
| robots.txt | Aprovado | Libera todos os robôs (Google e IAs) nas páginas públicas; bloqueia /painel, /app, /admin, /api, convites e pagamento |
| Dados estruturados | Aprovado | Organization, SoftwareApplication com preços (Offer) e FAQPage |
| Páginas públicas sem noindex | Aprovado | |
| Dados iguais ao Google Meu Negócio | Pendente | Allan ainda não tem perfil |
| **Segurança** | | |
| Só HTTPS | Aprovado | http → 308 → https; HSTS |
| Cabeçalhos de segurança | Aprovado | CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy |
| Nenhuma senha/chave no código | Aprovado | Varredura no código e no histórico dos dois repositórios: nada encontrado |
| Formulários validados no servidor | Aprovado | Todas as ações validam no servidor e o banco tem restrições |
| Limite de envios e antispam | Aprovado | Cadastro, login, recuperar senha, convites, consentimento, exportação e importação (por IP com HMAC) + campo-isca |
| npm audit sem falha crítica | Aprovado | Produção: 0. Ferramentas de desenvolvimento: 1 alta (tar, via Capacitor CLI), não vai para o site |
| Arquivos internos inacessíveis | Aprovado | .env, .git, migrations, package.json e source maps: bloqueados |
| 2FA nas contas | Pendente | Allan: GitHub, Vercel, Supabase, Asaas, Resend e Gmail (passo a passo em `docs/acessos.md`) |
| Backup e alerta se cair | Pendente / Aprovado | Monitor grátis a cada 30 min (abre issue). Backup: Supabase grátis não restaura pelo painel → backup manual semanal ou plano Pro |
| **Privacidade e lei** | | |
| Política de privacidade e termos | Aprovado / Pendente | Publicados como modelo; **revisão de advogado** |
| Cookies com Aceitar e Recusar iguais | Aprovado | Aceitar, Recusar e Personalizar com o mesmo destaque |
| Rastreamento só após aceite | Aprovado | Vercel Web Analytics (sem cookies) só carrega depois do aceite |
| Formulários pedem só o necessário | Aprovado | Cadastro: nome, e-mail e senha. CPF do aluno só para cobrar no Asaas |
| Aceite registrado com data e hora | Aprovado | Tabela `aceites` (documento, versão, decisão, data, hash do IP) |
| Registros de acesso por 6 meses | Pendente | Código pronto; migração `registros_acesso` aguardando confirmação no Supabase. Vercel/Supabase grátis guardam logs por pouco tempo (horas a 1 dia) |
| Fontes e imagens com licença | Aprovado | Fontes @fontsource (SIL OFL), ícones Lucide (ISC), animações Free Exercise DB (domínio público) |
| CNPJ, preço total e desistência em 7 dias | Pendente | Preço total, renovação e desistência: feito. **CNPJ** a preencher |
| **Entrega** | | |
| Domínio próprio | Pendente | Pronto para trocar (`SITE_URL`); passo a passo em `docs/acessos.md` |
| Medição de visitas | Aprovado | Vercel Web Analytics ligado, só após o aceite |
| Formulários e botões testados no site publicado | Pendente | Telas, permissões e exportações testadas pela auditoria; cadastro/login com conta real ficam para a homologação (não digito senhas em produção) |
| Créditos de autoria no rodapé | Aprovado | "Desenvolvido por Allan Correa" |
| Código e acessos documentados | Aprovado | `docs/acessos.md` (sem segredos) |
