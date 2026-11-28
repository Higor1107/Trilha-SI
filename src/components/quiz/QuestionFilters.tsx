import { Bookmark, Filter, RotateCcw, Search } from 'lucide-react';
import { TOPICS } from '../../data/topics';
import { DEFAULT_FILTERS, type QuestionFilterCriteria } from '../../services/quizEngine';
import type { Difficulty, QuestionOrigin, TopicId } from '../../types/domain';

interface QuestionFiltersProps {
  filters: QuestionFilterCriteria;
  onChange: (next: QuestionFilterCriteria) => void;
  resultCount: number;
  totalCount: number;
}

export function QuestionFilters({
  filters,
  onChange,
  resultCount,
  totalCount,
}: QuestionFiltersProps) {
  const hasActiveFilter =
    filters.topicId !== 'todos' ||
    filters.origin !== 'todas' ||
    filters.difficulty !== 'todas' ||
    filters.onlyFavorites ||
    filters.onlyUnanswered ||
    filters.searchTerm.trim() !== '';

  return (
    <section
      aria-label="Filtros de questões"
      className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#262E3A] dark:bg-[#151B23]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          <Filter className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
          <span>Filtrar Questões</span>
          <span className="rounded-md bg-[#F9F8F6] px-2 py-0.5 font-mono text-xs font-semibold text-slate-600 tabular-nums dark:bg-[#0D1117] dark:text-slate-300">
            {resultCount} de {totalCount}
          </span>
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_FILTERS)}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] transition hover:bg-[#1D4ED8]/10 dark:text-blue-400"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpar filtros</span>
          </button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filters.searchTerm}
            onChange={(e) => onChange({ ...filters, searchTerm: e.target.value })}
            placeholder="Buscar tema, lei, ano..."
            aria-label="Buscar questões"
            className="w-full rounded-xl border border-slate-200 bg-[#F9F8F6] py-2 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
          />
        </div>

        <select
          aria-label="Filtrar por subtema"
          value={filters.topicId}
          onChange={(e) => onChange({ ...filters, topicId: e.target.value as TopicId | 'todos' })}
          className="rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-800 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
        >
          <option value="todos">Todos os 7 subtemas</option>
          {TOPICS.map((topic) => (
            <option key={topic.id} value={topic.id}>
              Unidade {topic.unitNumber} · {topic.shortTitle}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar por origem"
          value={filters.origin}
          onChange={(e) =>
            onChange({ ...filters, origin: e.target.value as QuestionOrigin | 'todas' })
          }
          className="rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-800 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
        >
          <option value="todas">Todas as origens</option>
          <option value="caderno-disciplina">Cadernos da Disciplina (ENADE)</option>
          <option value="complementar-verificada">Complementares Verificadas</option>
        </select>

        <select
          aria-label="Filtrar por dificuldade"
          value={filters.difficulty}
          onChange={(e) =>
            onChange({ ...filters, difficulty: e.target.value as Difficulty | 'todas' })
          }
          className="rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-800 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
        >
          <option value="todas">Todas as dificuldades</option>
          <option value="facil">Fácil</option>
          <option value="medio">Médio</option>
          <option value="dificil">Difícil</option>
        </select>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...filters, onlyFavorites: !filters.onlyFavorites })}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
            filters.onlyFavorites
              ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-300'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-300'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Apenas favoritadas</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...filters, onlyUnanswered: !filters.onlyUnanswered })}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
            filters.onlyUnanswered
              ? 'border-[#1D4ED8]/40 bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-300'
          }`}
        >
          <span>Somente não respondidas</span>
        </button>
      </div>
    </section>
  );
}
