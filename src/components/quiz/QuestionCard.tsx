import {
  ArrowRight,
  Bookmark,
  BookMarked,
  CheckCircle2,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCapySkins } from '../../context/CapySkinContext';
import { XP_PER_CORRECT_ANSWER } from '../../services/gamification';
import type { OptionLetter, Question } from '../../types/domain';
import { TopicBadge } from '../common/TopicBadge';
import { CapyMascot, COSTUME_LABELS, type CapyMood } from '../mascots/CapyMascot';
import { QuestionVisual } from './QuestionVisual';

const LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

const DIFFICULTY_LABELS: Record<Question['difficulty'], string> = {
  facil: 'Nível fácil',
  medio: 'Nível médio',
  dificil: 'Nível difícil',
};

interface QuestionCardProps {
  question: Question;
  mode: 'study' | 'simulator';
  selectedOption?: OptionLetter;
  isSubmitted: boolean;
  isFavorite?: boolean;
  onSelectOption: (letter: OptionLetter) => void;
  onSubmitAnswer?: (usedHint: boolean) => void;
  onToggleFavorite?: () => void;
  onNextQuestion?: () => void;
  enableKeyboardShortcuts?: boolean;
}

export function QuestionCard({
  question,
  mode,
  selectedOption,
  isSubmitted,
  isFavorite = false,
  onSelectOption,
  onSubmitAnswer,
  onToggleFavorite,
  onNextQuestion,
  enableKeyboardShortcuts = true,
}: QuestionCardProps) {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setShowHint(false);
  }, [question.id]);

  useEffect(() => {
    if (!enableKeyboardShortcuts) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      const key = event.key.toUpperCase();
      if (!isSubmitted && LETTERS.includes(key as OptionLetter)) {
        onSelectOption(key as OptionLetter);
      } else if (
        mode === 'study' &&
        !isSubmitted &&
        key === 'D' &&
        !event.ctrlKey &&
        !event.metaKey
      ) {
        setShowHint(true);
      } else if (
        mode === 'study' &&
        !isSubmitted &&
        event.key === 'Enter' &&
        selectedOption &&
        onSubmitAnswer
      ) {
        onSubmitAnswer(showHint);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    enableKeyboardShortcuts,
    isSubmitted,
    mode,
    onSelectOption,
    onSubmitAnswer,
    selectedOption,
    showHint,
  ]);

  const isCorrect = selectedOption === question.correctOption;
  const { getSlotSkin } = useCapySkins();
  const hintCostume = getSlotSkin('study-hint');
  const feedbackCostume = getSlotSkin('study-feedback');

  const capyMood: CapyMood = isSubmitted
    ? isCorrect
      ? 'celebrating'
      : 'encouraging'
    : mode === 'simulator'
      ? 'focused'
      : showHint
        ? 'thinking'
        : 'idle';

  return (
    <article className="animate-fade-in overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-[#262E3A] dark:bg-[#151B23]">
      <div className="p-5 sm:p-8">
        {/* Cabeçalho limpo com metadados */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-[#262E3A]">
          <div className="flex flex-wrap items-center gap-2">
            <TopicBadge topicId={question.topicId} compact />
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {DIFFICULTY_LABELS[question.difficulty]}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F9F8F6] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-300">
              <BookMarked className="h-3 w-3 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
              {question.source.origin === 'caderno-disciplina'
                ? 'Caderno ENADE'
                : 'Complementar'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
              {question.source.category} · {question.source.year} · {question.source.questionNumber}
            </span>
            {onToggleFavorite && (
              <button
                type="button"
                onClick={onToggleFavorite}
                aria-label={isFavorite ? 'Remover dos favoritos' : 'Marcar para revisão'}
                aria-pressed={isFavorite}
                className={`rounded-lg border p-1.5 transition ${
                  isFavorite
                    ? 'border-amber-400 bg-amber-50 text-amber-600 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-700 dark:border-[#262E3A] dark:text-slate-500 dark:hover:text-slate-200'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Subtema */}
        <p className="mt-5 font-mono text-xs font-semibold tracking-wide text-[#1D4ED8] uppercase dark:text-blue-400">
          {question.subtopicLabel}
        </p>

        {/* Texto-base preenchendo toda a largura do card com alinhamento justificado */}
        {question.contextText && (
          <div className="mt-3 w-full space-y-2 text-[16px] leading-relaxed text-slate-700 dark:text-slate-200">
            <p className="text-justify hyphens-auto">{question.contextText}</p>
            {question.contextCitation && (
              <p className="text-right text-xs text-slate-500 italic dark:text-slate-400">
                {question.contextCitation}
              </p>
            )}
          </div>
        )}

        {/* Diagrama / Gráfico SVG oficial */}
        {question.visualId && (
          <QuestionVisual visualId={question.visualId} caption={question.visualCaption} />
        )}

        {/* Afirmações romanas */}
        {question.format === 'afirmacoes' && question.statements && (
          <ul className="mt-5 w-full space-y-2.5 border-l-2 border-slate-200 pl-4 text-justify text-[15.5px] leading-relaxed hyphens-auto text-slate-800 dark:border-[#262E3A] dark:text-slate-200">
            {question.statements.map((stmt) => (
              <li key={stmt}>{stmt}</li>
            ))}
          </ul>
        )}

        {/* Bloco Asserção-Razão com divisor PORQUE */}
        {question.format === 'assercao-razao' && question.assertionReason && (
          <div className="mt-5 w-full space-y-3 rounded-xl border border-slate-200 bg-[#F9F8F6] p-4 text-[15.5px] leading-relaxed text-slate-800 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-200">
            <p className="text-justify hyphens-auto">
              <strong className="mr-2 font-mono text-xs text-[#1D4ED8] dark:text-blue-400">I.</strong>
              {question.assertionReason.first}
            </p>
            <div className="flex items-center gap-3 py-0.5">
              <span className="h-px flex-1 bg-slate-200 dark:bg-[#262E3A]" />
              <span className="font-mono text-[11px] font-bold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                PORQUE
              </span>
              <span className="h-px flex-1 bg-slate-200 dark:bg-[#262E3A]" />
            </div>
            <p className="text-justify hyphens-auto">
              <strong className="mr-2 font-mono text-xs text-[#1D4ED8] dark:text-blue-400">II.</strong>
              {question.assertionReason.second}
            </p>
          </div>
        )}

        {/* Comando da questão */}
        <h3 className="mt-6 w-full text-justify font-display text-lg font-bold leading-snug hyphens-auto text-slate-950 dark:text-white">
          {question.command}
        </h3>

        {/* Dica progressiva acompanhada pela Capy Dexter */}
        {mode === 'study' && !isSubmitted && (
          <div className="mt-4">
            {!showHint ? (
              <button
                type="button"
                onClick={() => setShowHint(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/80 bg-amber-50/70 px-3 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100/80 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-300"
              >
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pedir dica conceitual (tecla D)</span>
              </button>
            ) : (
              <div className="animate-fade-in flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50/70 p-4 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-200">
                <CapyMascot costume={hintCostume} mood="thinking" size={56} animate={false} />
                <div>
                  <p className="font-display text-xs font-bold tracking-wide uppercase text-amber-800 dark:text-amber-300">
                    Dica · {COSTUME_LABELS[hintCostume]}
                  </p>
                  <p className="mt-1 text-justify leading-relaxed hyphens-auto">{question.hint}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Alternativas A-E como botões táteis 3D */}
        <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Alternativas da questão">
          {LETTERS.map((letter) => {
            const isSelected = selectedOption === letter;
            const isOptionCorrect = letter === question.correctOption;

            let optionClasses =
              'tactile-btn border-2 border-slate-200 bg-white shadow-[0_3px_0_0_#E2E5EC] hover:border-slate-300 hover:bg-slate-50/60 dark:border-[#262E3A] dark:bg-[#151B23] dark:shadow-[0_3px_0_0_#090C11] dark:hover:border-slate-600';
            let badgeClasses =
              'border-slate-200 bg-[#F9F8F6] text-slate-700 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-200';

            if (!isSubmitted && isSelected) {
              optionClasses =
                'tactile-btn border-2 border-[#1D4ED8] bg-[#1D4ED8]/[0.06] shadow-[0_3px_0_0_#1D4ED8] dark:border-blue-500 dark:bg-[#1D4ED8]/15 dark:shadow-[0_3px_0_0_#1E40AF]';
              badgeClasses = 'border-[#1D4ED8] bg-[#1D4ED8] text-white';
            } else if (isSubmitted && isOptionCorrect) {
              optionClasses =
                'border-2 border-[#1E9E5A] bg-[#1E9E5A]/[0.08] dark:bg-[#1E9E5A]/15';
              badgeClasses = 'border-[#1E9E5A] bg-[#1E9E5A] text-white';
            } else if (isSubmitted && isSelected && !isOptionCorrect) {
              optionClasses =
                'border-2 border-rose-500 bg-rose-50/80 dark:border-rose-600 dark:bg-rose-950/35';
              badgeClasses = 'border-rose-600 bg-rose-600 text-white';
            } else if (isSubmitted) {
              optionClasses =
                'border border-slate-200/70 bg-slate-50/50 opacity-70 dark:border-[#262E3A]/60 dark:bg-[#0D1117]/40';
            }

            return (
              <button
                key={letter}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isSubmitted}
                onClick={() => onSelectOption(letter)}
                className={`flex w-full items-start gap-3.5 rounded-2xl p-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${optionClasses}`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${badgeClasses}`}
                >
                  {letter}
                </span>
                <span className="flex-1 text-justify font-sans text-[15px] leading-relaxed hyphens-auto text-slate-800 dark:text-slate-100">
                  {question.options[letter]}
                </span>
                {isSubmitted && isOptionCorrect && (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1E9E5A]"
                    aria-label="Alternativa correta"
                  />
                )}
                {isSubmitted && isSelected && !isOptionCorrect && (
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"
                    aria-label="Alternativa incorreta"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Rodapé de confirmação no modo estudo */}
        {mode === 'study' && !isSubmitted && onSubmitAnswer && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-[#262E3A]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Atalhos: teclas{' '}
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-[#262E3A]">
                A
              </kbd>
              –
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-[#262E3A]">
                E
              </kbd>{' '}
              e{' '}
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-[#262E3A]">
                Enter
              </kbd>
            </p>
            <button
              type="button"
              disabled={!selectedOption}
              onClick={() => onSubmitAnswer(showHint)}
              className="tactile-btn tactile-trail inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Confirmar Resposta</span>
            </button>
          </div>
        )}
      </div>

      {/* Faixa inferior de feedback estilo Duolingo (tátil, limpa e com explicação fundamentada) */}
      {isSubmitted && (
        <div
          className={`border-t-2 p-5 sm:px-8 sm:py-6 ${
            isCorrect
              ? 'border-[#1E9E5A]/30 bg-[#1E9E5A]/[0.07] dark:bg-[#1E9E5A]/15'
              : 'border-rose-300 bg-rose-50/80 dark:border-rose-800 dark:bg-rose-950/35'
          }`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <CapyMascot costume={feedbackCostume} mood={capyMood} size={70} />

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4
                  className={`font-display text-base font-extrabold ${
                    isCorrect
                      ? 'text-[#146C3C] dark:text-emerald-300'
                      : 'text-rose-900 dark:text-rose-200'
                  }`}
                >
                  {isCorrect
                    ? 'Resposta correta.'
                    : `A alternativa correta é a letra ${question.correctOption}.`}
                </h4>

                <div className="flex items-center gap-2 font-mono text-xs">
                  {isCorrect && mode === 'study' && (
                    <span className="rounded-md bg-[#1E9E5A] px-2 py-0.5 font-bold text-white">
                      +{XP_PER_CORRECT_ANSWER} XP
                    </span>
                  )}
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-700 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-200">
                    Gabarito: {question.correctOption}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 w-full text-justify text-sm leading-relaxed hyphens-auto text-slate-800 dark:text-slate-200">
                {question.explanation}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 dark:border-[#262E3A]">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <strong className="font-semibold text-slate-800 dark:text-slate-200">
                    Fonte Oficial:
                  </strong>{' '}
                  {question.source.examName} · {question.source.institution} · {question.source.year}{' '}
                  · {question.source.questionNumber}
                  {question.source.courseNotebook ? ` (${question.source.courseNotebook})` : ''}
                </p>

                {onNextQuestion && (
                  <button
                    type="button"
                    onClick={onNextQuestion}
                    className={`tactile-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${
                      isCorrect ? 'tactile-trail' : 'tactile-cobalt'
                    }`}
                  >
                    <span>Continuar</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
