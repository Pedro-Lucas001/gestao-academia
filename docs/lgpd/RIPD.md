# RIPD — Relatório de Impacto à Proteção de Dados Pessoais

**Projeto:** IronFit  
**Versão:** 1.0  
**Data:** 28/11/2026  
**Fundamentação Legal:** Art. 5º, XVII e Art. 38 da Lei nº 13.709/2018 (LGPD).

---

## 1. Contexto e Justificativa do Relatório

O **IronFit** trata **dados pessoais sensíveis referentes à saúde** (Art. 5º, II da LGPD), incluindo peso corporal, percentual de gordura, circunferências (`body_metrics`), sexo, idade, altura, objetivo físico, estimativas calóricas e histórico detalhado de desempenho físico (`workout_sessions`, `set_logs`).  
Por envolver dados sensíveis em escala potencial e cálculos automatizados de progressão e gasto energético, este RIPD avalia os riscos às liberdades civis e direitos fundamentais dos titulares e documenta as medidas técnicas mitigadoras efetivamente implementadas no código.

---

## 2. Escopo do Tratamento Avaliado

- **Titulares:** Usuários maiores de 18 anos praticantes de treinamento resistido.
- **Ciclo de Vida:** Coleta via cadastro autenticado -> Armazenamento em PostgreSQL -> Processamento para gráficos de evolução, volume muscular e estimativa TDEE -> Exportação JSON ou eliminação em cascata sob demanda do titular.
- **Operadores:** Infraestrutura de banco PostgreSQL (compatível com Supabase) e servidor Node.js/Express.

---

## 3. Matriz de Riscos e Medidas Mitigadoras

| ID | Risco Identificado | Probabilidade (Antes) | Impacto | Medidas Técnicas e Administrativas Mitigadoras Implementadas | Risco Residual |
|---|---|---|---|---|---|
| **R01** | **Tratamento de dados sensíveis sem consentimento válido e informado** | Alta | Alto | Criação da tabela `user_consents` vinculada ao `User`; no cadastro (`AuthPage.tsx`), 3 checkboxes **desmarcados por padrão** e obrigatórios (Termos, Privacidade e Dados Sensíveis de Saúde); validação rígida com Zod (`z.literal(true)`) no backend (`POST /api/auth/register`). | Baixo |
| **R02** | **Acesso não autorizado a dados biométricos de terceiros (IDOR / Quebra de Autenticação)** | Média | Crítico | Autenticação via JWT validado por `authenticate` (`middlewares/auth.ts`); todas as consultas (`GET /api/lgpd/export`, `DELETE /api/lgpd/account`, `POST /api/lgpd/consent/revoke`) filtram exclusivamente pelo `req.userId` extraído do token verificado. | Baixo |
| **R03** | **Ataques de força bruta ou enumeração de contas** | Alta | Alto | Implementação de `express-rate-limit` nas rotas `/api/auth` (máx. 15 req / 15 min) e `/api/lgpd`; mensagens genéricas de falha de login ("Credenciais inválidas") sem revelar se o e-mail existe; hash `bcrypt` com 12 rounds. | Baixo |
| **R04** | **Vazamento de senhas, tokens JWT ou dados pessoais em logs/erros** | Média | Crítico | Middleware global `errorHandler` sanitizado; ausência de `console.log` com corpos de requisição, tokens ou senhas; exclusão explícita do campo `passwordHash` em todos os selects/respostas e na exportação LGPD. | Baixo |
| **R05** | **Impossibilidade de exercício dos direitos do Art. 18 (Portabilidade e Eliminação)** | Média | Alto | Endpoints dedicados `GET /api/lgpd/export` (download completo em JSON), `POST /api/lgpd/consent/revoke` e `DELETE /api/lgpd/account` (exclusão em cascata mediante confirmação de senha), expostos na aba **"Privacidade e Dados (LGPD)"**. | Muito Baixo |
| **R06** | **Interpretação clínica indevida das estimativas de treino e dieta** | Média | Alto | Inclusão de cláusula destacada nos Termos de Uso (`TERMS_OF_USE.md`) e avisos educacionais reforçando que os cálculos (Mifflin-St Jeor, macros e fichas) não substituem médico, nutricionista ou profissional de educação física. | Baixo |
| **R07** | **Exposição de segredos ou variáveis de ambiente no repositório Git** | Média | Crítico | Bloqueio estrito no `.gitignore` (`.env`, `.env.local`, `node_modules`, `dist`); fornecimento apenas de `.env.example` sem credenciais reais; revisão prévia com `git status` antes de qualquer commit/push. | Muito Baixo |

---

## 4. Parecer Conclusivo do Encarregado (DPO)

Com a implementação dos controles técnicos acima descritos (consentimento granular versionado em banco, blindagem HTTP com `helmet` + `cors` + `rate-limit`, isolamento estrito por `userId`, portabilidade em JSON, revogação e eliminação em cascata), os riscos residuais encontram-se em patamar **baixo/controlado**, viabilizando o funcionamento do IronFit em conformidade com a LGPD.

**Revisão programada:** Semestral ou sempre que houver adição de novos módulos de tratamento de dados sensíveis.
