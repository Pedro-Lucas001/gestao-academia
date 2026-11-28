# Política de Segurança da Informação e Resposta a Incidentes — IronFit

**Última atualização:** 28/11/2026  
**Versão:** 1.0  
**Conformidade:** Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD) e Resolução CD/ANPD nº 15/2024.

---

## 1. Objetivo

Esta Política estabelece as diretrizes técnicas e administrativas de Segurança da Informação aplicáveis ao ecossistema **IronFit** (API Node.js/Express, Banco de Dados PostgreSQL via Prisma ORM e Aplicação Web React), visando garantir a **confidencialidade, integridade e disponibilidade** dos dados pessoais e dos dados pessoais sensíveis de saúde, biometria corporal e nutrição tratados pela plataforma.

---

## 2. Controles Técnicos e Criptografia

### 2.1 Autenticação e Armazenamento de Senhas
- **Hash de Senhas:** Todas as senhas são processadas exclusivamente com algoritmo **bcrypt** (`bcryptjs`) utilizando **12 rounds de salt** (`BCRYPT_SALT_ROUNDS = 12`). Senhas em texto plano nunca são armazenadas em banco de dados nem registradas em logs.
- **Tokens de Sessão:** A autenticação utiliza **JSON Web Tokens (JWT)** assinados com segredo de ambiente (`JWT_SECRET`) e expiração definida (`JWT_EXPIRES_IN`, padrão `7d`).
- **Validação de Entrada:** Todas as requisições da API são validadas com schemas estritos via **Zod** antes de qualquer operação de persistência.

### 2.2 Segurança de Transporte e Cabeçalhos HTTP
- **Tráfego Criptografado:** Em produção, toda comunicação cliente-servidor e aplicação-banco (ex.: PostgreSQL/Supabase) deve ocorrer exclusivamente via **TLS 1.2+ (HTTPS / SSL)**.
- **Helmet:** A API utiliza o middleware `helmet` para aplicação de cabeçalhos de proteção HTTP (`X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, remoção de `X-Powered-By`, etc.).
- **CORS Restrito:** O compartilhamento de recursos entre origens é limitado explicitamente à lista configurada em `CORS_ORIGIN`, com métodos e credenciais controlados.
- **Proteção contra Força Bruta (Rate Limiting):** Rotas sensíveis de autenticação (`/api/auth/*`) e de direitos LGPD (`/api/lgpd/*`) são protegidas por `express-rate-limit` para mitigar ataques de força bruta, *credential stuffing* e abuso de endpoints.

### 2.3 Controle de Acesso e Isolamento por Titular
- Todo acesso autenticado é vinculado ao identificador `userId` extraído do token JWT validado pelo middleware `authenticate`.
- Consultas e mutações no Prisma filtram estritamente pelo `userId` do titular autenticado, impedindo acesso horizontal não autorizado (IDOR).
- Campos sensíveis de credencial (`passwordHash`) são explicitamente excluídos de todas as respostas da API, inclusive no endpoint de portabilidade (`GET /api/lgpd/export`).

### 2.4 Sanitização de Logs e Tratamento de Erros
- O manipulador global de erros (`errorHandler`) captura falhas de validação, erros de aplicação e exceções inesperadas sem expor *stack traces* em produção, senhas, `passwordHash`, tokens JWT ou dados pessoais sensíveis em logs de console.

---

## 3. Canal de Reporte de Vulnerabilidades

Caso identifique qualquer falha de segurança, exposição indevida de dados ou vulnerabilidade no IronFit:

1. **Não divulgue publicamente** a vulnerabilidade antes da correção (divulgação coordenada).
2. Envie um relato detalhado para o canal oficial de Segurança e Encarregado (DPO):
   - **E-mail:** `seguranca@ironfit.app` (ou `dpo@ironfit.app`)
   - **Assunto:** `[SECURITY] Reporte de Vulnerabilidade — IronFit`
3. Inclua descrição técnica, passos para reprodução, impacto estimado e evidências mínimas sem acessar dados de terceiros.
4. **Compromisso de resposta:** Confirmação de recebimento em até **48 horas úteis** e avaliação inicial de severidade em até **5 dias úteis**.

---

## 4. Plano de Resposta a Incidentes e Protocolo ANPD (Art. 48 da LGPD)

Em caso de incidente de segurança que possa acarretar risco ou dano relevante aos titulares (acesso não autorizado, vazamento, destruição acidental ou ilícita de dados pessoais/sensíveis):

### Fase 1 — Detecção e Contenção Imediata (0h a 12h)
1. Isolar sistemas ou credenciais comprometidas (revogação imediata de `JWT_SECRET`, rotação de senhas de banco e chaves de API).
2. Preservar registros de auditoria e evidências técnicas sem alterar logs originais.
3. Acionar o **Encarregado pelo Tratamento de Dados Pessoais (DPO)** e a equipe técnica responsável.

### Fase 2 — Avaliação de Risco e Escopo (12h a 48h)
1. Identificar quais categorias de dados foram afetadas (ex.: `users`, `body_metrics`, `workout_sessions`, `user_consents`).
2. Determinar o número aproximado de titulares impactados e a probabilidade de risco/dano relevante (atenção especial a dados sensíveis de saúde — Art. 11).

### Fase 3 — Comunicação à ANPD e aos Titulares (Prazo Legal: 3 dias úteis)
Conforme o **Art. 48 da LGPD** e a **Resolução CD/ANPD nº 15/2024**, caso o incidente represente risco ou dano relevante, o Controlador comunicará em até **3 (três) dias úteis** contados da ciência do evento:
- **À Autoridade Nacional de Proteção de Dados (ANPD):**
  - Descrição da natureza e categoria dos dados pessoais afetados;
  - Informações sobre os titulares envolvidos;
  - Medidas técnicas e de segurança utilizadas para proteção dos dados;
  - Riscos relacionados ao incidente;
  - Motivos da eventual demora (se aplicável);
  - Medidas adotadas ou previstas para reverter ou mitigar os efeitos do prejuízo.
- **Aos Titulares Afetados:**
  - Comunicação direta em linguagem clara e acessível (e-mail cadastrado), informando os dados afetados, os riscos envolvidos, recomendações práticas (ex.: troca de senha) e o canal de contato do DPO.

### Fase 4 — Erradicação, Recuperação e Pós-Incidente
1. Aplicar correção definitiva (*patch*), validar integridade do banco PostgreSQL e atualizar controles preventivos.
2. Registrar o incidente no histórico interno de governança (mínimo de 5 anos conforme exigência regulatória) e atualizar o **RIPD** (`docs/lgpd/RIPD.md`).
