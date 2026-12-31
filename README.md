# Personal Fit

**SaaS para personal trainers gerenciarem alunos, treinos e cobranças em um só lugar.**
Web e PWA hoje, com o app para celular (Capacitor) preparado.

🔗 **Demonstração:** https://personal-fit-six.vercel.app

> **Status: em desenvolvimento/homologação**, com demonstração pública.
>
> Este repositório é uma vitrine. O código-fonte é privado.
>
> **Privacidade e termos:** [política de privacidade](https://personal-fit-six.vercel.app/privacidade) · [termos de uso](https://personal-fit-six.vercel.app/termos) · [cookies](https://personal-fit-six.vercel.app/cookies)
>
> Banner de cookies com **Aceitar / Recusar / Personalizar** de mesmo destaque (medição só após aceite), aceite de Termos/Privacidade registrado no banco com versão e data/hora, e re-aceite quando os documentos mudam. Os textos legais estão marcados como modelo para revisão jurídica.

---

## Telas

**Página inicial**

![Página inicial](imagens/landing.jpg)

**Painel do personal** — números do mês, primeiros passos guiados e alertas de dor dos alunos

![Painel](imagens/inicio.jpg)

**Radar de treino** — quem está há 2+ dias sem treinar, com mensagem pronta no tom certo para chamar no chat do app ou no WhatsApp

![Radar de treino](imagens/radar-treino.jpg)

**Alunos** — situação de pagamento de cada um e importação por planilha

![Alunos](imagens/alunos.jpg)

**Ficha do aluno** — treinos feitos (tempo, esforço e o que não deu para fazer), avaliações, controle de peso, anamnese e documentos

![Ficha do aluno](imagens/aluno.jpg)

**Ficha de treino** — divisões A/B/C, séries, cargas e descanso

![Ficha de treino](imagens/ficha.jpg)

**Biblioteca de exercícios** — mais de 100 exercícios com animação e busca automática num catálogo de 800+

![Biblioteca](imagens/biblioteca.jpg)

**Central de ajuda** — artigos passo a passo, ícone de ajuda em cada tela e tour guiado

![Central de ajuda](imagens/central-ajuda.jpg)

**App do aluno (celular)** — treino do dia, treino com cronômetro e check por exercício, evolução do peso

<p>
  <img src="imagens/aluno-inicio.jpg" width="200" alt="Início do aluno">
  <img src="imagens/aluno-treino.jpg" width="200" alt="Treino com cronômetro">
  <img src="imagens/aluno-evolucao.jpg" width="200" alt="Evolução e peso">
  <img src="imagens/celular-painel.jpg" width="200" alt="Painel do personal no celular">
</p>

> Telas com dados fictícios da conta de demonstração. Os prints são gerados automaticamente por um workflow (GitHub Actions + Playwright) que navega no sistema publicado.

---

## O que faz

**Para o personal**
- Cadastro de alunos, planos (mensal, trimestral, etc.) e situação de cada um: em dia, vencendo, atrasado
- Fichas de treino (A/B/C…) com biblioteca de exercícios, vídeos e GIFs, e modelos reutilizáveis
- Avaliações físicas com histórico e evolução, e importação de avaliações coladas do Excel
- Anamnese (PAR-Q) preenchida pelo aluno ou pelo personal, documentos do aluno (fotos e PDFs) e controle de peso
- **Radar de treino**: alunos há 2+ dias sem treinar, com mensagem pronta (chat do app ou WhatsApp) e aviso no resumo diário
- Acompanhamento de cada treino: tempo, esforço, exercícios não feitos com o motivo e **alerta de dor**
- Logo da consultoria no app do aluno, na página de pagamento e nos e-mails
- Resumo diário por e-mail
- Chat com o aluno
- Relatórios de receita e inadimplência
- Importação de alunos em lote

**Para o aluno**
- App (PWA) com a ficha do dia, cronômetro do treino e check por exercício
- "Não consegui fazer": motivo rápido (sem tempo, sem aparelho, dor) e se deu para improvisar
- Registro do próprio peso, com gráfico de evolução
- Histórico, avaliações e chat com o personal
- Pagamento por Pix ou cartão recorrente, sem precisar criar conta no meio de pagamento

**Cobrança automática (Asaas)**
- Pix com QR Code gerado por cobrança
- Assinatura no cartão de crédito com cobrança mensal automática
- **Baixa automática**: quando o banco confirma o pagamento, o sistema é avisado e marca a cobrança como paga
- E-mails de cobrança, lembrete e confirmação

**Ajuda dentro do sistema**
- Central de ajuda com artigo passo a passo de cada módulo, com print da tela
- Ícone "?" explicando cada bloco e tour guiado na primeira visita
- Conta de demonstração (personal e aluno) que volta ao original todo dia

**Para o dono da plataforma**
- Planos de assinatura dos personais (teste grátis, Básico, Pro e Elite) com limite de alunos
- MRR, receita, conversão e lista de personais
- Suspensão automática por falta de pagamento

---

## Planos (desde 31/12/2026)

| Plano | Mensal | Anual | Alunos | Usuários da equipe |
|---|---|---|---|---|
| Inicial | R$ 39,90 | R$ 399,00 | até 10 | 1 |
| Básico | R$ 69,90 | R$ 699,00 | até 25 | 1 |
| **Pro** | R$ 119,90 | R$ 1.199,00 | até 60 | 3 + Assistente |
| Elite | R$ 199,90 | R$ 1.999,00 | ilimitado | 10 + Assistente |

Todos os módulos em todos os planos (o Assistente do painel entra a partir do Pro); anamnese editável e calculadoras de saúde (IMC, % de gordura, gasto calórico) inclusas; 30 dias grátis sem cartão; desistência em 7 dias com reembolso integral.

## Assistente e recado de saudade

- **Assistente em Python** (sem IA externa): no painel, resume o dia com o botão para resolver cada item e responde dúvidas e tutoriais; na página inicial, responde sobre funcionalidades, preços e o plano ideal
- **Recado de saudade**: com 3, 7 e 14 dias sem treino, o aluno recebe sozinho um recado triste e carinhoso no chat do app (e por e-mail); no app aparece o cartão "seu treino sentiu sua falta 😢"

## Importar e exportar

- Exporta todos os módulos (alunos, planos, cobranças, fichas, exercícios, sessões, avaliações, anamneses, peso, mensagens e lista de documentos) em **CSV, Excel, JSON e PDF**, ou tudo num **.zip**
- Importa de **CSV, Excel (.xlsx), JSON ou texto colado** do Excel/Google Planilhas, com mapeamento de colunas sugerido (reconhece as colunas mais comuns de outros apps), prévia, validação linha a linha, opção de pular duplicados e relatório
- Processado no servidor, só com dados da própria consultoria, protegido contra fórmulas de planilha e registrado

## Apresentação comercial

[apresentacao/personal-fit-apresentacao.pdf](apresentacao/personal-fit-apresentacao.pdf) — problema, solução, funcionalidades, comparação com o mercado, segurança e LGPD, planos e como começar.

## Qualidade e monitoramento

- Workflow **Auditoria**: 36 telas no celular (390px), Lighthouse, cabeçalhos, arquivos internos, tentativas de acesso indevido e exportações → [`auditoria/relatorio.md`](auditoria/relatorio.md)
- Workflow **Monitor do site**: confere o site a cada 30 minutos e abre um alerta se cair
- Checklist de projeto preenchido: [`docs/checklist-projeto.md`](docs/checklist-projeto.md)

---

## Segurança

- **Multi-tenant de verdade**: cada personal só enxerga os próprios dados, garantido no banco por Row Level Security, e não só na interface
- **Segredos fora do frontend**: chaves de pagamento ficam criptografadas no Supabase Vault e só são lidas no servidor
- **Dupla verificação nos pagamentos**: o aviso do gateway precisa trazer um token secreto (comparado em tempo constante), e mesmo assim o pagamento é consultado de novo na API antes da baixa
- **Dados de cartão nunca passam pelo sistema**: o aluno digita o cartão na página segura do Asaas
- Rotina diária de conferência para recuperar qualquer aviso perdido
- Cabeçalhos de segurança: Content-Security-Policy, HSTS, X-Frame-Options, nosniff, COOP e Permissions-Policy
- Limite de tentativas em login, cadastro, convites, conta de demonstração e página pública de pagamento; links de convite/pagamento só são gerados para endereços confiáveis
- Teste de invasão nas regras do banco (17 de 18 ataques bloqueados de primeira; o restante foi corrigido) e revisão de segurança do código em 30/12/2026 (proxy cobrindo /admin, hash de IP com HMAC, host do YouTube exato)

---

## Pendências antes do lançamento

- Dados legais (CNPJ, razão social e e-mail do encarregado de dados) e revisão jurídica dos textos de privacidade, termos e cookies
- E-mail transacional (Resend + SMTP do Supabase Auth) e Asaas em produção, com homologação de pagamento de ponta a ponta
- Migrações de equipe (permissões por papel no banco) e da régua de cobrança, aguardando aplicação no Supabase

## Tecnologias

Next.js 16 (App Router, Server Actions) · React 19 · TypeScript · Tailwind CSS v4 · Supabase (PostgreSQL, Auth, RLS, Vault) · Asaas API · Resend · Vercel (deploy e cron) · PWA · Capacitor

---

## Autor

**Allan Correa** — desenvolvedor de software
GitHub: [@allancorreaz](https://github.com/allancorreaz)
