import type { QuestionVisualId } from '../../types/domain';

interface QuestionVisualProps {
  visualId: QuestionVisualId;
  caption?: string;
}

export function QuestionVisual({ visualId, caption }: QuestionVisualProps) {
  return (
    <figure className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="overflow-x-auto">
        {visualId === 'enade-2017-q13-cadeia-valor' && <ValueChainDiagram />}
        {visualId === 'enade-2017-q29-bpms-niveis' && <BpmsLevelsDiagram />}
        {visualId === 'enade-2021-q10-redes-sociais' && <SocialMediaChart />}
        {visualId === 'enade-2021-q28-governanca-fatores' && <GovernanceFactorsDiagram />}
      </div>
      {caption && (
        <figcaption className="mt-3 border-t border-slate-200/80 pt-2 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ValueChainDiagram() {
  return (
    <svg
      viewBox="0 0 740 310"
      className="mx-auto h-auto w-full min-w-[560px] max-w-[740px]"
      role="img"
      aria-label="Diagrama da Cadeia de Valor de TI com Processos de Apoio e Processos Primários convergindo para Vantagem Competitiva"
    >
      {/* Rótulos laterais */}
      <text
        x="14"
        y="76"
        className="fill-slate-700 text-[12px] font-semibold dark:fill-slate-200"
      >
        Processos
      </text>
      <text
        x="14"
        y="92"
        className="fill-slate-700 text-[12px] font-semibold dark:fill-slate-200"
      >
        de apoio
      </text>
      <path
        d="M84 18 L76 18 L76 146 L84 146"
        fill="none"
        className="stroke-slate-400 dark:stroke-slate-500"
        strokeWidth="1.5"
      />

      <text
        x="10"
        y="214"
        className="fill-slate-700 text-[12px] font-semibold dark:fill-slate-200"
      >
        Processos
      </text>
      <text
        x="10"
        y="230"
        className="fill-slate-700 text-[12px] font-semibold dark:fill-slate-200"
      >
        de negócio
      </text>
      <text
        x="10"
        y="246"
        className="fill-slate-700 text-[12px] font-semibold dark:fill-slate-200"
      >
        primários
      </text>
      <path
        d="M84 162 L76 162 L76 292 L84 292"
        fill="none"
        className="stroke-slate-400 dark:stroke-slate-500"
        strokeWidth="1.5"
      />

      {/* Seta externa da cadeia de valor */}
      <polygon
        points="92,18 625,18 725,155 625,292 92,292"
        className="fill-white stroke-blue-700 dark:fill-slate-950 dark:stroke-blue-400"
        strokeWidth="2"
      />

      {/* Faixas de Processos de Apoio */}
      <line x1="92" y1="50" x2="648" y2="50" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <line x1="92" y1="82" x2="672" y2="82" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <line x1="92" y1="114" x2="695" y2="114" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <line x1="92" y1="152" x2="722" y2="152" className="stroke-blue-700 dark:stroke-blue-400" strokeWidth="2" />

      <text x="360" y="32" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
        Coordenação administrativa e serviços de apoio
      </text>
      <text x="360" y="45" textAnchor="middle" className="fill-blue-700 text-[10.5px] dark:fill-blue-300">
        Intranet de fluxo de trabalho colaborativo
      </text>

      <text x="360" y="64" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
        Gerenciamento de recursos humanos
      </text>
      <text x="360" y="77" textAnchor="middle" className="fill-blue-700 text-[10.5px] dark:fill-blue-300">
        Intranet de benefícios de funcionários
      </text>

      <text x="360" y="96" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
        Desenvolvimento tecnológico
      </text>
      <text x="360" y="109" textAnchor="middle" className="fill-blue-700 text-[10.5px] dark:fill-blue-300">
        Extranet de desenvolvimento de produtos com parceiros
      </text>

      <text x="360" y="130" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">
        Obtenção de recursos
      </text>
      <text x="360" y="144" textAnchor="middle" className="fill-blue-700 text-[10.5px] dark:fill-blue-300">
        Portais de e-commerce para fornecedores
      </text>

      {/* Divisórias verticais dos Processos Primários */}
      <line x1="196" y1="152" x2="196" y2="292" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <line x1="298" y1="152" x2="298" y2="292" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <line x1="406" y1="152" x2="406" y2="292" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <line x1="504" y1="152" x2="504" y2="292" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
      <line x1="600" y1="152" x2="600" y2="292" className="stroke-blue-700/60 dark:stroke-blue-400/60" strokeWidth="1.5" />

      {/* Coluna 1 */}
      <text x="144" y="176" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">Logística</text>
      <text x="144" y="190" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">de entrada</text>
      <text x="144" y="226" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">Armazenamento</text>
      <text x="144" y="240" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">automatizado</text>
      <text x="144" y="254" textAnchor="middle" className="fill-blue-700 text-[10px] italic dark:fill-blue-300">just-in-time</text>

      {/* Coluna 2 */}
      <text x="247" y="182" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">Operações</text>
      <text x="247" y="226" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">Produção flexível</text>
      <text x="247" y="240" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">apoiada por</text>
      <text x="247" y="254" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">computador</text>

      {/* Coluna 3 */}
      <text x="352" y="176" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">Logística</text>
      <text x="352" y="190" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">de saída</text>
      <text x="352" y="222" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">Pontos de venda</text>
      <text x="352" y="236" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">e processamento</text>
      <text x="352" y="250" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">de pedidos on-line</text>

      {/* Coluna 4 */}
      <text x="455" y="176" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">Marketing</text>
      <text x="455" y="190" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">e vendas</text>
      <text x="455" y="228" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">Marketing</text>
      <text x="455" y="242" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">direcionado</text>

      {/* Coluna 5 */}
      <text x="552" y="176" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">Atendimento</text>
      <text x="552" y="190" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">ao cliente</text>
      <text x="552" y="226" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">Gestão do</text>
      <text x="552" y="240" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">relacionamento</text>
      <text x="552" y="254" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">com o cliente</text>

      {/* Ponta da seta */}
      <text x="655" y="150" textAnchor="middle" className="fill-emerald-700 text-[11.5px] font-bold dark:fill-emerald-400">
        Vantagem
      </text>
      <text x="655" y="166" textAnchor="middle" className="fill-emerald-700 text-[11.5px] font-bold dark:fill-emerald-400">
        competitiva
      </text>
    </svg>
  );
}

function BpmsLevelsDiagram() {
  return (
    <svg
      viewBox="0 0 460 270"
      className="mx-auto h-auto w-full max-w-[460px]"
      role="img"
      aria-label="Diagrama do processo Revisão do plano de vendas passando dos níveis Operacional, Tático e Estratégico"
    >
      <defs>
        <marker id="arrow-up" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" className="fill-blue-600 dark:fill-blue-400" />
        </marker>
      </defs>

      {/* Faixa 1 - Estratégico */}
      <rect
        x="16"
        y="12"
        width="428"
        height="76"
        rx="10"
        className="fill-indigo-50/90 stroke-indigo-300 dark:fill-indigo-950/40 dark:stroke-indigo-700"
        strokeWidth="1.5"
      />
      <text x="34" y="42" className="fill-indigo-800 text-[11px] font-bold uppercase dark:fill-indigo-300">
        Nível Estratégico
      </text>
      <text x="34" y="60" className="fill-slate-700 text-[12px] font-medium dark:fill-slate-200">
        Diretoria de marketing
      </text>
      <rect
        x="220"
        y="25"
        width="206"
        height="50"
        rx="8"
        className="fill-white stroke-indigo-400 dark:fill-slate-950 dark:stroke-indigo-500"
        strokeWidth="1.5"
      />
      <text x="323" y="48" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">
        Revisão do plano
      </text>
      <text x="323" y="64" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">
        de vendas
      </text>

      {/* Faixa 2 - Tático */}
      <rect
        x="16"
        y="97"
        width="428"
        height="76"
        rx="10"
        className="fill-blue-50/90 stroke-blue-300 dark:fill-blue-950/40 dark:stroke-blue-700"
        strokeWidth="1.5"
      />
      <text x="34" y="127" className="fill-blue-800 text-[11px] font-bold uppercase dark:fill-blue-300">
        Nível Tático
      </text>
      <text x="34" y="145" className="fill-slate-700 text-[12px] font-medium dark:fill-slate-200">
        Departamento de vendas
      </text>
      <rect
        x="220"
        y="110"
        width="206"
        height="50"
        rx="8"
        className="fill-white stroke-blue-400 dark:fill-slate-950 dark:stroke-blue-500"
        strokeWidth="1.5"
      />
      <text x="323" y="133" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">
        Comparação com
      </text>
      <text x="323" y="149" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">
        o previsto
      </text>

      {/* Faixa 3 - Operacional */}
      <rect
        x="16"
        y="182"
        width="428"
        height="76"
        rx="10"
        className="fill-sky-50/90 stroke-sky-300 dark:fill-sky-950/40 dark:stroke-sky-700"
        strokeWidth="1.5"
      />
      <text x="34" y="212" className="fill-sky-800 text-[11px] font-bold uppercase dark:fill-sky-300">
        Nível Operacional
      </text>
      <text x="34" y="230" className="fill-slate-700 text-[12px] font-medium dark:fill-slate-200">
        Setor de vendas
      </text>
      <rect
        x="220"
        y="195"
        width="206"
        height="50"
        rx="8"
        className="fill-white stroke-sky-400 dark:fill-slate-950 dark:stroke-sky-500"
        strokeWidth="1.5"
      />
      <text x="323" y="224" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">
        Apuração das vendas
      </text>

      {/* Setas ascendentes */}
      <line
        x1="323"
        y1="194"
        x2="323"
        y2="162"
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="2.2"
        markerEnd="url(#arrow-up)"
      />
      <line
        x1="323"
        y1="109"
        x2="323"
        y2="77"
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="2.2"
        markerEnd="url(#arrow-up)"
      />
    </svg>
  );
}

function SocialMediaChart() {
  const bars = [
    { label: 'Divulgação da marca', pct: 53.0, color: '#EA580C' },
    { label: 'Engajamento com audiência', pct: 44.2, color: '#0284C7' },
    { label: 'Aumento de vendas e clientes', pct: 38.1, color: '#DB2777' },
    { label: 'Aumento de tráfego no site/blog', pct: 35.0, color: '#059669' },
    { label: 'Outro', pct: 0.3, color: '#06B6D4' },
  ];

  const maxAxis = 60;
  const chartLeft = 200;
  const chartWidth = 420;

  return (
    <svg
      viewBox="0 0 660 245"
      className="mx-auto h-auto w-full min-w-[500px] max-w-[660px]"
      role="img"
      aria-label="Gráfico de barras horizontais dos principais benefícios do uso de redes sociais: Divulgação 53%, Engajamento 44,2%, Aumento de vendas 38,1%, Tráfego 35%, Outro 0,3%"
    >
      {/* Linhas de grade verticais */}
      {[0, 20, 40, 60].map((tick) => {
        const x = chartLeft + (tick / maxAxis) * chartWidth;
        return (
          <g key={tick}>
            <line
              x1={x}
              y1={14}
              x2={x}
              y2={205}
              className={
                tick === 0
                  ? 'stroke-slate-500 dark:stroke-slate-400'
                  : 'stroke-slate-200 dark:stroke-slate-700'
              }
              strokeWidth={tick === 0 ? 1.5 : 1}
              strokeDasharray={tick === 0 ? undefined : '4 3'}
            />
            <text
              x={x}
              y={226}
              textAnchor="middle"
              className="fill-slate-600 font-mono text-[11px] font-medium dark:fill-slate-300"
            >
              {tick},0%
            </text>
          </g>
        );
      })}

      {bars.map((bar, index) => {
        const y = 24 + index * 37;
        const width = Math.max((bar.pct / maxAxis) * chartWidth, 4);
        return (
          <g key={bar.label}>
            <text
              x={chartLeft - 12}
              y={y + 17}
              textAnchor="end"
              className="fill-slate-700 text-[11.5px] font-medium dark:fill-slate-200"
            >
              {bar.label}
            </text>
            <rect x={chartLeft} y={y} width={width} height={24} rx="5" fill={bar.color} />
            <text
              x={chartLeft + width + 8}
              y={y + 16.5}
              className="font-mono text-[11.5px] font-bold"
              fill={bar.color}
            >
              {bar.pct.toFixed(1).replace('.', ',')}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function GovernanceFactorsDiagram() {
  return (
    <svg
      viewBox="0 0 640 220"
      className="mx-auto h-auto w-full min-w-[480px] max-w-[640px]"
      role="img"
      aria-label="Diagrama dos cinco fatores motivadores que convergem para a Governança de TI: TI como prestadora de serviços, Ambientes de negócios, Marcos de regulação, Integração Tecnológica e Segurança da informação"
    >
      <defs>
        <marker id="gov-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" className="fill-slate-700 dark:fill-slate-300" />
        </marker>
      </defs>

      {/* Caixas à esquerda */}
      {[
        { y: 14, lines: ['TI como prestadora', 'de serviços'] },
        { y: 84, lines: ['Ambientes de', 'negócios'] },
        { y: 154, lines: ['Marcos de', 'regulação'] },
      ].map((box) => (
        <g key={box.lines[0]}>
          <rect
            x="16"
            y={box.y}
            width="175"
            height="50"
            rx="10"
            className="fill-white stroke-slate-300 dark:fill-slate-950 dark:stroke-slate-600"
            strokeWidth="1.5"
          />
          <text
            x="103"
            y={box.y + 22}
            textAnchor="middle"
            className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-100"
          >
            {box.lines[0]}
          </text>
          <text
            x="103"
            y={box.y + 38}
            textAnchor="middle"
            className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-100"
          >
            {box.lines[1]}
          </text>
        </g>
      ))}

      {/* Caixa central */}
      <rect
        x="248"
        y="68"
        width="144"
        height="82"
        rx="14"
        className="fill-blue-600 stroke-blue-700 dark:fill-blue-700 dark:stroke-blue-400"
        strokeWidth="2"
      />
      <text x="320" y="104" textAnchor="middle" className="fill-white text-[13px] font-bold">
        Governança de
      </text>
      <text x="320" y="124" textAnchor="middle" className="fill-white text-[15px] font-extrabold">
        TI
      </text>

      {/* Caixas à direita */}
      {[
        { y: 34, lines: ['Integração', 'Tecnológica'] },
        { y: 134, lines: ['Segurança da', 'informação'] },
      ].map((box) => (
        <g key={box.lines[0]}>
          <rect
            x="448"
            y={box.y}
            width="175"
            height="52"
            rx="10"
            className="fill-white stroke-slate-300 dark:fill-slate-950 dark:stroke-slate-600"
            strokeWidth="1.5"
          />
          <text
            x="535"
            y={box.y + 23}
            textAnchor="middle"
            className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-100"
          >
            {box.lines[0]}
          </text>
          <text
            x="535"
            y={box.y + 39}
            textAnchor="middle"
            className="fill-slate-800 text-[11.5px] font-semibold dark:fill-slate-100"
          >
            {box.lines[1]}
          </text>
        </g>
      ))}

      {/* Setas apontando para Governança de TI */}
      <line x1="191" y1="39" x2="245" y2="85" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#gov-arrow)" />
      <line x1="191" y1="109" x2="245" y2="109" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#gov-arrow)" />
      <line x1="191" y1="179" x2="245" y2="133" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#gov-arrow)" />
      <line x1="448" y1="60" x2="396" y2="95" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#gov-arrow)" />
      <line x1="448" y1="160" x2="396" y2="123" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#gov-arrow)" />
    </svg>
  );
}
