export type LegalDocumentId = 'terms' | 'privacy' | 'health' | 'cookies' | 'retention';

export interface LegalDocumentContent {
  id: LegalDocumentId;
  title: string;
  version: string;
  updatedAt: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
}

export const LEGAL_DOCUMENTS: Record<LegalDocumentId, LegalDocumentContent> = {
  terms: {
    id: 'terms',
    title: 'Termos de Uso — IronFit',
    version: '1.0',
    updatedAt: '28/11/2026',
    sections: [
      {
        heading: '1. Isenção de Responsabilidade Médica, Nutricional e Física',
        body: 'O IronFit é uma ferramenta exclusivamente educacional e organizacional. Fichas científicas, progressão de carga (+2% a +5%), alertas de volume semanal (10 a 20 séries), cálculo de gasto energético (Mifflin-St Jeor) e sugestões alimentares NÃO substituem avaliação médica (CRM), prescrição individualizada de Educação Física (CREF) ou acompanhamento nutricional (CRN).',
      },
      {
        heading: '2. Segurança na Prática Esportiva',
        body: 'Você declara ter condições clínicas adequadas para praticar exercícios resistidos e assume responsabilidade pelo respeito aos seus limites físicos, interrompendo qualquer atividade diante de dor aguda ou desconforto.',
      },
      {
        heading: '3. Elegibilidade e Conta',
        body: 'Uso destinado a maiores de 18 anos. Você pode encerrar sua conta a qualquer momento pela aba "Privacidade e Dados (LGPD)", resultando na exclusão definitiva de todos os dados vinculados.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Política de Privacidade (LGPD)',
    version: '1.0',
    updatedAt: '28/11/2026',
    sections: [
      {
        heading: '1. Dados Coletados e Finalidade',
        body: 'Coletamos dados cadastrais (nome, e-mail e hash bcrypt da senha) para autenticação, além de dados corporais, sessões de treino e preferências nutricionais para calcular progressão de carga, volume muscular semanal e estimativas educacionais de TDEE.',
      },
      {
        heading: '2. Compartilhamento e Segurança',
        body: 'Não vendemos ou compartilhamos dados com terceiros para publicidade. Utilizamos criptografia bcrypt, tokens JWT, Helmet, CORS restrito e rate-limiting. Operadores de hospedagem e banco PostgreSQL atuam estritamente sob obrigação de sigilo.',
      },
      {
        heading: '3. Direitos do Titular (Art. 18) e DPO',
        body: 'Você pode exportar todos os seus dados em JSON, revogar o consentimento de dados sensíveis ou excluir definitivamente sua conta na aba "Privacidade e Dados (LGPD)". Canal do Encarregado (DPO): dpo@ironfit.app.',
      },
    ],
  },
  health: {
    id: 'health',
    title: 'Consentimento para Dados Sensíveis de Saúde (Art. 11 da LGPD)',
    version: '1.0',
    updatedAt: '28/11/2026',
    sections: [
      {
        heading: '1. O que são Dados Sensíveis no IronFit',
        body: 'Conforme o Art. 5º, II e Art. 11 da Lei nº 13.709/2018, informações sobre peso corporal, percentual de gordura, circunferências (body_metrics), sexo, idade, altura, histórico de cargas/séries e cálculos calóricos/nutricionais configuram dados pessoais sensíveis ligados à saúde.',
      },
      {
        heading: '2. Autorização Específica e Revogação',
        body: 'Ao marcar o consentimento, você autoriza expressamente o tratamento desses dados para viabilizar o controle de evolução física, progressão de carga e estimativas nutricionais. Você pode revogar este consentimento a qualquer momento nas configurações da conta.',
      },
    ],
  },
  cookies: {
    id: 'cookies',
    title: 'Política de Cookies e Armazenamento Local',
    version: '1.0',
    updatedAt: '28/11/2026',
    sections: [
      {
        heading: '1. Ausência de Rastreadores Publicitários',
        body: 'O IronFit não utiliza cookies de marketing, publicidade ou rastreamento de terceiros.',
      },
      {
        heading: '2. Uso de localStorage e sessionStorage',
        body: 'Armazenamos localmente apenas o token JWT de sessão (ironfit_token) e metadados essenciais da conta autenticada (ironfit_user) para manter você conectado com segurança. Todos os registros locais são apagados ao sair ou excluir a conta.',
      },
    ],
  },
  retention: {
    id: 'retention',
    title: 'Política de Retenção e Descarte Seguro',
    version: '1.0',
    updatedAt: '28/11/2026',
    sections: [
      {
        heading: '1. Prazo de Armazenamento',
        body: 'Seus dados permanecem armazenados enquanto sua conta estiver ativa e o consentimento vigente. Registros temporários de rate-limit são mantidos apenas em memória volátil por até 15 minutos.',
      },
      {
        heading: '2. Eliminação Definitiva em Cascata',
        body: 'Ao confirmar a exclusão da conta com sua senha, o PostgreSQL remove definitivamente em cascata seu usuário, consentimentos, métricas corporais, fichas personalizadas, sessões e séries registradas.',
      },
    ],
  },
};
