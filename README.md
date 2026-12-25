# Personal Fit

**SaaS para personal trainers gerenciarem alunos, treinos e cobranças em um só lugar.**
Web e PWA hoje, com o app para celular (Capacitor) preparado.

🔗 **Demonstração:** https://personal-fit-six.vercel.app

> Este repositório é uma vitrine. O código-fonte é privado.

---

## Telas

| Página inicial | Painel do personal |
|---|---|
| ![Página inicial](imagens/landing.png) | ![Painel](imagens/painel.png) |

| Ficha de treino | App do aluno |
|---|---|
| ![Ficha](imagens/ficha.png) | ![App do aluno](imagens/app-aluno.png) |

| Pagamento por Pix | Painel do dono da plataforma |
|---|---|
| ![Pagamento](imagens/pagamento.png) | ![Admin](imagens/admin.png) |

---

## O que faz

**Para o personal**
- Cadastro de alunos, planos (mensal, trimestral, etc.) e situação de cada um: em dia, vencendo, atrasado
- Fichas de treino (A/B/C…) com biblioteca de exercícios, vídeos e GIFs, e modelos reutilizáveis
- Avaliações físicas com histórico e evolução
- Anamnese
- Chat com o aluno
- Relatórios de receita e inadimplência
- Importação de alunos em lote

**Para o aluno**
- App (PWA) com a ficha do dia e registro de cada treino
- Histórico, avaliações e chat com o personal
- Pagamento por Pix ou cartão recorrente, sem precisar criar conta no meio de pagamento

**Cobrança automática (Asaas)**
- Pix com QR Code gerado por cobrança
- Assinatura no cartão de crédito com cobrança mensal automática
- **Baixa automática**: quando o banco confirma o pagamento, o sistema é avisado e marca a cobrança como paga
- E-mails de cobrança, lembrete e confirmação

**Para o dono da plataforma**
- Planos de assinatura dos personais (teste grátis, Básico, Pro e Elite) com limite de alunos
- MRR, receita, conversão e lista de personais
- Suspensão automática por falta de pagamento

---

## Segurança

- **Multi-tenant de verdade**: cada personal só enxerga os próprios dados, garantido no banco por Row Level Security, e não só na interface
- **Segredos fora do frontend**: chaves de pagamento ficam criptografadas no Supabase Vault e só são lidas no servidor
- **Dupla verificação nos pagamentos**: o aviso do gateway precisa trazer um token secreto (comparado em tempo constante), e mesmo assim o pagamento é consultado de novo na API antes da baixa
- **Dados de cartão nunca passam pelo sistema**: o aluno digita o cartão na página segura do Asaas
- Rotina diária de conferência para recuperar qualquer aviso perdido

---

## Tecnologias

Next.js 16 (App Router, Server Actions) · React 19 · TypeScript · Tailwind CSS v4 · Supabase (PostgreSQL, Auth, RLS, Vault) · Asaas API · Resend · Vercel (deploy e cron) · PWA · Capacitor

---

## Autor

**Allan Corrêa** — desenvolvedor de software
GitHub: [@allancorreaz](https://github.com/allancorreaz)
