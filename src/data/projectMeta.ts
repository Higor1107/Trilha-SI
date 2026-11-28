export interface TeamMember {
  name: string;
  initials: string;
  focus: string;
}

export const PROJECT_META = {
  appName: 'Trilha SI',
  subtitle: 'Gestão, Organizações e Sociedade',
  institution: 'Universidade do Estado de Minas Gerais (UEMG)',
  campus: 'Unidade Carangola',
  course: 'Bacharelado em Sistemas de Informação',
  period: '8º Período',
  discipline: 'Tópicos em Sistemas de Informação',
  activityType: 'Atividade Extensionista Curricularizada (AEC)',
  professor: 'Profa. Clarete Aparecida Diniz Gomes',
  thematicArea: 'Gestão, organizações e sociedade',
  externalFeedbackFormUrl: '',
  purposeSummary:
    'Ambiente de revisão voltado ao estudo de Gestão de Projetos, Governança de TI, Sistemas nas Organizações, Ética, Legislação Digital, Inovação e Impactos Sociais da Tecnologia, estruturado a partir de questões oficiais do ENADE e seleções públicas.',
  extensionNote:
    'Iniciativa aberta à comunidade acadêmica e externa, desenvolvida como Atividade Extensionista Curricularizada (AEC) do 8º período de Sistemas de Informação da UEMG — Unidade Carangola.',
  team: [
    {
      name: 'Gabriel Sanches de Souza',
      initials: 'GS',
      focus: 'Definição do escopo, curadoria de questões e validação funcional',
    },
    {
      name: 'Heitor Barreto Campos dos Santos',
      initials: 'HB',
      focus: 'Conferência de gabaritos, redação de justificativas e testes',
    },
    {
      name: 'Higor Silva Monteiro de Souza',
      initials: 'HS',
      focus: 'Arquitetura da interface, desenvolvimento e divulgação',
    },
    {
      name: 'Luiza de Paulo Araújo',
      initials: 'LP',
      focus: 'Catalogação de fontes oficiais, revisão editorial e documentação',
    },
    {
      name: 'Rafael Da Felicidade Barbosa',
      initials: 'RF',
      focus: 'Seleção temática, revisão de enunciados e coleta de retorno público',
    },
  ] as TeamMember[],
} as const;
