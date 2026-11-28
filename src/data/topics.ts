import type { CapyCostume, CapyMood } from '../components/mascots/CapyMascot';
import type { TopicId, TopicMeta } from '../types/domain';

export interface TopicUnitMeta extends TopicMeta {
  unitNumber: string;
  costume: CapyCostume;
  capyMood: CapyMood;
  mascotTip: string;
}

export const TOPICS: TopicUnitMeta[] = [
  {
    id: 'gestao-projetos',
    unitNumber: '01',
    title: 'Gestão de Projetos de TI',
    shortTitle: 'Gestão de Projetos',
    description:
      'Guia PMBOK, ciclo de vida, gestão de escopo, riscos, Termo de Abertura, EAP e matriz de responsabilidades.',
    keyConcepts: ['PMBOK', 'EAP (WBS)', 'Gestão de Riscos', 'Escopo'],
    accentColor: '#1D4ED8',
    badgeClasses:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
    iconName: 'Kanban',
    costume: 'mario',
    capyMood: 'idle',
    mascotTip:
      'No ENADE, lembre-se da regra central do PMBOK: projeto é temporário e gera entrega única; operação rotineira de software não é projeto.',
  },
  {
    id: 'governanca-ti',
    unitNumber: '02',
    title: 'Governança de TI',
    shortTitle: 'Governança de TI',
    description:
      'Alinhamento estratégico entre TI e negócio, ISO/IEC 38500, COBIT, ITIL, SLA, compliance e Lei SOX.',
    keyConcepts: ['ISO/IEC 38500', 'COBIT', 'ITIL & SLA', 'Compliance'],
    accentColor: '#1D4ED8',
    badgeClasses:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
    iconName: 'ShieldCheck',
    costume: 'sonic',
    capyMood: 'focused',
    mascotTip:
      'Diferencie Governança (direcionar, avaliar e monitorar — ISO 38500 e COBIT) de Gestão Operacional de Serviços (ITIL e SLA).',
  },
  {
    id: 'sistemas-organizacoes',
    unitNumber: '03',
    title: 'Sistemas de Informação nas Organizações',
    shortTitle: 'SI nas Organizações',
    description:
      'Cadeia de valor, vantagem competitiva, Arquitetura de SI (ASI), ERP/WMS, BPMS, SIG e sistemas especialistas.',
    keyConcepts: ['Cadeia de Valor', 'ERP & WMS', 'BPMS', 'SIG'],
    accentColor: '#1D4ED8',
    badgeClasses:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
    iconName: 'Building2',
    costume: 'raiden',
    capyMood: 'focused',
    mascotTip:
      'Distinção recorrente em provas: parametrizar configura opções já presentes no ERP; customizar altera o código para regras específicas.',
  },
  {
    id: 'etica',
    unitNumber: '04',
    title: 'Ética em Tecnologia',
    shortTitle: 'Ética',
    description:
      'Conduta profissional em TI, responsabilidade organizacional, espírito público e transparência no uso de IA.',
    keyConcepts: ['Conduta Profissional', 'Responsabilidade', 'Ética em IA', 'Espírito Público'],
    accentColor: '#1E9E5A',
    badgeClasses:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
    iconName: 'Scale',
    costume: 'dexter',
    capyMood: 'thinking',
    mascotTip:
      'Proteção da informação e uso ético de IA não são tarefas isoladas da área técnica: exigem transparência, autoria e compromisso de toda a organização.',
  },
  {
    id: 'legislacao',
    unitNumber: '05',
    title: 'Legislação Digital',
    shortTitle: 'Legislação',
    description:
      'LGPD (Lei nº 13.709/2018), anonimização, dados pessoais sensíveis e Neutralidade no Marco Civil da Internet.',
    keyConcepts: ['LGPD', 'Anonimização', 'Dados Sensíveis', 'Marco Civil'],
    accentColor: '#1E9E5A',
    badgeClasses:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
    iconName: 'FileText',
    costume: 'harry',
    capyMood: 'idle',
    mascotTip:
      'Na LGPD, proteção ao crédito autoriza dados pessoais comuns (Art. 7º), mas não ampara o tratamento de dados pessoais sensíveis (Art. 11).',
  },
  {
    id: 'inovacao',
    unitNumber: '06',
    title: 'Inovação e Transformação Digital',
    shortTitle: 'Inovação',
    description:
      'Inteligência competitiva, redes sociais corporativas, Design Thinking e modelos de negócio em plataforma.',
    keyConcepts: ['Inteligência Competitiva', 'Design Thinking', 'Marketplace', 'Estratégia'],
    accentColor: '#D97706',
    badgeClasses:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
    iconName: 'Lightbulb',
    costume: 'link',
    capyMood: 'thinking',
    mascotTip:
      'Design Thinking é iterativo e multidisciplinar — desconfie de alternativas que o caracterizem como um fluxo estritamente linear.',
  },
  {
    id: 'impactos-sociais',
    unitNumber: '07',
    title: 'Impactos Sociais da Tecnologia',
    shortTitle: 'Impactos Sociais',
    description:
      'Cidades inteligentes, privacidade urbana, inclusão financeira (PIX), exclusão digital e políticas públicas.',
    keyConcepts: ['Cidades Inteligentes', 'Inclusão Digital', 'PIX', 'Cidadania'],
    accentColor: '#1E9E5A',
    badgeClasses:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
    iconName: 'Globe',
    costume: 'jedi',
    capyMood: 'idle',
    mascotTip:
      'Em questões de sociedade, a exclusão digital decorre principalmente de barreiras socioeconômicas e educacionais, não da ausência de tecnologia no país.',
  },
];

export const TOPICS_BY_ID: Record<TopicId, TopicUnitMeta> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<TopicId, TopicUnitMeta>,
);
