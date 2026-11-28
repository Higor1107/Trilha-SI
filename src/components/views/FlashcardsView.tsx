import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  RotateCw,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCapySkins } from '../../context/CapySkinContext';
import { FLASHCARDS } from '../../data/flashcards';
import { TOPICS } from '../../data/topics';
import type { TopicId, UserProgress } from '../../types/domain';
import { TopicBadge } from '../common/TopicBadge';
import { CapyMascot } from '../mascots/CapyMascot';

interface FlashcardsViewProps {
  progress: UserProgress;
  initialTopic?: TopicId | 'todos';
  onMarkReviewed: (flashcardId: string) => void;
}

export function FlashcardsView({
  progress,
  initialTopic = 'todos',
  onMarkReviewed,
}: FlashcardsViewProps) {
  const { getSlotSkin, rotateSlot } = useCapySkins();
  const flashcardCostume = getSlotSkin('flashcards');
  const [selectedTopic, setSelectedTopic] = useState<TopicId | 'todos'>(initialTopic);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setSelectedTopic(initialTopic);
  }, [initialTopic]);

  const cards = useMemo(
    () =>
      selectedTopic === 'todos'
        ? FLASHCARDS
        : FLASHCARDS.filter((card) => card.topicId === selectedTopic),
    [selectedTopic],
  );

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [selectedTopic]);

  const current = cards[index];
  const isReviewed = current ? progress.reviewedFlashcards.includes(current.id) : false;

  const handleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    if (next && current) {
      onMarkReviewed(current.id);
    }
  };

  const handleNavigate = (delta: number) => {
    setFlipped(false);
    setIndex((prev) => (prev + delta + cards.length) % cards.length);
    rotateSlot('flashcards');
  };

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/90 pb-5 dark:border-[#262E3A]">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="shrink-0">
            <CapyMascot
              costume={flashcardCostume}
              mood={flipped ? 'celebrating' : 'idle'}
              size={74}
              className="h-16 w-16 sm:h-[74px] sm:w-[74px]"
            />
          </div>
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
              Revisão Conceitual
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Flashcards Interativos 3D
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Clique no cartão para revelar a definição conceitual e o ponto de atenção para provas.
            </p>
          </div>
        </div>

        <span className="rounded-xl border border-[#1E9E5A]/30 bg-[#1E9E5A]/10 px-3 py-1 font-mono text-xs font-bold text-[#146C3C] tabular-nums dark:text-emerald-300">
          {progress.reviewedFlashcards.length}/{FLASHCARDS.length} revisados
        </span>
      </div>

      {/* Filtro limpo por unidade */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setSelectedTopic('todos');
            rotateSlot('flashcards');
          }}
          className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            selectedTopic === 'todos'
              ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-300'
          }`}
        >
          Todos ({FLASHCARDS.length})
        </button>
        {TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => {
              setSelectedTopic(topic.id);
              rotateSlot('flashcards');
            }}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              selectedTopic === topic.id
                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-300'
            }`}
          >
            {topic.shortTitle}
          </button>
        ))}
      </div>

      {current && (
        <>
          <div className="perspective-1000">
            <button
              type="button"
              onClick={handleFlip}
              aria-label={flipped ? 'Mostrar frente do flashcard' : 'Virar flashcard para ver resposta'}
              className="group block w-full text-left focus:outline-none"
            >
              <div
                className={`transform-style-3d relative min-h-[320px] w-full transition-transform duration-500 ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Frente */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-7 shadow-[0_5px_0_0_#E2E5EC] transition group-hover:border-[#1D4ED8]/50 dark:border-[#262E3A] dark:bg-[#151B23] dark:shadow-[0_5px_0_0_#090C11]">
                  <div className="flex items-center justify-between gap-2">
                    <TopicBadge topicId={current.topicId} compact />
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      Cartão {index + 1} / {cards.length}
                    </span>
                  </div>

                  <div className="my-auto py-6 text-center">
                    <p className="font-mono text-[11px] font-bold tracking-widest text-[#1D4ED8] uppercase dark:text-blue-400">
                      Pergunta-Chave
                    </p>
                    <h2 className="mx-auto mt-3 max-w-[34ch] font-display text-xl font-bold leading-snug text-slate-950 sm:text-2xl dark:text-white">
                      {current.front}
                    </h2>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-[#262E3A] dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] dark:text-blue-400">
                      <RotateCw className="h-3.5 w-3.5" />
                      Clique para virar
                    </span>
                    {isReviewed && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1E9E5A]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Revisado
                      </span>
                    )}
                  </div>
                </div>

                {/* Verso */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#1D4ED8]/40 bg-white p-7 shadow-[0_5px_0_0_#CBD5E1] dark:border-[#1D4ED8]/50 dark:bg-[#151B23] dark:shadow-[0_5px_0_0_#090C11]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#1D4ED8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                      Conceito e Resposta
                    </span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      Cartão {index + 1} / {cards.length}
                    </span>
                  </div>

                  <div className="my-auto space-y-4 py-4">
                    <p className="max-w-[60ch] text-base leading-relaxed font-medium text-slate-800 dark:text-slate-100">
                      {current.back}
                    </p>
                    <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-200">
                      <strong className="inline-flex items-center gap-1 font-bold">
                        <Lightbulb className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                        Dica de Prova:
                      </strong>{' '}
                      {current.examTip}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-[#262E3A] dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] dark:text-blue-400">
                      <RotateCw className="h-3.5 w-3.5" />
                      Voltar à pergunta
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1E9E5A]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      +10 XP registrado
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleNavigate(-1)}
              className="tactile-btn tactile-neutral inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={handleFlip}
              className="tactile-btn tactile-cobalt inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
            >
              <RotateCw className="h-4 w-4" />
              <span>{flipped ? 'Ver Pergunta' : 'Revelar Resposta'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate(1)}
              className="tactile-btn tactile-neutral inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200"
            >
              <span>Próximo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
