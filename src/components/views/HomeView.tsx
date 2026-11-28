import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Flame,
  Layers,
  Lightbulb,
  Play,
  RotateCcw,
  Target,
  Timer,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCapySkins } from '../../context/CapySkinContext';
import { PROJECT_META } from '../../data/projectMeta';
import { ALL_QUESTIONS, BANK_STATS } from '../../data/questions';
import { TRAIL_UNIT_SLOTS } from '../../services/capyRotation';
import { computeGamificationSnapshot } from '../../services/gamification';
import type { AppView, Question, TopicId, UserProgress } from '../../types/domain';
import { TopicIcon } from '../common/TopicBadge';
import {
  ALL_CAPY_SKINS,
  CapyMascot,
  CAPY_SKINS_BY_ID,
  COSTUME_LABELS,
} from '../mascots/CapyMascot';

interface HomeViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onOpenQuestion: (question: Question) => void;
  onOpenUnitFlashcards: (topicId: TopicId) => void;
  onResetProgress: () => void;
}

// Curva sinuosa limpa e proporcional (desktop vs mobile vertical com espaço lateral para a Capy)
const NODE_OFFSETS = [0, -48, -62, -20, 42, 58, 16];
const MOBILE_NODE_OFFSETS = [0, -18, -24, -6, 18, 22, 6];
const SVG_WIDTH = 360;
const MOBILE_SVG_WIDTH = 328;
const SVG_CENTER_X = SVG_WIDTH / 2;
const STEP_HEIGHT = 152;
const MOBILE_STEP_HEIGHT = 138;
const FIRST_NODE_Y = 52;

function useIsCompactViewport(): boolean {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 639px)').matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = (event: MediaQueryListEvent) => setIsCompact(event.matches);
    setIsCompact(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isCompact;
}

const CAPY_INTERACTIVE_TIPS = [
  'Use as teclas A a E e Enter durante o estudo para manter um ritmo constante de prova.',
  'Os flashcards ao final de cada unidade ajudam a fixar definições recorrentes no ENADE.',
  'No Simulado ENADE você avalia os 7 temas em conjunto e recebe diagnóstico por unidade.',
  'Salve como favoritas as questões mais complexas para revisar antes da avaliação.',
];

function shortNodeLabel(q: Question): string {
  const num = q.source.questionNumber.replace('Questão ', 'Q');
  if (q.source.category === 'ENADE' && /^Q\d+$/.test(num)) {
    return `ENADE ${String(q.source.year).slice(-2)} · ${num}`;
  }
  return `${q.source.category} ${String(q.source.year).slice(-2)}`;
}

export function HomeView({
  progress,
  onNavigate,
  onOpenQuestion,
  onOpenUnitFlashcards,
  onResetProgress,
}: HomeViewProps) {
  const snapshot = computeGamificationSnapshot(ALL_QUESTIONS, progress);
  const { getSlotSkin, rotateSlot } = useCapySkins();
  const isCompactViewport = useIsCompactViewport();
  const [openTipUnitId, setOpenTipUnitId] = useState<TopicId | null>(null);
  const [capyTipIndex, setCapyTipIndex] = useState<number | null>(null);
  const [capyPopping, setCapyPopping] = useState(false);

  const answeredTotal = Object.keys(progress.answers).length;
  const dailyPercent = Math.min(
    100,
    Math.round((snapshot.dailyCompletedCount / snapshot.dailyGoalTarget) * 100),
  );

  const activeSidebarCostume = getSlotSkin('sidebar');
  const activeSidebarSkinMeta = CAPY_SKINS_BY_ID[activeSidebarCostume];

  const defaultCapyMessage =
    answeredTotal === 0
      ? 'Inicie pela Unidade 01 ou acesse qualquer estação da trilha. Cada acerto rende 20 XP.'
      : snapshot.masteredUnitsCount === snapshot.totalUnits
        ? 'Todas as 7 unidades foram concluídas. Consolide seu desempenho no Simulado ENADE.'
        : snapshot.recommendedQuestion
          ? `Próxima estação recomendada: ${snapshot.recommendedQuestion.subtopicLabel}.`
          : 'Continue avançando no seu ritmo pela trilha.';

  const displayedCapyMessage =
    capyTipIndex !== null ? CAPY_INTERACTIVE_TIPS[capyTipIndex] : defaultCapyMessage;

  const handleInteractWithSidebarCapy = () => {
    setCapyPopping(true);
    rotateSlot('sidebar');
    setCapyTipIndex((prev) => (prev === null ? 0 : (prev + 1) % CAPY_INTERACTIVE_TIPS.length));
    window.setTimeout(() => setCapyPopping(false), 700);
  };

  return (
    <div>
      {/* Cabeçalho editorial limpo — sem menções a AEC no corpo principal */}
      <section className="mb-10 border-b border-slate-200/90 pb-8 dark:border-[#262E3A]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
              Sistemas de Informação · Trilha de Estudos
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {PROJECT_META.appName}: {PROJECT_META.subtitle}
            </h1>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Pratique por unidades com {BANK_STATS.totalActive} questões oficiais comentadas do ENADE e concursos recentes, justificativas técnicas e 14 flashcards de revisão.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {snapshot.recommendedQuestion && (
              <button
                type="button"
                onClick={() => onOpenQuestion(snapshot.recommendedQuestion!)}
                className="tactile-btn tactile-trail inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{answeredTotal > 0 ? 'Continuar trilha' : 'Iniciar trilha'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('simulado')}
              className="tactile-btn tactile-neutral inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-100"
            >
              <Timer className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" strokeWidth={1.75} />
              <span>Simulado ENADE</span>
            </button>
          </div>
        </div>

        {/* Orientações de uso em 3 passos */}
        <ol
          aria-label="Como usar a plataforma em 3 passos"
          className="mt-7 grid gap-4 border-t border-slate-200/70 pt-6 sm:grid-cols-3 dark:border-[#262E3A]"
        >
          {[
            {
              num: '01',
              title: 'Percorra as unidades',
              text: 'Avance na sequência sugerida ou acesse diretamente qualquer questão dos 7 eixos temáticos.',
            },
            {
              num: '02',
              title: 'Valide com feedback técnico',
              text: 'Consulte a dica conceitual quando precisar e confira o gabarito comentado com a fonte oficial.',
            },
            {
              num: '03',
              title: 'Consolide a aprendizagem',
              text: 'Revise os conceitos-chave nos flashcards e teste seu desempenho no Simulado ENADE.',
            },
          ].map((step) => (
            <li key={step.num} className="flex items-start gap-3">
              <span className="mt-0.5 font-mono text-xs font-bold text-[#1D4ED8] dark:text-blue-400">
                {step.num}
              </span>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {step.title}
                </p>
                <p className="mt-0.5 text-sm leading-snug text-slate-600 dark:text-slate-400">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Layout Principal: Trilha Sinuosa à esquerda + Painel Lateral Sticky do Bit à direita */}
      <div className="grid items-start gap-8 xl:grid-cols-[1fr_296px]">
        {/* Coluna da Trilha Sinuosa */}
        <div className="space-y-14">
          {snapshot.units.map((unit, unitIdx) => {
            const isMascotRight = unitIdx % 2 === 0;
            const unitCostume = getSlotSkin(TRAIL_UNIT_SLOTS[unitIdx]);
            const tipOpen = openTipUnitId === unit.topic.id;
            const totalNodes = unit.questions.length + 1; // questões + revisão de flashcards
            const activeSvgWidth = isCompactViewport ? MOBILE_SVG_WIDTH : SVG_WIDTH;
            const activeStepHeight = isCompactViewport ? MOBILE_STEP_HEIGHT : STEP_HEIGHT;
            const svgHeight = FIRST_NODE_Y + (totalNodes - 1) * activeStepHeight + 56;

            // No mobile, deslocamos o eixo da curva para o lado oposto à Capy, garantindo espaço lateral limpo
            const laneCenterX = isCompactViewport
              ? isMascotRight
                ? 106
                : activeSvgWidth - 106
              : SVG_CENTER_X;
            const offsets = isCompactViewport ? MOBILE_NODE_OFFSETS : NODE_OFFSETS;

            // Coordenadas exatas de cada nó para desenhar curvas Bezier conectadas
            const nodePoints = Array.from({ length: totalNodes }, (_, idx) => ({
              x: laneCenterX + offsets[(unitIdx * 2 + idx) % offsets.length],
              y: FIRST_NODE_Y + idx * activeStepHeight,
            }));

            return (
              <section
                key={unit.topic.id}
                aria-labelledby={`unit-heading-${unit.topic.id}`}
                className="relative"
              >
                {/* Cabeçalho refinado da Unidade com barra fina de progresso na base */}
                <div
                  className={`overflow-hidden rounded-2xl border-2 transition ${
                    unit.isMastered
                      ? 'border-[#1E9E5A]/45 bg-[#1E9E5A]/[0.05] dark:border-[#1E9E5A]/45 dark:bg-[#1E9E5A]/10'
                      : 'border-slate-200 bg-white dark:border-[#262E3A] dark:bg-[#151B23]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 px-5 py-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          unit.isMastered
                            ? 'border-[#1E9E5A]/30 bg-[#1E9E5A] text-white'
                            : 'border-slate-200 bg-[#F9F8F6] text-slate-700 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-200'
                        }`}
                      >
                        {unit.isMastered ? (
                          <Check className="h-5 w-5" strokeWidth={2.5} />
                        ) : (
                          <TopicIcon iconName={unit.topic.iconName} className="h-5 w-5" />
                        )}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                            Unidade {unit.topic.unitNumber}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">
                            · {unit.correctCount}/{unit.questions.length} dominadas
                          </span>
                        </div>
                        <h2
                          id={`unit-heading-${unit.topic.id}`}
                          className="mt-0.5 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white"
                        >
                          {unit.topic.title}
                        </h2>
                        <p className="mt-0.5 max-w-[54ch] text-sm text-slate-600 dark:text-slate-400">
                          {unit.topic.description}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          {unit.topic.keyConcepts.map((concept) => (
                            <span
                              key={concept}
                              className="rounded-md border border-slate-200/80 bg-[#F9F8F6] px-2 py-0.5 font-mono text-[10.5px] font-medium text-slate-600 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-400"
                            >
                              {concept}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenUnitFlashcards(unit.topic.id)}
                        className="tactile-btn tactile-neutral inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200"
                      >
                        <Layers
                          className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400"
                          strokeWidth={1.75}
                        />
                        <span>Guia ({unit.flashcardsTotal})</span>
                      </button>
                    </div>
                  </div>

                  {/* Barra fina de progresso integrada na base do cabeçalho */}
                  <div className="h-1 w-full bg-slate-100 dark:bg-[#0D1117]">
                    <div
                      className="h-full bg-[#1E9E5A] transition-all duration-500"
                      style={{ width: `${unit.completionPercent}%` }}
                    />
                  </div>
                </div>

                {/* Caminho Sinuoso com Curvas SVG Bezier reais + Mascote Capy lateral (mobile, tablet e desktop) */}
                <div className="relative mx-auto mt-6 flex w-full max-w-[360px] flex-col items-center">
                  {/* Curvas Bezier conectando cada estação exatamente no centro */}
                  <svg
                    width={activeSvgWidth}
                    height={svgHeight}
                    viewBox={`0 0 ${activeSvgWidth} ${svgHeight}`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-full w-full overflow-visible"
                  >
                    {nodePoints.slice(0, -1).map((from, idx) => {
                      const to = nodePoints[idx + 1];
                      const midY = (from.y + to.y) / 2;
                      const pathD = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
                      const prevQuestion = unit.questions[idx];
                      const isSegmentDone = Boolean(
                        prevQuestion && progress.answers[prevQuestion.id]?.isCorrect,
                      );

                      return (
                        <g key={`${from.x}-${from.y}-${idx}`}>
                          {/* Trilha de fundo sutil */}
                          <path
                            d={pathD}
                            fill="none"
                            strokeWidth="8"
                            strokeLinecap="round"
                            className="stroke-slate-200/45 dark:stroke-[#1E2633]"
                          />
                          {/* Linha principal (verde contínua se concluída, tracejada elegante se pendente) */}
                          <path
                            d={pathD}
                            fill="none"
                            strokeWidth={isSegmentDone ? '3.5' : '2.5'}
                            strokeLinecap="round"
                            strokeDasharray={isSegmentDone ? undefined : '6 7'}
                            className={
                              isSegmentDone
                                ? 'stroke-[#1E9E5A] transition-colors duration-300'
                                : 'stroke-slate-300 dark:stroke-[#334054]'
                            }
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Mascote Capy com fantasia temática na curva lateral (mobile, tablet e desktop) */}
                  <div
                    className={`absolute top-1/2 z-20 flex -translate-y-1/2 flex-col items-center ${
                      isMascotRight
                        ? 'right-0 sm:-right-28'
                        : 'left-0 sm:-left-28'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenTipUnitId(tipOpen ? null : unit.topic.id)}
                      aria-expanded={tipOpen}
                      aria-label={`Ver dica da ${COSTUME_LABELS[unitCostume]} para a Unidade ${unit.topic.unitNumber}`}
                      className="group relative flex flex-col items-center focus:outline-none"
                    >
                      <div className="transition-transform duration-200 group-hover:scale-105">
                        <CapyMascot
                          costume={unitCostume}
                          mood={unit.isMastered ? 'celebrating' : unit.topic.capyMood}
                          size={isCompactViewport ? 76 : 88}
                        />
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-0.5 font-mono text-[9.5px] font-semibold whitespace-nowrap text-slate-600 shadow-2xs transition group-hover:border-[#1D4ED8] group-hover:text-[#1D4ED8] sm:px-2.5 sm:text-[10px] dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-300">
                        <Lightbulb className="h-2.5 w-2.5 text-amber-500" />
                        <span>{COSTUME_LABELS[unitCostume]}</span>
                      </span>
                    </button>

                    {tipOpen && (
                      <div
                        className={`animate-fade-in z-30 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-3.5 text-left text-xs leading-relaxed text-slate-700 shadow-lg sm:w-60 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-200 ${
                          isMascotRight
                            ? 'self-end sm:self-center'
                            : 'self-start sm:self-center'
                        }`}
                      >
                        <p className="font-mono text-[10px] font-bold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
                          {COSTUME_LABELS[unitCostume]} · Ponto-chave
                        </p>
                        <p className="mt-1">{unit.topic.mascotTip}</p>
                      </div>
                    )}
                  </div>

                  {/* Estações (questões + marco final de flashcards) alinhadas exatamente às curvas */}
                  <div className="relative z-10 w-full" style={{ height: `${svgHeight}px` }}>
                    {unit.questions.map((question, qIdx) => {
                      const pt = nodePoints[qIdx];
                      const ans = progress.answers[question.id];
                      const isCorrect = Boolean(ans?.isCorrect);
                      const isWrong = Boolean(ans && !ans.isCorrect);
                      const isRecommended = snapshot.recommendedQuestion?.id === question.id;

                      let nodeStyle =
                        'border-2 border-slate-300 bg-white text-slate-700 shadow-[0_5px_0_0_#CBD5E1] hover:border-[#1D4ED8] dark:border-[#323C4B] dark:bg-[#151B23] dark:text-slate-200 dark:shadow-[0_5px_0_0_#090C11]';

                      if (isCorrect) {
                        nodeStyle =
                          'border-2 border-[#1E9E5A] bg-[#1E9E5A] text-white shadow-[0_5px_0_0_#157441]';
                      } else if (isWrong) {
                        nodeStyle =
                          'border-2 border-amber-500 bg-amber-50 text-amber-800 shadow-[0_5px_0_0_#D97706] dark:bg-amber-950/50 dark:text-amber-200';
                      } else if (isRecommended) {
                        nodeStyle =
                          'border-2 border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-[0_5px_0_0_#173BA8]';
                      }

                      return (
                        <div
                          key={question.id}
                          className="absolute flex -translate-x-1/2 flex-col items-center"
                          style={{
                            left: `${(pt.x / activeSvgWidth) * 100}%`,
                            top: `${pt.y - 32}px`,
                          }}
                        >
                          {isRecommended && (
                            <span className="animate-tag-bob pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#1D4ED8] uppercase shadow-xs dark:border-[#262E3A] dark:bg-[#151B23] dark:text-blue-300">
                              {answeredTotal === 0 ? 'Começar' : 'Próxima'}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => onOpenQuestion(question)}
                            aria-label={`Abrir questão: ${question.subtopicLabel}`}
                            title={question.subtopicLabel}
                            className={`trail-node relative flex h-16 w-16 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1117] ${nodeStyle}`}
                          >
                            {isRecommended && (
                              <span
                                aria-hidden="true"
                                className="animate-ring-breath pointer-events-none absolute -inset-2.5 rounded-full border-2 border-[#1D4ED8]/40 dark:border-blue-400/40"
                              />
                            )}
                            {/* Anel interno delicado de acabamento */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-1 rounded-full border border-white/25 dark:border-white/10"
                            />
                            {isCorrect ? (
                              <Check className="h-7 w-7" strokeWidth={2.75} aria-hidden="true" />
                            ) : isWrong ? (
                              <RotateCcw className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
                            ) : (
                              <BookOpen className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                            )}
                          </button>

                          <span className="mt-2.5 rounded-full bg-[#F9F8F6]/90 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-slate-600 dark:bg-[#0D1117]/90 dark:text-slate-400">
                            {shortNodeLabel(question)}
                          </span>
                          <span className="max-w-[144px] truncate text-center text-xs text-slate-500 sm:max-w-[175px] dark:text-slate-400">
                            {question.subtopicLabel}
                          </span>
                        </div>
                      );
                    })}

                    {/* Marco final da unidade (Flashcards / Checkpoint) */}
                    {(() => {
                      const pt = nodePoints[unit.questions.length];
                      const cardsDone = unit.flashcardsReviewed === unit.flashcardsTotal;
                      return (
                        <div
                          className="absolute flex -translate-x-1/2 flex-col items-center"
                          style={{
                            left: `${(pt.x / activeSvgWidth) * 100}%`,
                            top: `${pt.y - 28}px`,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => onOpenUnitFlashcards(unit.topic.id)}
                            aria-label={`Revisar flashcards da unidade ${unit.topic.title}`}
                            className={`trail-node relative flex h-14 w-14 items-center justify-center rounded-2xl border-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                              cardsDone
                                ? 'border-[#1E9E5A] bg-[#1E9E5A]/15 text-[#146C3C] shadow-[0_4px_0_0_#1E9E5A] dark:text-emerald-300'
                                : 'border-slate-300 bg-white text-slate-600 shadow-[0_4px_0_0_#CBD5E1] hover:border-[#1D4ED8] dark:border-[#323C4B] dark:bg-[#151B23] dark:text-slate-300 dark:shadow-[0_4px_0_0_#090C11]'
                            }`}
                          >
                            {cardsDone ? (
                              <Award className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
                            ) : (
                              <Layers className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                            )}
                          </button>
                          <span className="mt-2 rounded-full bg-[#F9F8F6]/90 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-slate-500 dark:bg-[#0D1117]/90 dark:text-slate-400">
                            Revisão ({unit.flashcardsReviewed}/{unit.flashcardsTotal})
                          </span>
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Separador sutil entre unidades */}
                {unitIdx < snapshot.units.length - 1 && (
                  <div className="mt-4 flex items-center gap-3 text-slate-300 dark:text-[#262E3A]">
                    <span className="h-px flex-1 bg-current" />
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-slate-400 uppercase dark:text-slate-500">
                      Próxima unidade
                    </span>
                    <span className="h-px flex-1 bg-current" />
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Barra Lateral Sticky da Mascote Capy */}
        <aside className="space-y-5 xl:sticky xl:top-7" aria-label="Resumo de progresso">
          {/* Card Principal Interativo da Mascote Capy (troca de fantasia ao clicar) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#262E3A] dark:bg-[#151B23]">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={handleInteractWithSidebarCapy}
                aria-label="Interagir com a Capy para trocar a fantasia e ver uma dica rápida"
                title="Clique na Capy para trocar a fantasia"
                className="group relative flex flex-col items-center rounded-2xl transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <CapyMascot
                  costume={activeSidebarCostume}
                  mood={
                    capyPopping || snapshot.masteredUnitsCount === snapshot.totalUnits
                      ? 'celebrating'
                      : 'idle'
                  }
                  size={74}
                />
              </button>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
                  Nível {snapshot.rank.level}
                </p>
                <p className="truncate font-display text-base font-extrabold text-slate-900 dark:text-white">
                  {snapshot.rank.title}
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {snapshot.totalXp} XP
                  {snapshot.xpNeededForNext !== null
                    ? ` · ${snapshot.xpIntoLevel}/${snapshot.xpNeededForNext} próx. nível`
                    : ' · Nível máximo'}
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 text-[10.5px] font-mono text-slate-400 dark:text-slate-500">
              <span className="truncate" title={`${activeSidebarSkinMeta.label} (${activeSidebarSkinMeta.series}) · ${ALL_CAPY_SKINS.length} skins`}>
                {activeSidebarSkinMeta.label}
              </span>
              <button
                type="button"
                onClick={handleInteractWithSidebarCapy}
                className="shrink-0 font-semibold text-[#1D4ED8] hover:underline dark:text-blue-400"
              >
                Trocar fantasia
              </button>
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#0D1117]">
              <div
                className="h-full rounded-full bg-[#1E9E5A] transition-all duration-500"
                style={{ width: `${Math.max(snapshot.levelProgressPercent, 4)}%` }}
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {displayedCapyMessage}
            </p>

            {snapshot.recommendedQuestion && (
              <button
                type="button"
                onClick={() => onOpenQuestion(snapshot.recommendedQuestion!)}
                className="tactile-btn tactile-cobalt mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
              >
                <span>Abrir próxima estação</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Métricas e Meta do Dia */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#262E3A] dark:bg-[#151B23]">
            <div className="grid grid-cols-3 divide-x divide-slate-200 text-center dark:divide-[#262E3A]">
              <div className="px-1">
                <Flame
                  className="mx-auto h-4 w-4 text-amber-600 dark:text-amber-400"
                  strokeWidth={2}
                />
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                  {progress.currentStreak}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Ofensiva</p>
              </div>
              <div className="px-1">
                <Zap className="mx-auto h-4 w-4 text-[#1E9E5A]" strokeWidth={2} />
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                  {snapshot.totalXp}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">XP</p>
              </div>
              <div className="px-1">
                <Award
                  className="mx-auto h-4 w-4 text-[#1D4ED8] dark:text-blue-400"
                  strokeWidth={2}
                />
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                  {snapshot.masteredUnitsCount}/{snapshot.totalUnits}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Unidades</p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-[#262E3A]">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                  <Target className="h-3.5 w-3.5 text-[#1E9E5A]" />
                  Meta do dia
                </span>
                <span className="font-mono font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                  {snapshot.dailyCompletedCount}/{snapshot.dailyGoalTarget}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#0D1117]">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-500"
                  style={{ width: `${dailyPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {snapshot.dailyGoalReached
                  ? 'Meta diária concluída. Excelente constância nos estudos.'
                  : 'Responda 5 questões ou simulados hoje para manter o ritmo.'}
              </p>
            </div>
          </div>

          {/* Atalhos Complementares */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#262E3A] dark:bg-[#151B23]">
            <p className="font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Prática Complementar
            </p>
            <div className="mt-3 space-y-2">
              <button
                type="button"
                onClick={() => onNavigate('simulado')}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-[#262E3A] dark:text-slate-100 dark:hover:bg-[#0D1117]"
              >
                <span>Fazer Simulado ENADE</span>
                <span className="font-mono text-xs text-[#1E9E5A]">+50 XP</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-[#262E3A] dark:text-slate-100 dark:hover:bg-[#0D1117]"
              >
                <span>Catálogo Oficial e PDF</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </button>
            </div>

            {answeredTotal > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reiniciar meu progresso local</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
