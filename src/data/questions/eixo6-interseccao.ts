import type { Question } from '../../types/domain';

export const EIXO6_QUESTIONS: Question[] = [
  {
    id: 'enade-2017-q33',
    topicId: 'etica',
    subtopicLabel: 'Ética Profissional e Responsabilidade Organizacional',
    difficulty: 'facil',
    format: 'afirmacoes',
    contextText:
      'Como a informação figura entre os ativos mais valiosos de qualquer organização, protegê-la contra desvios, alterações não autorizadas e ataques cibernéticos requer planejamento contínuo, estruturação de acessos e cultura organizacional responsável.',
    contextCitation: 'Referência da prova: Fontes (2008), adaptado no ENADE 2017.',
    statements: [
      'I. A proteção da informação nas empresas é atribuição exclusiva do setor de tecnologia, que detém responsabilidade total pelo tema.',
      'II. Proteger informações organizacionais demanda postura profissional e comprometimento efetivo de todos os envolvidos.',
      'III. Contar com colaboradores éticos na organização dispensa investimentos contínuos em controles de segurança da informação.',
      'IV. Diante do aumento constante de ataques cibernéticos, a segurança da informação deve ser tratada como essencial ao negócio.',
    ],
    command: 'Considerando a dimensão ética e organizacional da proteção da informação, é correto o que se afirma em:',
    options: {
      A: 'II, apenas.',
      B: 'I e III, apenas.',
      C: 'II e IV, apenas.',
      D: 'I, III e IV, apenas.',
      E: 'I, II, III e IV.',
    },
    correctOption: 'C',
    hint: 'Desconfie de afirmações absolutas: segurança da informação é responsabilidade só da TI? Pessoas éticas bastam para deter ataques externos?',
    explanation:
      'Gabarito: C (II e IV). O item I é incorreto porque a proteção da informação é responsabilidade compartilhada por toda a organização (da alta direção aos usuários finais). O item III também é falso: conduta ética interna é indispensável, mas não substitui investimentos em controles técnicos e governança frente a erros humanos e ameaças externas.',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2017,
      questionNumber: 'Questão 33',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 6 — Segurança da Informação (Intersecção Ética e Responsabilidade)',
    },
  },
  {
    id: 'enade-2021-q34',
    topicId: 'impactos-sociais',
    subtopicLabel: 'Cidades Inteligentes, TICs e Privacidade dos Cidadãos',
    difficulty: 'medio',
    format: 'afirmacoes',
    contextText:
      'O crescimento acelerado da população urbana intensifica desafios de mobilidade, infraestrutura e acesso a serviços públicos. As Tecnologias da Informação e Comunicação (TIC) viabilizam iniciativas de cidades inteligentes voltadas à melhoria da qualidade de vida, mas trazem desafios técnicos e sociais relevantes.',
    statements: [
      'I. Tornar cidades mais inteligentes envolve empregar TICs para coletar e analisar grandes volumes de dados provenientes de sensores urbanos, sistemas de trânsito e dispositivos de cidadãos.',
      'II. Um obstáculo frequente em aplicações de cidades inteligentes é o desenvolvimento isolado para problemas pontuais, com baixo reuso e pouca integração entre sistemas de domínios distintos.',
      'III. Garantir a privacidade e a segurança dos dados dos cidadãos, lidar com grandes volumes de dados e integrar dispositivos heterogêneos estão entre os principais desafios desse cenário.',
      'IV. A Internet das Coisas (IoT) em cidades inteligentes depende do uso de tecnologias e protocolos proprietários, exigindo que cada objeto seja acessível exclusivamente por redes móveis.',
    ],
    command: 'Considerando os impactos urbanos e sociais das cidades inteligentes, é correto apenas o que se afirma em:',
    options: {
      A: 'I e IV.',
      B: 'II e III.',
      C: 'III e IV.',
      D: 'I, II e III.',
      E: 'I, II e IV.',
    },
    correctOption: 'D',
    hint: 'Observe o item IV: ecossistemas de IoT em cidades inteligentes privilegiam padrões abertos/interoperáveis e múltiplas tecnologias de rede (Wi-Fi, LoRaWAN, fibra, 5G) ou protocolos proprietários fechados?',
    explanation:
      'Gabarito: D (I, II e III). O item IV é falso porque a Internet das Coisas em cidades inteligentes apoia-se em protocolos abertos e padronizados (para favorecer interoperabilidade) e utiliza diversas tecnologias de conectividade além de redes móveis. As afirmações I, II e III apontam corretamente oportunidades e desafios sociais e técnicos, incluindo a privacidade do cidadão.',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2021,
      questionNumber: 'Questão 34',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 6 — Segurança da Informação (Intersecção Sociedade e Privacidade)',
    },
  },
];
