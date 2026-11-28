import { PROJECT_META } from '../../data/projectMeta';
import type { AppView } from '../../types/domain';

export function Footer({ onNavigate }: { onNavigate: (view: AppView) => void }) {
  return (
    <footer className="no-print mt-20 border-t border-slate-200 bg-white py-11 dark:border-[#262E3A] dark:bg-[#0D1117]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_0.8fr]">
          <div>
            <p className="font-display text-base font-extrabold tracking-tight text-slate-950 dark:text-white">
              {PROJECT_META.appName}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
              {PROJECT_META.subtitle}
            </p>
            <p className="mt-3 max-w-[46ch] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {PROJECT_META.extensionNote} Disciplina de {PROJECT_META.discipline}, sob orientação da{' '}
              {PROJECT_META.professor}.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Autores
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {PROJECT_META.team.map((member) => (
                <li key={member.name}>{member.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10.5px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
              Seções
            </p>
            <ul className="mt-3 space-y-1.5 text-xs">
              {(
                [
                  ['inicio', 'Trilha'],
                  ['estudo', 'Estudo Guiado'],
                  ['simulado', 'Simulado'],
                  ['flashcards', 'Flashcards'],
                  ['catalogo', 'Catálogo e PDF'],
                  ['extensao', 'Sobre o projeto'],
                ] as [AppView, string][]
              ).map(([view, label]) => (
                <li key={view}>
                  <button
                    type="button"
                    onClick={() => onNavigate(view)}
                    className="font-medium text-slate-600 transition hover:text-[#1D4ED8] dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
