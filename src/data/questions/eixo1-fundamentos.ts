import type { Question } from '../../types/domain';

export const EIXO1_QUESTIONS: Question[] = [
  {
    id: 'enade-2017-q13',
    topicId: 'sistemas-organizacoes',
    subtopicLabel: 'Cadeia de Valor e Vantagem Competitiva',
    difficulty: 'facil',
    format: 'afirmacoes',
    contextText:
      'A figura ilustra a estrutura de cadeia de valor aplicada aos sistemas de informação de uma empresa, evidenciando como ferramentas digitais atuam tanto nos processos de apoio quanto nos processos primários de negócio para gerar vantagem competitiva.',
    contextCitation: 'Referência da prova: O\'Brien & Marakas (2012), adaptado no ENADE 2017.',
    visualId: 'enade-2017-q13-cadeia-valor',
    visualCaption: 'Diagrama da Cadeia de Valor com aplicações de TI (ENADE SI 2017 · Q13).',
    statements: [
      'I. A figura exemplifica onde e como tecnologias da informação podem ser empregadas nos processos empresariais por meio do modelo de cadeia de valor.',
      'II. A adoção de fluxos colaborativos em intranet favorece a comunicação interna e aprimora a coordenação administrativa e os serviços de apoio.',
      'III. Portais de comércio eletrônico voltados a fornecedores contribuem para otimizar recursos ao estruturar mercados on-line de aquisição.',
      'IV. O alinhamento entre a área de Tecnologia da Informação e a estratégia do negócio potencializa a geração de vantagem competitiva.',
    ],
    command: 'Com base na análise do diagrama apresentado, é correto o que se afirma em:',
    options: {
      A: 'I, II e III, apenas.',
      B: 'I, II e IV, apenas.',
      C: 'I, III e IV, apenas.',
      D: 'II, III e IV, apenas.',
      E: 'I, II, III e IV.',
    },
    correctOption: 'E',
    hint: 'Observe na figura que tanto os processos de apoio (intranet, extranet, portais de compras) quanto os primários convergem para a seta final de vantagem competitiva.',
    explanation:
      'Todas as quatro afirmações estão corretas (alternativa E). O diagrama de cadeia de valor demonstra como sistemas colaborativos (intranet), redes com parceiros (extranet) e portais B2B de fornecedores fortalecem processos internos e primários. Quando a TI opera de forma alinhada ao negócio em toda a cadeia, amplia-se diretamente a vantagem competitiva.',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2017,
      questionNumber: 'Questão 13',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 1 — Fundamentos de SI, Gestão e Estratégia',
    },
  },
  {
    id: 'enade-2017-q15',
    topicId: 'sistemas-organizacoes',
    subtopicLabel: 'Arquitetura de Sistemas de Informação (ASI)',
    difficulty: 'medio',
    format: 'assercao-razao',
    contextText:
      'Com a evolução das Tecnologias da Informação e Comunicação (TIC), os sistemas de informação deixaram de automatizar apenas rotinas isoladas para atuar estrategicamente nos negócios. Nesse contexto, consolidou-se a Arquitetura de Sistemas de Informação (ASI), que evoluiu de um foco restrito a dados para incorporar visão organizacional, negócios, tecnologia e usuários.',
    contextCitation: 'Referência da prova: Tait, Pacheco & Abreu (1999), adaptado no ENADE 2017.',
    assertionReason: {
      first:
        'A abordagem de Arquitetura de Sistemas de Informação (ASI) propõe mapear a organização considerando os diversos elementos envolvidos no desenvolvimento e na implantação de sistemas de informação.',
      second:
        'A finalidade da ASI envolve inter-relacionar dados e disponibilizar recursos de hardware, software e redes para processar transações, gerar informação e dar suporte a diferentes domínios de aplicação.',
    },
    command: 'A respeito das asserções apresentadas e da relação proposta entre elas, assinale a opção correta:',
    options: {
      A: 'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
      B: 'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
      C: 'A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.',
      D: 'A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.',
      E: 'As asserções I e II são proposições falsas.',
    },
    correctOption: 'A',
    hint: 'Verifique se o objetivo técnico e integrador descrito na asserção II explica por que a ASI precisa mapear todos os elementos da organização citados na asserção I.',
    explanation:
      'Gabarito: A. Ambas as asserções são verdadeiras e há nexo causal direto entre elas. A ASI realiza um mapeamento abrangente dos elementos organizacionais e tecnológicos (asserção I) justamente porque seu propósito é integrar dados, infraestrutura de hardware, software e redes para suportar transações e domínios variados de negócio (asserção II).',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2017,
      questionNumber: 'Questão 15',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 1 — Fundamentos de SI, Gestão e Estratégia',
    },
  },
  {
    id: 'enade-2017-q18',
    topicId: 'sistemas-organizacoes',
    subtopicLabel: 'ERP, WMS, Parametrização e Customização',
    difficulty: 'medio',
    format: 'assercao-razao',
    contextText:
      'Para substituir um sistema legado desenvolvido internamente e ampliar sua produtividade, uma organização adotou um ERP (Enterprise Resource Planning) com módulo WMS (Warehouse Management System) para controlar operações de estoque. Durante o projeto de implantação, o módulo passou por etapas de parametrização e customização conforme o planejamento.',
    assertionReason: {
      first:
        'Customização consiste em modificar o sistema ERP para adaptá-lo a necessidades empresariais específicas que não conseguem ser atendidas pelos parâmetros já existentes no software.',
      second:
        'Parametrização consiste em definir o comportamento do sistema ERP configurando valores em parâmetros e variáveis internas disponibilizadas nativamente pela própria ferramenta.',
    },
    command: 'A respeito dessas asserções e da relação entre elas, assinale a opção correta:',
    options: {
      A: 'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
      B: 'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
      C: 'A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.',
      D: 'A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.',
      E: 'As asserções I e II são proposições falsas.',
    },
    correctOption: 'B',
    hint: 'Atenção clássica de Asserção-Razão: ambas as definições podem estar certas, mas será que definir o que é parametrização explica a causa do que é customização?',
    explanation:
      'Gabarito: B. As duas definições estão rigorosamente corretas: customização altera o ERP além dos recursos nativos, enquanto parametrização configura variáveis internas preexistentes. Contudo, a asserção II apenas define um conceito paralelo e distinto — ela não constitui uma justificativa causal da asserção I.',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2017,
      questionNumber: 'Questão 18',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 1 — Fundamentos de SI, Gestão e Estratégia',
    },
  },
  {
    id: 'enade-2017-q29',
    topicId: 'sistemas-organizacoes',
    subtopicLabel: 'Níveis Organizacionais e Tecnologia BPMS',
    difficulty: 'dificil',
    format: 'direta',
    contextText:
      'Uma empresa de cosméticos opera módulos de software separados nos níveis operacional, tático e estratégico. No processo "Revisão do plano de vendas" (ilustrado na figura), o setor de vendas apura os resultados realizados; o departamento de vendas compara o realizado com o previsto; e a diretoria de marketing elabora a revisão do plano de vendas.',
    visualId: 'enade-2017-q29-bpms-niveis',
    visualCaption: 'Fluxo do processo "Revisão do plano de vendas" entre níveis organizacionais (ENADE SI 2017 · Q29).',
    command:
      'Caso a organização decida implantar uma solução BPMS (Business Process Management System) para apoiar esse processo, o principal impacto decorrente será:',
    options: {
      A: 'Redução do tempo de envio e recebimento dos dados entre os níveis organizacionais.',
      B: 'Redução de despesas de vendas como decorrência direta da melhoria do processo.',
      C: 'Redução na quantidade de módulos independentes necessários para operar o sistema.',
      D: 'Maior precisão na previsão de vendas como decorrência direta da melhoria do processo.',
      E: 'Maior precisão no plano de vendas como decorrência direta da melhoria do processo.',
    },
    correctOption: 'A',
    hint: 'Pense no papel essencial de um BPMS: ele automatiza e orquestra a passagem de tarefas e fluxos de informação entre setores, sem substituir algoritmos estatísticos de previsão.',
    explanation:
      'Gabarito: A. O BPMS (Sistema de Gerenciamento de Processos de Negócio) automatiza, coordena e monitora o fluxo de trabalho entre atores e áreas distintas. Como consequência direta, reduz gargalos e tempo de tráfego (envio e recebimento) das informações entre os níveis operacional, tático e estratégico. Ele não garante automaticamente menor despesa comercial nem maior precisão estatística das projeções.',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2017,
      questionNumber: 'Questão 29',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 1 — Fundamentos de SI, Gestão e Estratégia',
    },
  },
  {
    id: 'enade-2021-q10',
    topicId: 'inovacao',
    subtopicLabel: 'Inteligência Organizacional, Competitiva e Redes Sociais',
    difficulty: 'medio',
    format: 'afirmacoes',
    contextText:
      'Para se manterem resilientes e inovadoras, as organizações monitoram estímulos de ambientes físicos e digitais, avaliando forças, limitações e propostas de valor. O gráfico apresenta os principais benefícios apontados por empresas ao utilizar redes sociais.',
    contextCitation: 'Referência da prova: Social Media Trends (2019), adaptado no ENADE 2021.',
    visualId: 'enade-2021-q10-redes-sociais',
    visualCaption: 'Principais benefícios do uso corporativo de redes sociais (ENADE SI 2021 · Q10).',
    statements: [
      'I. As redes sociais representam oportunidades relevantes para a inteligência organizacional e competitiva, exigindo evolução na arquitetura de informação das empresas.',
      'II. A interação contínua nas redes sociais gera insumos úteis não apenas de consumidores, mas também de colaboradores, apoiando análises e decisões gerenciais.',
      'III. O simples fato de uma empresa adotar redes sociais já comprova sua maturidade técnica para incorporar esses dados ao planejamento estratégico e à arquitetura de informação.',
      'IV. A inteligência organizacional e competitiva apoia-se na capacidade de monitorar e interpretar informações para que a empresa se adapte e evolua de modo sustentável.',
    ],
    command: 'Considerando o contexto e o gráfico, é correto apenas o que se afirma em:',
    options: {
      A: 'I e IV.',
      B: 'II e III.',
      C: 'III e IV.',
      D: 'I, II e III.',
      E: 'I, II e IV.',
    },
    correctOption: 'E',
    hint: 'Avalie criticamente o item III: estar presente em redes sociais garante automaticamente maturidade técnica em planejamento estratégico e arquitetura de informação?',
    explanation:
      'Gabarito: E (I, II e IV). O item III está incorreto porque manter perfis ativos em redes sociais não assegura, por si só, capacidade técnica nem governança de dados para transformar essas interações em insumo estratégico estruturado. Os itens I, II e IV descrevem corretamente o papel da inteligência competitiva e do monitoramento digital.',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2021,
      questionNumber: 'Questão 10',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 1 — Fundamentos de SI, Gestão e Estratégia',
    },
  },
  {
    id: 'enade-2021-q30',
    topicId: 'sistemas-organizacoes',
    subtopicLabel: 'Sistemas de Informação Gerencial e Sistemas Especialistas',
    difficulty: 'medio',
    format: 'direta',
    contextText:
      'Os Sistemas de Informação Gerencial (SIG) reúnem recursos voltados à eficiência organizacional, incluindo sistemas de apoio à decisão, informação executiva e sistemas especialistas. Sistemas especialistas são soluções inteligentes capazes de armazenar e processar conhecimento de especialistas humanos em domínios específicos, como diagnósticos médicos.',
    contextCitation: 'Referência da prova: Spirlandelli et al. (2011), adaptado no ENADE 2021.',
    command:
      'Considerando a arquitetura de um sistema especialista aplicado a diagnósticos médicos, assinale a opção correta sobre seus componentes:',
    options: {
      A: 'A base de conhecimento tem como função armazenar axiomas gramaticais e léxicos definidos pelos especialistas.',
      B: 'A base de informações estratégicas concentra as técnicas de navegação sobre a base de conhecimento.',
      C: 'A base de regras é o módulo encarregado de traduzir todas as informações externas que interagem com o sistema.',
      D: 'O analisador semântico obtém e armazena diagnósticos médicos mediante o reconhecimento de regras gramaticais.',
      E: 'O motor de inferência concentra heurísticas e mecanismos de raciocínio utilizados para resolver problemas na execução das tarefas.',
    },
    correctOption: 'E',
    hint: 'Lembre-se dos dois pilares clássicos de um Sistema Especialista: Base de Conhecimento (fatos e regras do domínio) e Motor de Inferência (mecanismo que aplica raciocínio/heurísticas sobre a base).',
    explanation:
      'Gabarito: E. O motor de inferência é o núcleo de raciocínio de um sistema especialista, aplicando regras lógicas e heurísticas sobre a base de conhecimento para deduzir conclusões ou diagnósticos. As demais opções confundem componentes de compiladores/processamento de linguagem natural (axiomas léxicos, analisador semântico) com a arquitetura de sistemas especialistas.',
    source: {
      examName: 'ENADE — Sistemas de Informação',
      institution: 'INEP / MEC',
      year: 2021,
      questionNumber: 'Questão 30',
      category: 'ENADE',
      origin: 'caderno-disciplina',
      courseNotebook: 'Eixo 1 — Fundamentos de SI, Gestão e Estratégia',
    },
  },
];
