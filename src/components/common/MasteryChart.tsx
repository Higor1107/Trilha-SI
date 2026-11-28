import type { TopicMasteryMetric } from '../../services/quizEngine';
import type { TopicId } from '../../types/domain';

interface MasteryChartProps {
  metrics: TopicMasteryMetric[];
  onSelectTopic?: (topicId: TopicId) => void;
}

export function MasteryChart({ metrics, onSelectTopic }: MasteryChartProps) {
  return (
    <div className="space-y-3.5" role="list" aria-label="Desempenho por subtema">
      {metrics.map((item) => {
        const completionPct =
          item.totalQuestions > 0
            ? Math.round((item.answeredCount / item.totalQuestions) * 100)
            : 0;

        return (
          <div
            key={item.topicId}
            role="listitem"
            className="group rounded-xl border border-slate-200/80 bg-white/80 p-3 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-700"
          >
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-sm">
              {onSelectTopic ? (
                <button
                  type="button"
                  onClick={() => onSelectTopic(item.topicId)}
                  className="font-semibold text-slate-800 transition hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-400"
                >
                  {item.shortTitle}
                </button>
              ) : (
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {item.shortTitle}
                </span>
              )}

              <div className="flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {item.answeredCount}/{item.totalQuestions} respondidas
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 font-semibold ${
                    item.answeredCount === 0
                      ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      : item.accuracyPercent >= 70
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : item.accuracyPercent >= 45
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  }`}
                >
                  {item.answeredCount === 0 ? '—' : `${item.accuracyPercent}% acerto`}
                </span>
              </div>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${item.answeredCount > 0 ? Math.max(item.accuracyPercent, 6) : Math.max(completionPct, 0)}%`,
                  backgroundColor: item.accentColor,
                  opacity: item.answeredCount > 0 ? 1 : 0.25,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
