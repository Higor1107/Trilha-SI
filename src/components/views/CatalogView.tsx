import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCapySkins } from '../../context/CapySkinContext';
import { PROJECT_META } from '../../data/projectMeta';
import { ALL_QUESTIONS, ANNULLED_QUESTIONS, BANK_STATS } from '../../data/questions';
import { TOPICS, TOPICS_BY_ID } from '../../data/topics';
import type { OptionLetter, QuestionOrigin, TopicId } from '../../types/domain';
import { TopicBadge } from '../common/TopicBadge';
import { CapyMascot } from '../mascots/CapyMascot';
import { QuestionVisual } from '../quiz/QuestionVisual';

const LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];
const STATIC_PDF_HREF = './Trilha_SI_Catalogo_Oficial_AEC.pdf';
const PDF_FILENAME = 'Trilha_SI_Catalogo_Oficial_AEC.pdf';

export function CatalogView() {
  const { getSlotSkin, rotateSlot } = useCapySkins();
  const catalogCostume = getSlotSkin('catalog');
  const [searchTerm, setSearchTerm] = useState('');
  const [topicFilter, setTopicFilter] = useState<TopicId | 'todos'>('todos');
  const [originFilter, setOriginFilter] = useState<QuestionOrigin | 'todas'>('todas');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [exportStatus, setExportStatus] = useState<
    'idle' | 'generating' | 'pdf-ok' | 'md-ok' | 'error'
  >('idle');
  const [lastPdfHref, setLastPdfHref] = useState<string>(STATIC_PDF_HREF);
  const [previewOpen, setPreviewOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (topicFilter !== 'todos' && item.topicId !== topicFilter) return false;
      if (originFilter !== 'todas' && item.source.origin !== originFilter) return false;
      if (!q) return true;
      return [
        item.subtopicLabel,
        item.source.examName,
        item.source.institution,
        String(item.source.year),
        item.source.questionNumber,
        item.command,
        item.explanation,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [searchTerm, topicFilter, originFilter]);

  const hasFilters = Boolean(
    topicFilter !== 'todos' || originFilter !== 'todas' || searchTerm.trim() !== '',
  );

  const allExpanded = filtered.length > 0 && filtered.every((q) => expandedIds[q.id]);

  const activeFilterSummary = useMemo(() => {
    const parts: string[] = [];
    if (topicFilter !== 'todos') parts.push(`Subtema: ${TOPICS_BY_ID[topicFilter].title}`);
    if (originFilter === 'caderno-disciplina') parts.push('Origem: Cadernos da Disciplina');
    if (originFilter === 'complementar-verificada') parts.push('Origem: Complementares Verificadas');
    if (searchTerm.trim()) parts.push(`Busca: "${searchTerm.trim()}"`);
    return parts.length > 0 ? parts.join(' | ') : undefined;
  }, [topicFilter, originFilter, searchTerm]);

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const q of filtered) next[q.id] = true;
      setExpandedIds(next);
    }
  };

  const handleDownloadFilteredPdf = async () => {
    try {
      setExportStatus('generating');
      const { downloadCatalogPdf } = await import('../../services/pdfExporter');
      const dataUri = downloadCatalogPdf({
        questions: filtered,
        filterLabel: activeFilterSummary,
      });
      setLastPdfHref(dataUri);
      setExportStatus('pdf-ok');
      window.setTimeout(() => setExportStatus('idle'), 6000);
    } catch {
      setExportStatus('error');
    }
  };

  const handleOpenPreview = async () => {
    try {
      if (!hasFilters) {
        setLastPdfHref(STATIC_PDF_HREF);
        setPreviewOpen(true);
        return;
      }
      setExportStatus('generating');
      const { exportCatalogPdfDataUri } = await import('../../services/pdfExporter');
      const uri = exportCatalogPdfDataUri({
        questions: filtered,
        filterLabel: activeFilterSummary,
      });
      setLastPdfHref(uri);
      setExportStatus('idle');
      setPreviewOpen(true);
    } catch {
      setExportStatus('error');
    }
  };

  const handleDownloadMarkdown = async () => {
    try {
      const { buildCatalogMarkdown } = await import('../../services/pdfExporter');
      const content = buildCatalogMarkdown(filtered);
      const dataUri = `data:text/markdown;charset=utf-8,${encodeURIComponent(content)}`;
      const link = document.createElement('a');
      link.href = dataUri;
      link.download = 'Trilha_SI_Catalogo_Oficial_AEC.md';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setExportStatus('md-ok');
      window.setTimeout(() => setExportStatus('idle'), 4000);
    } catch {
      setExportStatus('error');
    }
  };

  const fromCourseFiltered = filtered.filter(
    (q) => q.source.origin === 'caderno-disciplina',
  ).length;

  return (
    <div className="space-y-7">
      {/* Cabeçalho editorial com Capy Harry */}
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200/90 pb-7 lg:flex-row lg:items-end dark:border-[#262E3A]">
        <div className="flex items-start gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={() => rotateSlot('catalog')}
            title="Clique na Capy para revezar o cosplay"
            className="shrink-0 rounded-2xl transition-transform hover:scale-105 focus:outline-none"
          >
            <CapyMascot costume={catalogCostume} mood="idle" size={80} className="h-16 w-16 sm:h-20 sm:w-20" />
          </button>
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
              Referência e Conferência
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Catálogo Oficial de Questões e Fontes
            </h1>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Consulte enunciados, fontes oficiais, gabaritos e comentários de todo o acervo, ou baixe o caderno editorial completo em PDF.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!hasFilters ? (
            <a
              href={STATIC_PDF_HREF}
              download={PDF_FILENAME}
              onClick={() => {
                setLastPdfHref(STATIC_PDF_HREF);
                setExportStatus('pdf-ok');
                window.setTimeout(() => setExportStatus('idle'), 6000);
              }}
              className="tactile-btn tactile-trail inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Baixar PDF Oficial (.pdf)</span>
            </a>
          ) : (
            <button
              type="button"
              disabled={filtered.length === 0 || exportStatus === 'generating'}
              onClick={handleDownloadFilteredPdf}
              className="tactile-btn tactile-trail inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold disabled:opacity-40"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>
                {exportStatus === 'generating'
                  ? 'Gerando PDF...'
                  : `Baixar PDF Filtrado (${filtered.length})`}
              </span>
            </button>
          )}

          <button
            type="button"
            disabled={filtered.length === 0 || exportStatus === 'generating'}
            onClick={handleOpenPreview}
            className="tactile-btn tactile-neutral inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 disabled:opacity-40 dark:text-slate-200"
          >
            <Eye className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
            <span>Visualizar PDF</span>
          </button>

          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={handleDownloadMarkdown}
            className="tactile-btn tactile-neutral inline-flex items-center gap-2 rounded-2xl px-3.5 py-3 text-sm font-bold text-slate-700 disabled:opacity-40 dark:text-slate-200"
          >
            <FileText className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>.md</span>
          </button>
        </div>
      </div>

      {exportStatus === 'pdf-ok' && (
        <div
          role="status"
          className="animate-fade-in flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1E9E5A]/30 bg-[#1E9E5A]/10 px-4 py-3 text-sm font-semibold text-[#146C3C] dark:text-emerald-300"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              Download de {PDF_FILENAME} iniciado ({filtered.length} questões).
            </span>
          </span>
          <a
            href={lastPdfHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold underline"
          >
            <span>Abrir arquivo em nova aba</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {exportStatus === 'md-ok' && (
        <div
          role="status"
          className="animate-fade-in flex items-center gap-2 rounded-xl border border-[#1D4ED8]/30 bg-[#1D4ED8]/10 px-4 py-3 text-sm font-semibold text-[#1D4ED8] dark:text-blue-300"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Arquivo Markdown (.md) exportado com sucesso.</span>
        </div>
      )}

      {exportStatus === 'error' && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>Não foi possível gerar o PDF filtrado. Você pode abrir o documento completo:</span>
          </span>
          <a href={STATIC_PDF_HREF} target="_blank" rel="noreferrer" className="underline">
            Abrir PDF Completo
          </a>
        </div>
      )}

      {/* Modal de Prévia Editorial Minimalista A4 via Portal */}
      {previewOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Visualização do Catálogo em PDF"
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-xs sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-[#262E3A] dark:bg-[#151B23]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-[#262E3A]">
                <div>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Prévia Editorial ({filtered.length} questões)
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {PDF_FILENAME}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={lastPdfHref}
                    download={PDF_FILENAME}
                    className="tactile-btn tactile-trail inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Salvar .pdf</span>
                  </a>
                  <a
                    href={lastPdfHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-[#262E3A] dark:text-slate-200 dark:hover:bg-[#0D1117]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Abrir PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Fechar visualização do PDF"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-[#262E3A] dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Folha A4 minimalista (espelhando o PDF real sem blocos escuros ou caixas) */}
              <div className="flex-1 overflow-y-auto bg-slate-200/80 p-4 sm:p-8 dark:bg-[#090C11]">
                <div className="mx-auto max-w-[740px] rounded-md border border-slate-300 bg-white px-8 py-9 text-slate-900 shadow-lg sm:px-11 sm:py-11">
                  {/* Filete superior editorial */}
                  <div className="relative mb-6 h-[1px] w-full bg-slate-200">
                    <div className="absolute top-0 left-0 h-[3px] w-16 -translate-y-[1px] bg-[#1D4ED8]" />
                  </div>

                  <p className="font-mono text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                    Sistemas de Informação · Catálogo de Questões e Fontes
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950">
                    {PROJECT_META.appName}{' '}
                    <span className="font-normal text-slate-500">— {PROJECT_META.subtitle}</span>
                  </h2>

                  <div className="mt-4 grid gap-4 border-y border-slate-200 py-3.5 text-[11px] text-slate-600 sm:grid-cols-2">
                    <div>
                      <p>
                        {PROJECT_META.institution} — {PROJECT_META.campus}
                      </p>
                      <p>
                        {PROJECT_META.course} ({PROJECT_META.period}) · {PROJECT_META.discipline}
                      </p>
                      <p>Orientação: {PROJECT_META.professor}</p>
                    </div>
                    <div>
                      <p>
                        Acervo: {filtered.length} questões ({fromCourseFiltered} ENADE disciplina ·{' '}
                        {filtered.length - fromCourseFiltered} complementares)
                      </p>
                      <p>Autores: {PROJECT_META.team.map((m) => m.name).join(', ')}</p>
                    </div>
                  </div>

                  <div className="mt-7 space-y-7 text-xs leading-relaxed">
                    {/* Tabela minimalista sem grade vertical */}
                    <div>
                      <h3 className="mb-2.5 font-display text-sm font-bold text-slate-900">
                        1. Índice de Fontes e Gabaritos
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-[11px]">
                          <thead>
                            <tr className="border-b-2 border-slate-900 text-slate-900">
                              <th className="py-1.5 pr-2 font-mono">Nº</th>
                              <th className="py-1.5 pr-2">Prova / Seleção</th>
                              <th className="py-1.5 pr-2">Instituição</th>
                              <th className="py-1.5 pr-2 font-mono">Ano</th>
                              <th className="py-1.5 pr-2">Subtema</th>
                              <th className="py-1.5 text-center font-mono">Gab.</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/80">
                            {filtered.map((q, idx) => (
                              <tr key={q.id}>
                                <td className="py-1.5 pr-2 font-mono text-slate-400">
                                  {String(idx + 1).padStart(2, '0')}
                                </td>
                                <td className="py-1.5 pr-2 font-medium text-slate-800">
                                  {q.source.examName} ({q.source.questionNumber})
                                </td>
                                <td className="py-1.5 pr-2 text-slate-600">
                                  {q.source.institution}
                                </td>
                                <td className="py-1.5 pr-2 font-mono text-slate-600">
                                  {q.source.year}
                                </td>
                                <td className="py-1.5 pr-2 text-slate-600">
                                  {TOPICS_BY_ID[q.topicId].shortTitle}
                                </td>
                                <td className="py-1.5 text-center font-mono font-bold text-[#166534]">
                                  {q.correctOption}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Questões em estilo editorial limpo */}
                    <div className="space-y-6">
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        2. Questões, Gabaritos e Comentários
                      </h3>
                      {filtered.map((q, idx) => (
                        <div key={q.id} className="border-t border-slate-200 pt-4">
                          <p className="font-display text-sm font-bold text-slate-950">
                            <span className="mr-2 font-mono text-slate-400">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {q.subtopicLabel}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {TOPICS_BY_ID[q.topicId].title} · {q.source.examName} (
                            {q.source.institution}, {q.source.year}, {q.source.questionNumber})
                          </p>
                          {q.contextText && <p className="mt-2.5 text-slate-700">{q.contextText}</p>}
                          {q.statements && (
                            <ul className="mt-2 space-y-1 pl-3 text-slate-700">
                              {q.statements.map((s) => (
                                <li key={s}>{s}</li>
                              ))}
                            </ul>
                          )}
                          {q.assertionReason && (
                            <div className="mt-2 space-y-1 border-l-2 border-slate-300 pl-3 text-slate-700">
                              <p>
                                <strong>I.</strong> {q.assertionReason.first}
                              </p>
                              <p className="font-mono text-[10px] font-bold text-slate-500">
                                PORQUE
                              </p>
                              <p>
                                <strong>II.</strong> {q.assertionReason.second}
                              </p>
                            </div>
                          )}
                          <p className="mt-2.5 font-bold text-slate-900">{q.command}</p>
                          <ul className="mt-1.5 space-y-1 pl-2">
                            {LETTERS.map((letter) => (
                              <li
                                key={letter}
                                className={
                                  letter === q.correctOption
                                    ? 'font-bold text-[#166534]'
                                    : 'text-slate-600'
                                }
                              >
                                {letter}) {q.options[letter]}
                                {letter === q.correctOption ? ' (gabarito)' : ''}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-2.5 border-l-2 border-[#167944] pl-3 text-slate-700">
                            <strong className="text-slate-900">
                              Comentário ({q.correctOption}):
                            </strong>{' '}
                            {q.explanation.replace(/^Gabarito:\s*[A-E](\s*\([^)]+\))?\.\s*/i, '')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* Métricas de Auditoria */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Questões Ativas', value: BANK_STATS.totalActive },
          { label: 'Cadernos ENADE da Disciplina', value: BANK_STATS.fromCourseNotebooks },
          { label: 'Complementares Verificadas', value: BANK_STATS.fromVerifiedComplement },
          { label: 'Subtemas Cobertos', value: `${TOPICS.length}/${TOPICS.length}` },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#262E3A] dark:bg-[#151B23]"
          >
            <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
              {item.value}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
          </div>
        ))}
      </section>

      {/* Nota técnica da Questão 14/2017 Anulada */}
      {ANNULLED_QUESTIONS.map((item) => (
        <div
          key={`${item.year}-${item.questionNumber}`}
          className="flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50/70 p-4 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="font-display font-bold">
              Nota de Auditoria — {item.examName} ({item.year}, {item.questionNumber}): Excluída por Anulação Oficial
            </p>
            <p className="mt-0.5 text-xs leading-relaxed opacity-90">{item.reason}</p>
          </div>
        </div>
      ))}

      {/* Barra de filtros */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#262E3A] dark:bg-[#151B23]">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar fonte, ano ou tema..."
            aria-label="Filtrar catálogo de questões"
            className="w-full rounded-xl border border-slate-200 bg-[#F9F8F6] py-2 pr-3 pl-9 text-sm text-slate-800 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
          />
        </div>

        <select
          aria-label="Filtrar catálogo por subtema"
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value as TopicId | 'todos')}
          className="rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-800 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
        >
          <option value="todos">Todos os subtemas</option>
          {TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.shortTitle}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar catálogo por origem"
          value={originFilter}
          onChange={(e) => setOriginFilter(e.target.value as QuestionOrigin | 'todas')}
          className="rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-800 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
        >
          <option value="todas">Todas as origens</option>
          <option value="caderno-disciplina">Cadernos da Disciplina</option>
          <option value="complementar-verificada">Complementares Verificadas</option>
        </select>

        <button
          type="button"
          onClick={toggleExpandAll}
          className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-[#262E3A] dark:text-slate-200 dark:hover:bg-[#0D1117]"
        >
          {allExpanded ? 'Recolher todas' : 'Expandir todas'}
        </button>
      </div>

      {/* Lista de conferência */}
      <div className="space-y-3">
        {filtered.map((q, index) => {
          const isOpen = Boolean(expandedIds[q.id]);
          return (
            <article
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white dark:border-[#262E3A] dark:bg-[#151B23]"
            >
              <button
                type="button"
                onClick={() => setExpandedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
                      #{String(index + 1).padStart(2, '0')}
                    </span>
                    <TopicBadge topicId={q.topicId} compact />
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F9F8F6] px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-300">
                      <BookMarked className="h-3 w-3 text-[#1D4ED8] dark:text-blue-400" />
                      {q.source.category} · {q.source.year} · {q.source.questionNumber}
                    </span>
                    <span className="rounded-md bg-[#1E9E5A]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#146C3C] dark:text-emerald-300">
                      Gabarito: {q.correctOption}
                    </span>
                  </div>
                  <h2 className="font-display text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                    {q.subtopicLabel}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {q.source.examName} ({q.source.institution})
                    {q.source.courseNotebook ? ` — ${q.source.courseNotebook}` : ''}
                  </p>
                </div>

                <span className="mt-1 shrink-0 text-slate-400">
                  {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </span>
              </button>

              {isOpen && (
                <div className="space-y-4 border-t border-slate-100 px-5 py-4 text-sm dark:border-[#262E3A]">
                  {q.contextText && (
                    <p className="max-w-[68ch] leading-relaxed text-slate-700 dark:text-slate-300">
                      {q.contextText}
                    </p>
                  )}

                  {q.visualId && (
                    <QuestionVisual visualId={q.visualId} caption={q.visualCaption} />
                  )}

                  {q.statements && (
                    <ul className="max-w-[68ch] space-y-1.5 border-l-2 border-slate-200 pl-4 text-slate-700 dark:border-[#262E3A] dark:text-slate-300">
                      {q.statements.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  )}

                  {q.assertionReason && (
                    <div className="max-w-[68ch] space-y-2 rounded-xl border border-slate-200 bg-[#F9F8F6] p-3.5 text-slate-700 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-300">
                      <p>
                        <strong>I.</strong> {q.assertionReason.first}
                      </p>
                      <p className="font-mono text-xs font-bold tracking-widest text-slate-500">
                        PORQUE
                      </p>
                      <p>
                        <strong>II.</strong> {q.assertionReason.second}
                      </p>
                    </div>
                  )}

                  <p className="max-w-[68ch] font-semibold text-slate-900 dark:text-white">
                    {q.command}
                  </p>

                  <ul className="max-w-[68ch] space-y-1.5">
                    {LETTERS.map((letter) => {
                      const isCorrect = letter === q.correctOption;
                      return (
                        <li
                          key={letter}
                          className={`rounded-lg px-3 py-1.5 ${
                            isCorrect
                              ? 'bg-[#1E9E5A]/12 font-semibold text-[#146C3C] dark:text-emerald-200'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <span className="mr-2 font-mono font-bold">{letter})</span>
                          {q.options[letter]}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="max-w-[68ch] border-l-2 border-[#1E9E5A] pl-4 text-slate-800 dark:text-slate-200">
                    <p className="font-mono text-[11px] font-bold tracking-wider text-[#146C3C] uppercase dark:text-emerald-300">
                      Comentário
                    </p>
                    <p className="mt-1 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
