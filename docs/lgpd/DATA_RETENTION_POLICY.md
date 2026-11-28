# Política de Retenção, Anonimização e Descarte Seguro de Dados — IronFit

**Versão:** 1.0  
**Última atualização:** 28/11/2026

---

## 1. Princípio da Limitação de Armazenamento

Em conformidade com os princípios da **necessidade** e da **adequação** (Art. 6º, III e II da LGPD) e com o **Art. 15 e Art. 16 da LGPD**, o IronFit mantém dados pessoais apenas pelo tempo estritamente necessário ao cumprimento das finalidades informadas ou para cumprimento de obrigações legais.

---

## 2. Tabela de Prazos de Retenção por Categoria

| Categoria / Tabela | Dados Abrangidos | Prazo de Retenção | Justificativa / Base |
|---|---|---|---|
| **Conta e Perfil (`users`)** | Nome, e-mail, senha hash, perfil físico | Enquanto a conta permanecer ativa | Execução do serviço solicitado pelo titular |
| **Métricas Corporais (`body_metrics`)** | Peso, % de gordura, circunferências | Enquanto a conta estiver ativa e consentimento vigente | Acompanhamento histórico de evolução física |
| **Fichas e Execução (`workout_plans`, `workout_days`, `workout_exercises`, `workout_sessions`, `set_logs`)** | Treinos, séries, cargas, repetições, RPE | Enquanto a conta estiver ativa e consentimento vigente | Motor de dupla progressão e histórico de treino |
| **Registros de Consentimento (`user_consents`)** | Versões aceitas, datas, revogação, IP/User-Agent | Durante a vigência da conta (eliminados na exclusão da conta; ou retidos de forma minimizada apenas se exigido por defesa em processo administrativo/judicial) | Comprovação de consentimento (Art. 8º, §2º e Art. 16, I da LGPD) |
| **Logs Técnicos Efêmeros (Rate Limit / HTTP)** | Endereço IP em memória durante janela de 15 min | Máximo de **15 minutos** em memória volátil (sem persistência de dados sensíveis) | Segurança e mitigação de ataques de força bruta |

---

## 3. Exclusão Definitiva em Cascata (Direito de Eliminação — Art. 18, VI)

Quando o titular solicita a exclusão da conta pela aba **"Privacidade e Dados (LGPD)"** ou via `DELETE /api/lgpd/account` (mediante confirmação de senha):

1. O backend executa `prisma.user.delete({ where: { id: userId } })`.
2. O banco de dados PostgreSQL aplica automaticamente **`ON DELETE CASCADE`** em todas as relações vinculadas ao usuário:
   - `user_consents` (todos os registros de consentimento)
   - `body_metrics` (todas as aferições biométricas)
   - `workout_plans` -> `workout_days` -> `workout_exercises` (fichas personalizadas)
   - `workout_sessions` -> `set_logs` (sessões e séries registradas)
3. Exercícios customizados eventualmente criados pelo usuário (`exercises.created_by_user_id`) têm o vínculo removido (`ON DELETE SET NULL`), eliminando qualquer associação com a identidade do titular.
4. No navegador do cliente, o `localStorage` é limpo imediatamente.

---

## 4. Backups e Descarte Seguro

- Caso o ambiente de produção utilize backups automáticos do banco PostgreSQL (ex.: snapshots gerenciados pelo Supabase/provedor), os dados excluídos permanecem nos snapshots antigos exclusivamente até o vencimento da janela automática de rotação (máximo de **7 a 30 dias**, conforme plano de infraestrutura), sendo sobrescritos irreversivelmente ao final do ciclo, sem restauração para uso operacional.
- Nenhum dado pessoal sensível é gravado em arquivos temporários locais, planilhas soltas ou logs persistentes da aplicação.

---

## 5. Revogação de Consentimento sem Exclusão de Conta

Ao acionar `POST /api/lgpd/consent/revoke`, o campo `revoked_at` é preenchido com a data/hora exata e `health_data_consent` passa para `false`, interrompendo novos tratamentos de dados sensíveis de saúde até que o usuário opte por excluir a conta ou fornecer novo consentimento expresso.
