import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCapySkins } from '../../context/CapySkinContext';
import { ALL_QUESTIONS } from '../../data/questions';
import { TOPICS_BY_ID } from '../../data/topics';
import { XP_PER_SIMULATOR } from '../../services/gamification';
import { buildBalancedSimulator, evaluateSimulator } from '../../services/quizEngine';
import type {
  OptionLetter,
  Question,
  SimulatorResult,
  TopicId,
  UserProgress,
} from '../../types/domain';
import { TopicBadge } from '../common/TopicBadge';
import { CapyMascot } from '../mascots/CapyMascot';
import { QuestionCard } from '../quiz/QuestionCard';

interface SimulatorViewProps {
  progress: UserProgress;
  onCompleteSimulator: (
    result: SimulatorResult,
    answers: Partial<Record<string, OptionLetter>>,
    questions: Question[],
  ) => void;
  onStudyTopic: (topicId: TopicId) => void;
}

type SimulatorPhase = 'setup' | 'running' | 'finished';

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function SimulatorView({
  progress,
  onCompleteSimulator,
  onStudyTopic,
}: SimulatorViewProps) {
  const { getSlotSkin, rotateSlot } = useCapySkins();
  const simulatorCostume = getSlotSkin('simulator');
  const [phase, setPhase] = useState<SimulatorPhase>('setup');
  const [questionCount, setQuestionCount] = useState<5 | 10>(10);
  const [timedMode, setTimedMode] = useState(true);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<string, OptionLetter>>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [result, setResult] = useState<SimulatorResult | null>(null);

  const timeLimitSeconds = questionCount * 120;

  const finishSimulator = (
    currentQuestions: Question[],
    currentAnswers: Partial<Record<string, OptionLetter>>,
    duration: number,
  ) => {
    const evaluated = evaluateSimulator(currentQuestions, currentAnswers, duration);
    setResult(evaluated);
    rotateSlot('simulator');
    setPhase('finished');
    onCompleteSimulator(evaluated, currentAnswers, currentQuestions);
  };

  useEffect(() => {
    if (phase !== 'running') return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (timedMode && next >= timeLimitSeconds) {
          window.clearInterval(timer);
          finishSimulator(questions, answers, next);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timedMode, timeLimitSeconds, questions, answers]);

  const handleStart = () => {
    const picked = buildBalancedSimulator(ALL_QUESTIONS, questionCount);
    setQuestions(picked);
    setCurrentIndex(0);
    setAnswers({});
    setElapsedSeconds(0);
    setResult(null);
    setPhase('running');
  };

  if (phase === 'setup') {
    return (
      <div className="animate-fade-in mx-auto max-w-3xl space-y-8">
        <div className="flex items-start gap-3.5 border-b border-slate-200/90 pb-6 sm:gap-4 dark:border-[#262E3A]">
          <div className="shrink-0">
            <CapyMascot costume={simulatorCostume} mood="focused" size={82} className="h-16 w-16 sm:h-[82px] sm:w-[82px]" />
          </div>
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
              Avaliação Diagnóstica
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Simulado Estilo ENADE
            </h1>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Pratique em ritmo real de prova com seleção balanceada entre os 7 subtemas. Concluir um simulado rende +{XP_PER_SIMULATOR} XP e um diagnóstico por área.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#262E3A] dark:bg-[#151B23]">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Quantidade de Questões
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {([5, 10] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setQuestionCount(size)}
                    className={`tactile-btn rounded-2xl border-2 p-4 text-left ${
                      questionCount === size
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.06] shadow-[0_3px_0_0_#1D4ED8] dark:border-blue-500 dark:bg-[#1D4ED8]/15'
                        : 'border-slate-200 bg-white shadow-[0_3px_0_0_#E2E5EC] dark:border-[#262E3A] dark:bg-[#0D1117] dark:shadow-[0_3px_0_0_#090C11]'
                    }`}
                  >
                    <p className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                      {size} questões
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {size === 10 ? 'Cobre os 7 subtemas' : 'Revisão rápida'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Controle de Tempo
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTimedMode(true)}
                  className={`tactile-btn rounded-2xl border-2 p-4 text-left ${
                    timedMode
                      ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.06] shadow-[0_3px_0_0_#1D4ED8] dark:border-blue-500 dark:bg-[#1D4ED8]/15'
                      : 'border-slate-200 bg-white shadow-[0_3px_0_0_#E2E5EC] dark:border-[#262E3A] dark:bg-[#0D1117] dark:shadow-[0_3px_0_0_#090C11]'
                  }`}
                >
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Cronometrado
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {questionCount * 2} min (2 min/item)
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setTimedMode(false)}
                  className={`tactile-btn rounded-2xl border-2 p-4 text-left ${
                    !timedMode
                      ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.06] shadow-[0_3px_0_0_#1D4ED8] dark:border-blue-500 dark:bg-[#1D4ED8]/15'
                      : 'border-slate-200 bg-white shadow-[0_3px_0_0_#E2E5EC] dark:border-[#262E3A] dark:bg-[#0D1117] dark:shadow-[0_3px_0_0_#090C11]'
                  }`}
                >
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Tempo Livre
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Sem contagem regressiva
                  </p>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6 dark:border-[#262E3A]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Gabarito comentado e diagnóstico por unidade são exibidos ao concluir.
            </p>
            <button
              type="button"
              onClick={handleStart}
              className="tactile-btn tactile-trail inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Iniciar Simulado</span>
            </button>
          </div>
        </div>

        {progress.simulatorHistory.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#262E3A] dark:bg-[#151B23]">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Histórico Recente de Simulados
            </h2>
            <div className="mt-3 divide-y divide-slate-100 dark:divide-[#262E3A]">
              {progress.simulatorHistory.slice(0, 5).map((item) => {
                const pct = Math.round((item.correctCount / item.totalQuestions) * 100);
                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                  >
                    <span className="text-slate-600 dark:text-slate-300">
                      {new Date(item.completedAt).toLocaleString('pt-BR', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                      <span className="text-slate-500 dark:text-slate-400">
                        Tempo: {formatTime(item.durationSeconds)}
                      </span>
                      <span className="rounded-md bg-[#1D4ED8]/10 px-2 py-0.5 font-bold text-[#1D4ED8] dark:text-blue-300">
                        {item.correctCount}/{item.totalQuestions} ({pct}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (phase === 'running') {
    const current = questions[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const remainingSeconds = Math.max(timeLimitSeconds - elapsedSeconds, 0);

    return (
      <div className="animate-fade-in mx-auto max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#262E3A] dark:bg-[#151B23]">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
              Simulado em Andamento
            </p>
            <p className="font-display text-sm font-bold text-slate-900 tabular-nums dark:text-white">
              Questão {currentIndex + 1} de {questions.length} · {answeredCount} respondidas
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-1.5 font-mono text-sm font-semibold text-slate-700 tabular-nums dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-200">
              <Clock className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
              <span>
                {timedMode ? formatTime(remainingSeconds) : formatTime(elapsedSeconds)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => finishSimulator(questions, answers, elapsedSeconds)}
              className="tactile-btn tactile-trail inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Finalizar e Corrigir</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {questions.map((q, idx) => {
            const hasAnswer = Boolean(answers[q.id]);
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-8 min-w-8 rounded-lg border px-2 font-mono text-xs font-semibold transition ${
                  hasAnswer
                    ? 'border-[#1D4ED8]/40 bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-300'
                } ${isCurrent ? 'ring-2 ring-[#1D4ED8] ring-offset-1 dark:ring-offset-[#0D1117]' : ''}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {current && (
          <QuestionCard
            question={current}
            mode="simulator"
            selectedOption={answers[current.id]}
            isSubmitted={false}
            onSelectOption={(letter) =>
              setAnswers((prev) => ({
                ...prev,
                [current.id]: letter,
              }))
            }
          />
        )}

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => prev - 1)}
            className="tactile-btn tactile-neutral inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 disabled:opacity-40 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Anterior</span>
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => prev + 1)}
              className="tactile-btn tactile-cobalt inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
            >
              <span>Próxima</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => finishSimulator(questions, answers, elapsedSeconds)}
              className="tactile-btn tactile-trail inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
            >
              <Flag className="h-4 w-4" />
              <span>Entregar Simulado</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const scorePct =
    result && result.totalQuestions > 0
      ? Math.round((result.correctCount / result.totalQuestions) * 100)
      : 0;

  return (
    <div className="animate-fade-in mx-auto max-w-4xl space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#262E3A] dark:bg-[#151B23]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <CapyMascot
              costume={simulatorCostume}
              mood={scorePct >= 60 ? 'celebrating' : 'encouraging'}
              size={84}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="font-bold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
                  Simulado Concluído
                </span>
                <span className="rounded-md bg-[#1E9E5A] px-2 py-0.5 font-bold text-white">
                  +{XP_PER_SIMULATOR} XP
                </span>
              </div>
              <h1 className="mt-1.5 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white">
                {result?.correctCount ?? 0} de {result?.totalQuestions ?? 0} acertos ({scorePct}%)
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Tempo total:{' '}
                <strong className="font-mono tabular-nums">
                  {formatTime(result?.durationSeconds ?? 0)}
                </strong>{' '}
                ·{' '}
                {scorePct >= 70
                  ? 'Desempenho sólido nos subtemas avaliados.'
                  : 'Revise abaixo as justificativas para fortalecer os pontos de atenção.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="tactile-btn tactile-cobalt inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Novo Simulado</span>
          </button>
        </div>

        {result && (
          <div className="mt-6 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-3 dark:border-[#262E3A]">
            {(Object.entries(result.perTopic) as [TopicId, { total: number; correct: number }][]).map(
              ([topicId, stats]) => {
                const topic = TOPICS_BY_ID[topicId];
                const pct = Math.round((stats.correct / stats.total) * 100);
                return (
                  <div
                    key={topicId}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F9F8F6] p-4 dark:border-[#262E3A] dark:bg-[#0D1117]"
                  >
                    <div>
                      <TopicBadge topicId={topicId} compact />
                      <p className="mt-2 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                        {stats.correct}/{stats.total} ({pct}%)
                      </p>
                    </div>
                    {pct < 100 && (
                      <button
                        type="button"
                        onClick={() => onStudyTopic(topicId)}
                        className="mt-3 text-left text-xs font-bold text-[#1D4ED8] hover:underline dark:text-blue-400"
                      >
                        Reforçar {topic.shortTitle}
                      </button>
                    )}
                  </div>
                );
              },
            )}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Revisão Comentada das Questões
        </h2>
        {questions.map((q, idx) => {
          const chosen = answers[q.id];
          const ok = chosen === q.correctOption;
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#262E3A] dark:bg-[#151B23]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {ok ? (
                    <CheckCircle2 className="h-5 w-5 text-[#1E9E5A]" />
                  ) : (
                    <XCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                  )}
                  <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                    #{idx + 1} · {q.source.category} {q.source.year} · {q.source.questionNumber}
                  </span>
                </div>
                <TopicBadge topicId={q.topicId} compact />
              </div>

              <p className="mt-2.5 w-full text-justify font-display text-sm font-bold hyphens-auto text-slate-900 dark:text-white">
                {q.subtopicLabel} — {q.command}
              </p>

              <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs">
                <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700 dark:bg-[#0D1117] dark:text-slate-300">
                  Sua resposta: {chosen ?? 'Em branco'}
                </span>
                <span className="rounded bg-[#1E9E5A]/15 px-2 py-0.5 font-bold text-[#146C3C] dark:text-emerald-300">
                  Gabarito: {q.correctOption} ({q.options[q.correctOption]})
                </span>
              </div>

              <p className="mt-3 w-full text-justify text-sm leading-relaxed hyphens-auto text-slate-600 dark:text-slate-300">
                {q.explanation}
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
