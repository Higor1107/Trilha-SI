import {
  CheckCircle2,
  Download,
  ExternalLink,
  MessageSquarePlus,
  Star,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useCapySkins } from '../../context/CapySkinContext';
import { PROJECT_META } from '../../data/projectMeta';
import { BANK_STATS } from '../../data/questions';
import type { CommunityFeedback } from '../../types/domain';
import { CapyMascot } from '../mascots/CapyMascot';

interface CommunityViewProps {
  feedbacks: CommunityFeedback[];
  onSubmitFeedback: (input: Omit<CommunityFeedback, 'id' | 'createdAt'>) => void;
}

function downloadFile(filename: string, content: string, mimeType: string) {
  const dataUri = `data:${mimeType},${encodeURIComponent(content)}`;
  const link = document.createElement('a');
  link.href = dataUri;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function CommunityView({ feedbacks, onSubmitFeedback }: CommunityViewProps) {
  const { getSlotSkin, rotateSlot } = useCapySkins();
  const aboutCostume = getSlotSkin('about');
  const [authorName, setAuthorName] = useState('');
  const [profile, setProfile] = useState<CommunityFeedback['profile']>('Estudante de SI');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [clarityRating, setClarityRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [comment, setComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!comment.trim()) return;

    onSubmitFeedback({
      authorName: authorName.trim() || 'Visitante',
      profile,
      rating,
      clarityRating,
      comment: comment.trim(),
    });

    setAuthorName('');
    setComment('');
    setRating(5);
    setClarityRating(5);
    setSubmittedNotice(true);
    rotateSlot('about');
    window.setTimeout(() => setSubmittedNotice(false), 4500);
  };

  const handleExportCsv = () => {
    const header = ['Data', 'Participante', 'Perfil', 'Avaliacao_Geral', 'Clareza', 'Comentario'];
    const rows = feedbacks.map((fb) => [
      new Date(fb.createdAt).toLocaleString('pt-BR'),
      fb.authorName,
      fb.profile,
      String(fb.rating),
      String(fb.clarityRating),
      `"${fb.comment.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    downloadFile('trilha-si-feedbacks.csv', `\uFEFF${csv}`, 'text/csv;charset=utf-8');
  };

  const handleExportJson = () => {
    downloadFile(
      'trilha-si-feedbacks.json',
      JSON.stringify(feedbacks, null, 2),
      'application/json;charset=utf-8',
    );
  };

  const avgRating =
    feedbacks.length > 0
      ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
      : null;

  return (
    <div className="animate-fade-in space-y-12">
      {/* Apresentação editorial sóbria com Capy Jedi */}
      <section className="border-b border-slate-200/90 pb-9 dark:border-[#262E3A]">
        <div className="flex flex-wrap items-start gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => rotateSlot('about')}
            title="Clique na Capy para revezar o cosplay"
            className="shrink-0 rounded-2xl transition-transform hover:scale-105 focus:outline-none"
          >
            <CapyMascot costume={aboutCostume} mood="idle" size={84} className="h-16 w-16 sm:h-[84px] sm:w-[84px]" />
          </button>
          <div className="flex-1">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-blue-400">
              {PROJECT_META.activityType}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Sobre o projeto
            </h1>
            <p className="mt-3 max-w-[66ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROJECT_META.purposeSummary}
            </p>
            <p className="mt-2.5 max-w-[66ch] text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {PROJECT_META.extensionNote}
            </p>
          </div>
        </div>

        {/* Ficha técnica estruturada (estilo especificação limpa, sem caixas redundantes) */}
        <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-slate-200/70 pt-7 sm:grid-cols-2 lg:grid-cols-3 dark:border-[#262E3A]">
          <div>
            <dt className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Instituição
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              {PROJECT_META.institution}
            </dd>
            <dd className="text-xs text-slate-500 dark:text-slate-400">{PROJECT_META.campus}</dd>
          </div>

          <div>
            <dt className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Curso e Disciplina
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              {PROJECT_META.course} ({PROJECT_META.period})
            </dd>
            <dd className="text-xs text-slate-500 dark:text-slate-400">
              {PROJECT_META.discipline}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Orientação
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              {PROJECT_META.professor}
            </dd>
            <dd className="text-xs text-slate-500 dark:text-slate-400">
              Área temática: {PROJECT_META.subtitle}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Acervo
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              {BANK_STATS.totalActive} questões comentadas e 14 flashcards
            </dd>
            <dd className="text-xs text-slate-500 dark:text-slate-400">
              {BANK_STATS.fromCourseNotebooks} do ENADE (2017/2021) e{' '}
              {BANK_STATS.fromVerifiedComplement} complementares verificadas
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Público
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              Comunidade acadêmica e externa
            </dd>
            <dd className="text-xs text-slate-500 dark:text-slate-400">
              Acesso livre via web, sem cadastro obrigatório
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Arquitetura
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              React 19, TypeScript e Vite
            </dd>
            <dd className="text-xs text-slate-500 dark:text-slate-400">
              Tailwind CSS, SVG vetorial, jsPDF e Vitest
            </dd>
          </div>
        </dl>
      </section>

      {/* Equipe do projeto */}
      <section>
        <p className="font-mono text-[11px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
          Autores
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
          Equipe responsável
        </h2>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECT_META.team.map((member) => (
            <div
              key={member.name}
              className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#262E3A] dark:bg-[#151B23]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F9F8F6] font-mono text-xs font-bold text-slate-700 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-200">
                {member.initials}
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {member.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {member.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Retorno da comunidade (extensão) */}
      <section className="grid gap-6 lg:grid-cols-5">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-3 dark:border-[#262E3A] dark:bg-[#151B23]"
        >
          <div>
            <p className="font-mono text-[11px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Participação da comunidade
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
              Enviar feedback
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Registre impressões, dificuldades ou sugestões de melhoria para a evolução contínua da plataforma.
            </p>
          </div>

          {PROJECT_META.externalFeedbackFormUrl && (
            <a
              href={PROJECT_META.externalFeedbackFormUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-blue-400"
            >
              <span>Acessar formulário externo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fb-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Nome (opcional)
              </label>
              <input
                id="fb-name"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ex.: Maria Clara"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="fb-profile"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Perfil
              </label>
              <select
                id="fb-profile"
                value={profile}
                onChange={(e) => setProfile(e.target.value as CommunityFeedback['profile'])}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
              >
                <option value="Estudante de SI">Estudante de Sistemas de Informação</option>
                <option value="Estudante de outro curso">Estudante de outro curso</option>
                <option value="Docente">Docente</option>
                <option value="Comunidade / Concurseiro">Comunidade externa</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Avaliação geral ({rating}/5)
              </span>
              <div className="mt-1.5 flex gap-1">
                {([1, 2, 3, 4, 5] as const).map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Nota geral ${star} de 5`}
                    className="rounded-lg p-1 transition hover:scale-110"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= rating
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Clareza dos comentários ({clarityRating}/5)
              </span>
              <div className="mt-1.5 flex gap-1">
                {([1, 2, 3, 4, 5] as const).map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setClarityRating(star)}
                    aria-label={`Clareza ${star} de 5`}
                    className="rounded-lg p-1 transition hover:scale-110"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= clarityRating
                          ? 'fill-[#1D4ED8] text-[#1D4ED8]'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="fb-comment"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Comentário ou sugestão *
            </label>
            <textarea
              id="fb-comment"
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Escreva sua avaliação sobre a navegação, as questões ou os comentários..."
              className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="tactile-btn tactile-trail inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>Registrar avaliação</span>
            </button>

            {submittedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E9E5A]">
                <CheckCircle2 className="h-4 w-4" />
                Avaliação registrada com sucesso.
              </span>
            )}
          </div>
        </form>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-[#262E3A] dark:bg-[#151B23]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Registros recebidos ({feedbacks.length})
              </h3>
              {avgRating && (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  <Star className="h-3 w-3 fill-current" />
                  {avgRating}/5
                </span>
              )}
            </div>

            {feedbacks.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-slate-200 p-4 text-xs leading-relaxed text-slate-500 dark:border-[#262E3A] dark:text-slate-400">
                Nenhuma avaliação registrada neste navegador até o momento. Os envios podem ser exportados abaixo para consolidação dos resultados.
              </p>
            ) : (
              <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                {feedbacks.map((fb) => (
                  <li
                    key={fb.id}
                    className="rounded-xl border border-slate-200 bg-[#F9F8F6] p-3 text-xs dark:border-[#262E3A] dark:bg-[#0D1117]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {fb.authorName}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-mono text-amber-600 dark:text-amber-400">
                        <Star className="h-3 w-3 fill-current" />
                        {fb.rating}/5
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{fb.profile}</p>
                    <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                      {fb.comment}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-[#262E3A]">
            <p className="mb-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Exportar registros coletados:
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={feedbacks.length === 0}
                onClick={handleExportCsv}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-[#262E3A] dark:text-slate-200 dark:hover:bg-[#0D1117]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CSV</span>
              </button>
              <button
                type="button"
                disabled={feedbacks.length === 0}
                onClick={handleExportJson}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-[#262E3A] dark:text-slate-200 dark:hover:bg-[#0D1117]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>JSON</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
