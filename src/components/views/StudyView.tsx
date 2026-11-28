import { ArrowLeft, ArrowRight, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCapySkins } from '../../context/CapySkinContext';
import { ALL_QUESTIONS } from '../../data/questions';
import {
  DEFAULT_FILTERS,
  filterQuestions,
  type QuestionFilterCriteria,
} from '../../services/quizEngine';
import type { OptionLetter, UserProgress } from '../../types/domain';
import { CapyMascot } from '../mascots/CapyMascot';
import { QuestionCard } from '../quiz/QuestionCard';
import { QuestionFilters } from '../quiz/QuestionFilters';

interface StudyViewProps {
  progress: UserProgress;
  filters: QuestionFilterCriteria;
  targetQuestionId?: string | null;
  onFiltersChange: (next: QuestionFilterCriteria) => void;
  onAnswerQuestion: (
    questionId: string,
    selected: OptionLetter,
    isCorrect: boolean,
    usedHint: boolean,
  ) => void;
  onToggleFavorite: (questionId: string) => void;
  onBackToTrail: () => void;
}

export function StudyView({
  progress,
  filters,
  targetQuestionId,
  onFiltersChange,
  onAnswerQuestion,
  onToggleFavorite,
  onBackToTrail,
}: StudyViewProps) {
  const filteredQuestions = useMemo(
    () => filterQuestions(ALL_QUESTIONS, filters, progress),
    [filters, progress],
  );

  const { getSlotSkin, rotateMany } = useCapySkins();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [draftSelection, setDraftSelection] = useState<OptionLetter | undefined>(undefined);
  const [retakingIds, setRetakingIds] = useState<Record<string, boolean>>({});
  const [showControls, setShowControls] = useState(false);

  // Posiciona na questão específica clicada na trilha, ou na primeira questão do filtro
  useEffect(() => {
    if (targetQuestionId) {
      const idx = filteredQuestions.findIndex((q) => q.id === targetQuestionId);
      if (idx >= 0) {
        setCurrentIndex(idx);
        setDraftSelection(undefined);
        return;
      }
    }
    setCurrentIndex(0);
    setDraftSelection(undefined);
  }, [
    targetQuestionId,
    filters.topicId,
    filters.origin,
    filters.difficulty,
    filters.onlyFavorites,
    filters.onlyUnanswered,
    filters.searchTerm,
    filteredQuestions.length,
  ]);

  const currentQuestion = filteredQuestions[currentIndex];
  const savedAnswer = currentQuestion ? progress.answers[currentQuestion.id] : undefined;
  const isRetaking = currentQuestion ? Boolean(retakingIds[currentQuestion.id]) : false;
  const isSubmitted = Boolean(savedAnswer) && !isRetaking;
  const displayedSelection = isSubmitted ? savedAnswer?.selectedOption : draftSelection;

  const sessionProgressPct =
    filteredQuestions.length > 0
      ? Math.round(((currentIndex + 1) / filteredQuestions.length) * 100)
      : 0;

  const activeFiltersCount = [
    filters.topicId !== 'todos',
    filters.origin !== 'todas',
    filters.difficulty !== 'todas',
    filters.onlyFavorites,
    filters.onlyUnanswered,
    filters.searchTerm.trim() !== '',
  ].filter(Boolean).length;

  const handleSelectQuestion = (nextIdx: number) => {
    setCurrentIndex(nextIdx);
    setDraftSelection(undefined);
    rotateMany(['study-hint', 'study-feedback']);
  };

  const handleSubmit = (usedHint: boolean) => {
    if (!currentQuestion || !draftSelection) return;
    const isCorrect = draftSelection === currentQuestion.correctOption;
    onAnswerQuestion(currentQuestion.id, draftSelection, isCorrect, usedHint);
    setRetakingIds((prev) => ({ ...prev, [currentQuestion.id]: false }));
  };

  const handleRetake = () => {
    if (!currentQuestion) return;
    setRetakingIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    setDraftSelection(undefined);
    rotateMany(['study-hint', 'study-feedback']);
  };

  return (
    <div className="animate-fade-in mx-auto max-w-4xl space-y-6">
      {/* Barra superior focada de lição (estilo Brilliant / Duolingo) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToTrail}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Voltar à trilha</span>
        </button>

        <div className="flex flex-1 items-center gap-3 min-w-[200px]">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-[#262E3A]">
            <div
              className="h-full rounded-full bg-[#1E9E5A] transition-all duration-300"
              style={{ width: `${sessionProgressPct}%` }}
            />
          </div>
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
            {filteredQuestions.length > 0 ? `${currentIndex + 1}/${filteredQuestions.length}` : '0/0'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowControls((prev) => !prev)}
          aria-expanded={showControls}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
            showControls || activeFiltersCount > 0
              ? 'border-[#1D4ED8]/40 bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-200'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Filtros e mapa{activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ''}</span>
        </button>
      </div>

      {/* Divulgação progressiva: filtros e mapa abrem apenas sob demanda */}
      {showControls && (
        <div className="animate-fade-in space-y-3">
          <QuestionFilters
            filters={filters}
            onChange={onFiltersChange}
            resultCount={filteredQuestions.length}
            totalCount={ALL_QUESTIONS.length}
          />

          {filteredQuestions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-[#262E3A] dark:bg-[#151B23]">
              {filteredQuestions.map((q, idx) => {
                const ans = progress.answers[q.id];
                const isCurrent = idx === currentIndex;
                let pillClasses =
                  'border-slate-200 bg-[#F9F8F6] text-slate-600 hover:border-slate-300 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-300';

                if (ans?.isCorrect) {
                  pillClasses =
                    'border-[#1E9E5A]/40 bg-[#1E9E5A]/15 text-[#146C3C] dark:text-emerald-300';
                } else if (ans && !ans.isCorrect) {
                  pillClasses =
                    'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300';
                }

                if (isCurrent) {
                  pillClasses +=
                    ' ring-2 ring-[#1D4ED8] ring-offset-1 dark:ring-offset-[#151B23] font-bold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleSelectQuestion(idx)}
                    aria-label={`Ir para questão ${idx + 1}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`h-8 min-w-8 rounded-lg border px-2 font-mono text-xs transition ${pillClasses}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {filteredQuestions.length === 0 || !currentQuestion ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-[#262E3A] dark:bg-[#151B23]">
          <CapyMascot costume={getSlotSkin('study-empty')} mood="thinking" size={76} className="mx-auto mb-3" />
          <p className="font-display text-base font-bold text-slate-900 dark:text-white">
            Nenhuma questão corresponde aos filtros selecionados.
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Limpe os filtros para visualizar todas as 25 questões da trilha.
          </p>
          <button
            type="button"
            onClick={() => onFiltersChange(DEFAULT_FILTERS)}
            className="tactile-btn tactile-cobalt mt-4 rounded-xl px-4 py-2 text-sm font-bold"
          >
            Mostrar todas as questões
          </button>
        </div>
      ) : (
        <div>
          <QuestionCard
            question={currentQuestion}
            mode="study"
            selectedOption={displayedSelection}
            isSubmitted={isSubmitted}
            isFavorite={progress.favorites.includes(currentQuestion.id)}
            onSelectOption={(letter) => setDraftSelection(letter)}
            onSubmitAnswer={handleSubmit}
            onToggleFavorite={() => onToggleFavorite(currentQuestion.id)}
            onNextQuestion={
              currentIndex < filteredQuestions.length - 1
                ? () => handleSelectQuestion(currentIndex + 1)
                : onBackToTrail
            }
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => handleSelectQuestion(currentIndex - 1)}
              className="tactile-btn tactile-neutral inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 disabled:opacity-40 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>

            <div className="flex items-center gap-2">
              {isSubmitted && (
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-200"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Refazer</span>
                </button>
              )}

              <button
                type="button"
                disabled={currentIndex >= filteredQuestions.length - 1}
                onClick={() => handleSelectQuestion(currentIndex + 1)}
                className="tactile-btn tactile-cobalt inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold disabled:opacity-40"
              >
                <span>Próxima</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
