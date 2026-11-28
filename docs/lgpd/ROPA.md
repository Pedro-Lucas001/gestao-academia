# ROPA — Registro das Operações de Tratamento de Dados Pessoais

**Sistema:** IronFit  
**Versão:** 1.0  
**Data:** 28/11/2026  
**Referência Legal:** Art. 37 da Lei nº 13.709/2018 (LGPD)  
**Fonte Técnica Mapeada:** [`backend/prisma/schema.prisma`](../../backend/prisma/schema.prisma)

---

## 1. Identificação do Controlador e Encarregado

- **Controlador:** Projeto IronFit (Gestão de Treinos e Nutrição)
- **Encarregado (DPO):** `dpo@ironfit.app`
- **Banco de Dados:** PostgreSQL (via Prisma ORM)

---

## 2. Mapeamento Detalhado por Entidade do `schema.prisma`

### 2.1 Tabela `users` (Model `User`)
| Campo | Descrição | Classificação LGPD | Finalidade | Base Legal | Retenção |
|---|---|---|---|---|---|
| `id` | UUID único do usuário | Dado Pessoal (Identificador) | Chave primária e isolamento de acesso | Execução de contrato (Art. 7º, V) | Até exclusão da conta |
| `name` | Nome do usuário | Dado Pessoal Comum | Identificação na interface e exportação | Execução de contrato (Art. 7º, V) | Até exclusão da conta |
| `email` | E-mail de login | Dado Pessoal Comum | Autenticação e comunicações essenciais | Execução de contrato (Art. 7º, V) | Até exclusão da conta |
| `password_hash` | Hash bcrypt da senha | Dado de Segurança (Credencial) | Verificação segura de autenticação | Execução de contrato (Art. 7º, V) | Até exclusão da conta |
| `sex`, `age`, `height_cm`, `weight_kg` | Dados antropométricos | **Dado Pessoal Sensível (Saúde)** | Cálculo educacional de TMB/TDEE (Mifflin-St Jeor) | **Consentimento específico (Art. 11, I)** | Até exclusão / revogação |
| `activity_level`, `goal` | Nível de atividade e objetivo | **Dado Pessoal Sensível (Saúde)** | Ajuste calórico e distribuição de macros | **Consentimento específico (Art. 11, I)** | Até exclusão / revogação |

### 2.2 Tabela `user_consents` (Model `UserConsent`)
| Campo | Descrição | Classificação LGPD | Finalidade | Base Legal | Retenção |
|---|---|---|---|---|---|
| `id`, `user_id` | Identificadores do registro e titular | Dado Pessoal | Vincular histórico de consentimento ao titular | Obrigação legal / Prova (Art. 7º, II; Art. 8º, §2º) | Até exclusão em cascata |
| `terms_version`, `privacy_version` | Versão dos Termos e Política aceita | Dado de Governança | Rastreabilidade da versão vigente aceita | Obrigação legal (Art. 7º, II) | Até exclusão em cascata |
| `health_data_consent` | Flag booleana de aceite explícito | Dado de Governança (Art. 11) | Comprovar autorização destacada para dados de saúde | Obrigação legal / Art. 11, I | Até exclusão em cascata |
| `accepted_at`, `revoked_at` | Carimbos de data/hora | Dado de Governança | Auditoria temporal de aceite e revogação | Obrigação legal (Art. 7º, II) | Até exclusão em cascata |
| `ip_address`, `user_agent` | Metadados técnicos da requisição | Dado Pessoal Indireto | Prova de autoria e integridade do aceite | Prevenção à fraude / Obrigação legal | Até exclusão em cascata |

### 2.3 Tabela `body_metrics` (Model `BodyMetric`)
| Campo | Descrição | Classificação LGPD | Finalidade | Base Legal | Retenção |
|---|---|---|---|---|---|
| `id`, `user_id`, `recorded_at` | Identificação e data da medição | Dado Pessoal | Linha do tempo de evolução física | **Consentimento específico (Art. 11, I)** | Até exclusão em cascata |
| `weight_kg`, `body_fat_pct`, `waist_cm`, `chest_cm`, `arm_cm`, `thigh_cm`, `notes` | Peso, % gordura e medidas corporais | **Dado Pessoal Sensível (Biometria/Saúde)** | Acompanhamento gráfico de composição corporal | **Consentimento específico (Art. 11, I)** | Até exclusão em cascata |

### 2.4 Tabelas de Treino: `workout_plans`, `workout_days`, `workout_exercises`
| Campo | Descrição | Classificação LGPD | Finalidade | Base Legal | Retenção |
|---|---|---|---|---|---|
| `user_id`, `name`, `description`, `days_per_week`, `is_active`, `source_template_id` | Estrutura da ficha personalizada do usuário | Dado Pessoal ligado à rotina física | Montagem de fichas e cálculo de volume muscular semanal | **Consentimento (Art. 11, I)** / Execução do serviço | Até exclusão em cascata |
| `target_sets`, `reps_min`, `reps_max`, `rest_seconds`, `rpe_target` | Metas prescritas por exercício | Dado Pessoal ligado à saúde/condicionamento | Motor de dupla progressão e volume por músculo | **Consentimento (Art. 11, I)** | Até exclusão em cascata |

### 2.5 Tabelas de Execução: `workout_sessions` e `set_logs` (equivalentes a registros de sessão/séries)
| Campo | Descrição | Classificação LGPD | Finalidade | Base Legal | Retenção |
|---|---|---|---|---|---|
| `user_id`, `week_number`, `year`, `started_at`, `completed_at`, `status`, `total_volume`, `notes` | Sessão semanal de treino e volume total | **Dado Pessoal Sensível (Condição Física/Saúde)** | Histórico semanal e comparativo de volume (%) | **Consentimento específico (Art. 11, I)** | Até exclusão em cascata |
| `exercise_id`, `set_number`, `weight_kg`, `reps`, `rpe`, `is_warmup`, `is_completed` | Carga, repetições e esforço por série | **Dado Pessoal Sensível (Desempenho Físico/Saúde)** | Detectar teto de reps (`repsMax`) e sugerir aumento de carga | **Consentimento específico (Art. 11, I)** | Até exclusão em cascata |

### 2.6 Tabela `exercises` (Model `Exercise`)
| Campo | Descrição | Classificação LGPD | Finalidade | Base Legal | Retenção |
|---|---|---|---|---|---|
| `slug`, `name`, `equipment`, `primary_muscle`, `secondary_muscles`, `movement_pattern`, `instructions` | Catálogo científico de exercícios | Dado Público/Técnico (não pessoal no seed) | Biblioteca e filtro de substituição biomecânica | Execução do serviço | Permanente (catálogo) |
| `created_by_user_id` (quando `is_custom = true`) | Vínculo opcional de exercício customizado | Dado Pessoal Indireto | Permitir exercícios personalizados pelo usuário | Execução de contrato (Art. 7º, V) | Anonimizado (`SET NULL`) ao excluir conta |

### 2.7 Dados Nutricionais Derivados (Módulo de Nutrição / `NutritionPlan` calculado)
- **Origem:** Calculados dinamicamente a partir dos campos de saúde da tabela `users` (`sex`, `age`, `height_cm`, `weight_kg`, `activity_level`, `goal`).
- **Classificação LGPD:** **Dado Pessoal Sensível (Saúde/Nutrição)**.
- **Finalidade e Base Legal:** Estimativa educacional de TDEE e macronutrientes via Mifflin-St Jeor, sob **Consentimento específico (Art. 11, I)** e aviso explícito de não substituição de nutricionista.

---

## 3. Medidas de Segurança Aplicadas às Operações

- Criptografia de senhas (`bcrypt`, 12 rounds);
- Autenticação JWT sem estado + middleware de verificação estrita de `userId`;
- Cabeçalhos HTTP de segurança (`helmet`), `cors` restrito e `express-rate-limit`;
- Exportação integral (portabilidade em JSON) e exclusão definitiva em cascata (`ON DELETE CASCADE`).
