import type { Question } from '../../types/domain';

export const COMPLEMENTARES_QUESTIONS: Question[] = [
  {
    id: 'comp-bb-2023-lgpd-anonimizacao',
    topicId: 'legislacao',
    subtopicLabel: 'LGPD (Lei nº 13.709/2018) — Anonimização de Dados',
    difficulty: 'facil',
    format: 'direta',
    contextText:
      'Um profissional responsável pela governança de dados pessoais em uma empresa precisa orientar a equipe sobre o procedimento técnico pelo qual um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo específico.',
    command:
      'Nos termos da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018), a utilização de meios técnicos razoáveis e disponíveis no momento do tratamento para atingir esse resultado denomina-se:',
    options: {
      A: 'Prevenção.',
      B: 'Bloqueio.',
      C: 'Anonimização.',
      D: 'Controle.',
      E: 'Cerceamento.',
    },
    correctOption: 'C',
    hint: 'O próprio radical da palavra indica tornar o titular "anônimo", removendo o vínculo direto ou indireto com a pessoa natural.',
    explanation:
      'Gabarito: C (Anonimização). Conforme o Art. 5º, inciso XI, da Lei nº 13.709/2018 (LGPD), anonimização é o emprego de meios técnicos razoáveis e disponíveis no momento do tratamento pelos quais um dado perde a possibilidade de associação direta ou indireta a um indivíduo. Bloqueio (B) refere-se à suspensão temporária de operação de tratamento; prevenção (A) é um princípio voltado a evitar danos.',
    source: {
      examName: 'Concurso Banco do Brasil — Escriturário / Agente de Tecnologia',
      institution: 'Fundação CESGRANRIO',
      year: 2023,
      questionNumber: 'Questão de LGPD (Art. 5º, XI)',
      category: 'Concurso',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-fgv-2024-lgpd-sensiveis',
    topicId: 'legislacao',
    subtopicLabel: 'LGPD (Lei nº 13.709/2018) — Dados Pessoais Sensíveis',
    difficulty: 'dificil',
    format: 'direta',
    contextText:
      'A LGPD estabelece regras mais rigorosas para o tratamento de dados pessoais sensíveis (como origem racial, convicção religiosa, dados genéticos, biométricos ou referentes à saúde), listando hipóteses taxativas no Art. 11.',
    command:
      'De acordo com a Lei nº 13.709/2018, assinale a hipótese em que o tratamento de dados pessoais sensíveis NÃO possui amparo legal (é injustificado):',
    options: {
      A: 'Quando o titular ou seu responsável legal consente, de forma específica e destacada, para finalidades específicas.',
      B: 'Quando indispensável para o cumprimento de obrigação legal ou regulatória pelo controlador.',
      C: 'Para a tutela da saúde, exclusivamente em procedimento realizado por profissionais de saúde, serviços de saúde ou autoridade sanitária.',
      D: 'Para a proteção do crédito, exclusivamente com o consentimento do titular.',
      E: 'Quando indispensável pela administração pública para execução de políticas públicas previstas em leis ou regulamentos.',
    },
    correctOption: 'D',
    hint: 'Compare o Art. 7º (dados pessoais comuns) com o Art. 11 (dados pessoais sensíveis): a hipótese de "proteção do crédito" existe para dados sensíveis?',
    explanation:
      'Gabarito: D. A proteção do crédito é uma base legal autorizada no Art. 7º, X, apenas para dados pessoais comuns — ela não integra o rol do Art. 11 destinado aos dados pessoais sensíveis (justamente para impedir práticas discriminatórias em análise de crédito). As alternativas A, B, C e E refletem hipóteses válidas do Art. 11 da LGPD.',
    source: {
      examName: 'Concurso DATAPREV — Área de Tecnologia da Informação',
      institution: 'Fundação Getulio Vargas (FGV)',
      year: 2024,
      questionNumber: 'Questão de LGPD (Art. 11)',
      category: 'Concurso',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-fgv-marco-civil-neutralidade',
    topicId: 'legislacao',
    subtopicLabel: 'Marco Civil da Internet (Lei nº 12.965/2014) — Neutralidade',
    difficulty: 'facil',
    format: 'direta',
    contextText:
      'O Marco Civil da Internet (Lei nº 12.965/2014) estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil, tendo a neutralidade da rede (Art. 9º) como um de seus pilares estruturantes.',
    command:
      'Assinale a alternativa que expressa corretamente a diretriz central da neutralidade da rede prevista no Marco Civil da Internet:',
    options: {
      A: 'Permitir que provedores de conexão priorizem comercialmente aplicações com maior tráfego para ampliar o retorno financeiro.',
      B: 'Assegurar que responsáveis pela transmissão, comutação ou roteamento tratem de forma isonômica quaisquer pacotes de dados, sem distinção por conteúdo, origem, destino, serviço ou aplicação.',
      C: 'Autorizar provedores a bloquear preventivamente conteúdos opinativos considerados polêmicos, dispensando ordem judicial.',
      D: 'Restringir o tráfego de aplicações de entretenimento sempre que houver acesso simultâneo a portais públicos.',
      E: 'Autorizar a discriminação de velocidades por aplicativo específico mesmo que isso rompa a isonomia do tráfego na rede.',
    },
    correctOption: 'B',
    hint: 'A palavra-chave do Art. 9º do Marco Civil da Internet é "isonomia" no tratamento dos pacotes de dados.',
    explanation:
      'Gabarito: B. O Art. 9º da Lei nº 12.965/2014 determina o tratamento isonômico de quaisquer pacotes de dados, vedando discriminação comercial por conteúdo, origem, destino, serviço, terminal ou aplicação. Exceções só se admitem por requisitos técnicos indispensáveis à prestação adequada do serviço ou para priorização de serviços de emergência.',
    source: {
      examName: 'Concursos Públicos de TI — Legislação Digital',
      institution: 'Fundação Getulio Vargas (FGV)',
      year: 2024,
      questionNumber: 'Questão de Marco Civil (Art. 9º)',
      category: 'Concurso',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-bb-2021-etica-espirito-publico',
    topicId: 'etica',
    subtopicLabel: 'Código de Ética e Valores Institucionais',
    difficulty: 'facil',
    format: 'direta',
    contextText:
      'Códigos de ética corporativos orientam a tomada de decisão de gestores e equipes técnicas de forma alinhada ao impacto social das organizações, buscando equilibrar resultados econômicos, inovação, eficiência e sustentabilidade.',
    command:
      'No contexto de códigos de ética de instituições públicas e de economia mista (como cobrado no Código de Ética do Banco do Brasil), a consideração prioritária do interesse coletivo na tomada de decisões corresponde diretamente ao valor:',
    options: {
      A: 'Inovação.',
      B: 'Eficiência.',
      C: 'Confiabilidade.',
      D: 'Espírito público.',
      E: 'Senso de dono.',
    },
    correctOption: 'D',
    hint: 'Qual valor ético está ligado diretamente ao compromisso com o bem comum e o interesse da coletividade acima de interesses particulares?',
    explanation:
      'Gabarito: D (Espírito público). No Código de Ética analisado pela banca, Espírito Público traduz justamente o compromisso de considerar o interesse coletivo e o bem-estar da sociedade nas decisões institucionais. Inovação, eficiência, confiabilidade e senso de dono têm focos operacionais, técnicos ou de responsabilização por resultados.',
    source: {
      examName: 'Concurso Banco do Brasil — Escriturário / Tecnologia',
      institution: 'Fundação CESGRANRIO',
      year: 2021,
      questionNumber: 'Questão de Ética Corporativa',
      category: 'Concurso',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-fgv-2024-etica-ia',
    topicId: 'etica',
    subtopicLabel: 'Ética no Uso de Inteligência Artificial e Governança',
    difficulty: 'medio',
    format: 'direta',
    contextText:
      'O avanço de ferramentas de Inteligência Artificial generativa e analítica na elaboração de relatórios, pesquisas e códigos-fonte trouxe novas demandas éticas para a governança corporativa e acadêmica.',
    command:
      'Sob a perspectiva da governança moderna e da integridade institucional, o emprego ético de tecnologias de Inteligência Artificial na produção de documentos, pesquisas ou códigos deve:',
    options: {
      A: 'Ser totalmente proibido em qualquer organização por inviabilizar o zelo com o patrimônio institucional.',
      B: 'Substituir integralmente a revisão humana, transferindo toda a responsabilidade jurídica ao fornecedor do modelo.',
      C: 'Respeitar direitos autorais e declarar de forma transparente o suporte computacional utilizado, prevenindo plágio e falsificação de dados.',
      D: 'Priorizar a velocidade de entrega mesmo que isso amplifique vieses algorítmicos ou discriminação em decisões organizacionais.',
      E: 'Coletar e reter dados pessoais irrestritamente para treinar modelos internos em finalidades secundárias não informadas aos titulares.',
    },
    correctOption: 'C',
    hint: 'Os pilares éticos da IA responsável são transparência, respeito à propriedade intelectual, supervisão humana e mitigação de vieses.',
    explanation:
      'Gabarito: C. Diretrizes contemporâneas de ética em IA destacam transparência (declarar explicitamente o auxílio computacional), respeito aos direitos autorais, verificação humana contra alucinações ou falsificações e conformidade legal com a privacidade. Proibir indiscriminadamente (A), abdicar da responsabilidade humana (B), tolerar vieses (D) ou coletar dados sem finalidade clara (E) violam princípios éticos e legais.',
    source: {
      examName: 'Concursos Públicos — Governança e Ética em IA',
      institution: 'Fundação Getulio Vargas (FGV)',
      year: 2024,
      questionNumber: 'Questão de Ética em IA',
      category: 'Concurso',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-enade-2018-design-thinking',
    topicId: 'inovacao',
    subtopicLabel: 'Inovação Guiada pelo Design (Design Thinking)',
    difficulty: 'medio',
    format: 'afirmacoes',
    contextText:
      'A abordagem de inovação guiada pelo Design Thinking complementa a visão puramente tecnológica ou mercadológica ao propor novos significados para produtos, serviços e relacionamentos, articulando dimensões cognitivas, emocionais e sensoriais da experiência humana.',
    contextCitation: 'Referência da prova: ENADE 2018 (Inovação e Design Thinking).',
    statements: [
      'I. O profissional que aplica Design Thinking problematiza aspectos sensoriais e humanos para conceber soluções centradas na experiência e no bem-estar das pessoas.',
      'II. O processo de Design Thinking caracteriza-se por ser estritamente linear, sem retornos entre etapas após a definição inicial do escopo.',
      'III. A abordagem analisa problemas complexos sob múltiplas perspectivas por meio da colaboração entre equipes multidisciplinares.',
    ],
    command: 'A partir dos princípios do Design Thinking como motor de inovação, é correto o que se afirma em:',
    options: {
      A: 'I, apenas.',
      B: 'II, apenas.',
      C: 'I e III, apenas.',
      D: 'II e III, apenas.',
      E: 'I, II e III.',
    },
    correctOption: 'C',
    hint: 'Lembre-se do funcionamento de ciclos de empatia, ideação e prototipação: o Design Thinking é linear ou iterativo?',
    explanation:
      'Gabarito: C (I e III). O Design Thinking é essencialmente iterativo, exploratório e não linear — equipes voltam constantemente a etapas anteriores conforme aprendem com protótipos e usuários (o que invalida o item II). Foco na experiência humana (I) e colaboração multidisciplinar (III) são pilares centrais dessa metodologia de inovação.',
    source: {
      examName: 'ENADE — Design / Gestão da Inovação',
      institution: 'INEP / MEC',
      year: 2018,
      questionNumber: 'Questão de Design Thinking',
      category: 'ENADE',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-cesgranrio-marketplace-digital',
    topicId: 'inovacao',
    subtopicLabel: 'Modelos de Negócio na Economia Digital',
    difficulty: 'facil',
    format: 'direta',
    contextText:
      'A transformação digital consolidou modelos de negócio baseados em plataformas que conectam oferta e demanda em larga escala. Em um desses modelos, um gestor mantém um ambiente digital centralizado — análogo a um centro comercial virtual — onde múltiplos vendedores e prestadores ofertam produtos e serviços diretamente aos consumidores.',
    command:
      'Na economia digital, o modelo de negócios descrito no enunciado corresponde a:',
    options: {
      A: 'Startup.',
      B: 'Marketplace.',
      C: 'Fintech.',
      D: 'Mobile Banking.',
      E: 'Internet Banking.',
    },
    correctOption: 'B',
    hint: 'Pense em grandes plataformas digitais que reúnem lojas parceiras em um único ambiente de compra on-line.',
    explanation:
      'Gabarito: B (Marketplace). O marketplace atua como intermediador digital conectando múltiplos vendedores e compradores em uma única plataforma. Startup (A) designa organização emergente em busca de modelo escalável sob incerteza; Fintech (C), Mobile Banking (D) e Internet Banking (E) referem-se especificamente ao ecossistema de serviços financeiros digitais.',
    source: {
      examName: 'Concurso Banco do Brasil — Transformação Digital',
      institution: 'Fundação CESGRANRIO',
      year: 2023,
      questionNumber: 'Questão de Modelos Digitais',
      category: 'Concurso',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-enade-2022-pix-inclusao',
    topicId: 'impactos-sociais',
    subtopicLabel: 'Plataformas Digitais, PIX e Inclusão Financeira',
    difficulty: 'facil',
    format: 'direta',
    contextText:
      'A digitalização acelerada do comércio alcançou desde grandes corporações até microempreendedores individuais (MEIs). Nesse cenário, o lançamento do PIX em 2020 pelo Banco Central do Brasil, operando de forma instantânea e com recursos como QR Code, transformou o ecossistema brasileiro de pagamentos.',
    contextCitation: 'Referência da prova: ENADE 2022 — Formação Geral.',
    command: 'Considerando os impactos socioeconômicos do PIX na sociedade brasileira, é correto afirmar que ele:',
    options: {
      A: 'Alavanca a concentração de mercado em poucos bancos tradicionais.',
      B: 'Impõe altos custos de transação obrigatórios para pessoas físicas.',
      C: 'Extinguiu legalmente todas as operações de TED no sistema bancário.',
      D: 'Promove inclusão financeira ao democratizar o acesso a pagamentos eletrônicos.',
      E: 'Restringe-se exclusivamente a transferências realizadas entre pessoas físicas.',
    },
    correctOption: 'D',
    hint: 'Avalie o impacto social do PIX para pequenos empreendedores e cidadãos que antes enfrentavam tarifas elevadas para receber pagamentos digitais.',
    explanation:
      'Gabarito: D. O PIX ampliou significativamente a inclusão financeira e digital no Brasil, permitindo transações instantâneas 24/7, gratuitas para pessoas físicas e acessíveis a pequenos negócios (inclusive via QR Code). Ele estimula competição (contrariando A), tem baixo custo (contrariando B), atende pessoas físicas, empresas e governo (contrariando E) e coexiste com a TED (contrariando C).',
    source: {
      examName: 'ENADE — Formação Geral',
      institution: 'INEP / MEC',
      year: 2022,
      questionNumber: 'Questão de Plataformas Digitais e PIX',
      category: 'ENADE',
      origin: 'complementar-verificada',
    },
  },
  {
    id: 'comp-enade-2011-exclusao-digital',
    topicId: 'impactos-sociais',
    subtopicLabel: 'Exclusão Digital, Políticas Públicas e Sociedade da Informação',
    difficulty: 'medio',
    format: 'afirmacoes',
    contextText:
      'Na sociedade da informação, o conceito de exclusão digital descreve grupos sociais mantidos à margem do acesso e do uso efetivo das Tecnologias da Informação e Comunicação (TIC), ampliando desigualdades no acesso ao conhecimento, à cidadania e à geração de renda.',
    contextCitation: 'Referência da prova: ENADE 2011 — Formação Geral.',
    statements: [
      'I. Mapear a exclusão digital no país auxilia gestores públicos a identificar com maior precisão o público prioritário para políticas de inclusão digital.',
      'II. O uso democrático das TICs cumpre papel social relevante ao ampliar o acesso à informação e favorecer maior mobilidade social e econômica.',
      'III. O direito à informação não se relaciona aos direitos sociais, pois trata exclusivamente de aspectos técnicos sem impacto sobre a cidadania.',
      'IV. A principal causa da exclusão digital no Brasil decorre da inexistência de tecnologia moderna no país, e não de barreiras socioeconômicas e educacionais.',
    ],
    command: 'Considerando o papel social das TICs e o combate à exclusão digital, é correto apenas o que se afirma em:',
    options: {
      A: 'I, apenas.',
      B: 'II e III.',
      C: 'III e IV.',
      D: 'I e II.',
      E: 'I, II e IV.',
    },
    correctOption: 'D',
    hint: 'Reflita sobre a causa real da exclusão digital no Brasil: faltam tecnologias disponíveis no país ou há desigualdade socioeconômica, de infraestrutura e de letramento?',
    explanation:
      'Gabarito: D (I e II). Mapear a exclusão orienta políticas públicas eficazes (I) e democratizar TICs promove cidadania e mobilidade socioeconômica (II). O item III é falso porque o acesso à informação é pilar contemporâneo da cidadania e dos direitos sociais; o item IV é falso porque a exclusão digital deriva sobretudo de desigualdades socioeconômicas, regionais e educacionais, não de ausência absoluta de tecnologia no país.',
    source: {
      examName: 'ENADE — Formação Geral',
      institution: 'INEP / MEC',
      year: 2011,
      questionNumber: 'Questão de Exclusão Digital',
      category: 'ENADE',
      origin: 'complementar-verificada',
    },
  },
];
