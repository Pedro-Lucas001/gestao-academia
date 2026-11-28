# Política de Privacidade — IronFit

**Versão:** 1.0  
**Última atualização:** 28/11/2026  
**Legislação Aplicável:** Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).

---

## 1. Introdução

O **IronFit** respeita a privacidade e a proteção dos dados pessoais de seus usuários. Esta Política explica de forma transparente como coletamos, utilizamos, armazenamos, compartilhamos e protegemos seus dados pessoais e **dados pessoais sensíveis relacionados à saúde**, em estrita observância à LGPD.

---

## 2. Dados Pessoais Coletados

Ao utilizar o IronFit, tratamos as seguintes categorias de dados:

### 2.1 Dados Cadastrais e de Autenticação (Dados Comuns)
- Nome completo (`name`);
- Endereço de e-mail (`email`);
- Senha protegida por hash criptográfico `bcrypt` (`password_hash` — nunca armazenada em texto puro).

### 2.2 Dados Pessoais Sensíveis Relacionados à Saúde, Biometria e Nutrição (Art. 5º, II e Art. 11)
- Sexo biológico (`sex`), idade (`age`), altura (`height_cm`) e peso corporal (`weight_kg`);
- Nível de atividade física (`activity_level`) e objetivo físico (`goal`: Hipertrofia, Recomposição Corporal, Cutting ou Força);
- Histórico de evolução corporal (`body_metrics`: peso, percentual de gordura corporal `body_fat_pct`, medidas de cintura, tórax, braço e coxa, e observações);
- Registros de sessões de treino (`workout_sessions` e `set_logs`: exercícios executados, carga em kg, repetições, percepção subjetiva de esforço `rpe`, séries de aquecimento e volume total);
- Estimativas nutricionais calculadas a partir dos dados informados (TMB/TDEE via equação de Mifflin-St Jeor e distribuição de macronutrientes).

### 2.3 Dados de Consentimento e Auditoria de Conformidade
- Registros de aceite e revogação na tabela `user_consents`: versão dos Termos de Uso (`terms_version`), versão da Política de Privacidade (`privacy_version`), consentimento específico para dados de saúde (`health_data_consent`), data/hora de aceite (`accepted_at`), eventual revogação (`revoked_at`), endereço IP (`ip_address`) e agente de usuário (`user_agent`).

---

## 3. Finalidades e Bases Legais do Tratamento

| Finalidade | Dados Envolvidos | Base Legal (LGPD) |
|---|---|---|
| Criação de conta, autenticação segura e controle de acesso | Nome, e-mail, hash da senha | Execução de contrato / procedimentos preliminares (Art. 7º, V) |
| Registro de biometria corporal, cálculo de progressão de carga, volume muscular semanal e estimativas nutricionais | Dados corporais, `body_metrics`, `workout_sessions`, `set_logs` | **Consentimento específico e destacado para dados sensíveis de saúde (Art. 11, I)** |
| Registro e comprovação de consentimentos e atendimento a solicitações do titular | `user_consents` e logs de requisições LGPD | Cumprimento de obrigação legal/regulatória (Art. 7º, II e Art. 11, II, "a") |
| Proteção contra fraudes, força bruta e segurança da aplicação | Endereço IP temporário em rate-limiting e cabeçalhos HTTP | Legítimo interesse / Prevenção à fraude e segurança (Art. 7º, IX e Art. 11, II, "g") |

---

## 4. Compartilhamento de Dados com Terceiros

O IronFit **não vende, aluga ou comercializa** dados pessoais ou dados de saúde para fins publicitários ou corretoras de dados.

O compartilhamento ocorre estritamente com operadores tecnológicos necessários à operação do serviço, sob obrigações contratuais de confidencialidade e segurança:
- **Infraestrutura de Banco de Dados e Hospedagem (ex.: PostgreSQL / Supabase e provedor de hospedagem da API/Frontend):** Armazenamento criptografado em trânsito (TLS) e controle de acesso restrito.
- **Autoridades Públicas:** Apenas mediante obrigação legal, ordem judicial ou requisição administrativa competente (ex.: ANPD).

---

## 5. Direitos do Titular (Art. 18 da LGPD)

Você pode exercer gratuitamente, a qualquer momento, os seguintes direitos diretamente na plataforma (aba **"Privacidade e Dados (LGPD)"**) ou pelo canal do Encarregado (DPO):

1. **Confirmação e Acesso:** Confirmar a existência de tratamento e acessar todos os seus dados pessoais (`GET /api/lgpd/export`).
2. **Portabilidade dos Dados:** Baixar uma cópia estruturada em formato **JSON** contendo seu cadastro, consentimentos, métricas corporais, fichas e sessões de treino.
3. **Correção:** Atualizar dados incompletos, inexatos ou desatualizados nas configurações de perfil.
4. **Revogação do Consentimento:** Revogar o consentimento específico para tratamento de dados sensíveis de saúde (`POST /api/lgpd/consent/revoke`), ciente de que a revogação inviabiliza o uso das funcionalidades que dependem desses dados.
5. **Eliminação Definitiva (Exclusão de Conta):** Excluir permanentemente sua conta e todos os dados vinculados em cascata (`DELETE /api/lgpd/account`), mediante confirmação de senha.
6. **Informação sobre Compartilhamento e Revisão:** Solicitar esclarecimentos adicionais junto ao Encarregado.

---

## 6. Segurança e Retenção

Aplicamos criptografia de senha (`bcrypt`), tokens JWT assinados, `helmet`, `cors` restrito e limitação de taxa (*rate-limit*). Os prazos de armazenamento e regras de descarte estão detalhados na [Política de Retenção e Descarte Seguro](./DATA_RETENTION_POLICY.md).

---

## 7. Encarregado pelo Tratamento de Dados Pessoais (DPO)

Para dúvidas, solicitações sobre seus direitos ou comunicações relacionadas à privacidade:
- **Encarregado (DPO):** Equipe de Governança e Privacidade IronFit
- **Canal de Atendimento:** `dpo@ironfit.app`
- **Prazo de Resposta:** Até 15 (quinze) dias corridos, conforme Art. 19, II da LGPD.
