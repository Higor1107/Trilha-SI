import {
  BookOpen,
  FileSpreadsheet,
  Flame,
  Layers,
  Map,
  Moon,
  MoreHorizontal,
  Sun,
  Timer,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useCapySkins } from '../../context/CapySkinContext';
import { PROJECT_META } from '../../data/projectMeta';
import type { ThemeMode } from '../../services/storage';
import type { AppView } from '../../types/domain';
import { CapyMascot } from '../mascots/CapyMascot';

interface NavigationShellProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  streak: number;
  totalXp: number;
  level: number;
  rankTitle: string;
}

interface NavItem {
  id: AppView;
  label: string;
  shortLabel: string;
  description: string;
  shortcut: string;
  icon: typeof Map;
}

const LEARNING_ITEMS: NavItem[] = [
  {
    id: 'inicio',
    label: 'Trilha',
    shortLabel: 'Trilha',
    description: 'Jornada por unidades',
    shortcut: 'Alt+1',
    icon: Map,
  },
  {
    id: 'estudo',
    label: 'Estudo Guiado',
    shortLabel: 'Estudar',
    description: 'Prática com filtros e dicas',
    shortcut: 'Alt+2',
    icon: BookOpen,
  },
  {
    id: 'simulado',
    label: 'Simulado',
    shortLabel: 'Simulado',
    description: 'Prova balanceada ENADE',
    shortcut: 'Alt+3',
    icon: Timer,
  },
  {
    id: 'flashcards',
    label: 'Flashcards',
    shortLabel: 'Cartões',
    description: 'Revisão conceitual 3D',
    shortcut: 'Alt+4',
    icon: Layers,
  },
];

const REFERENCE_ITEMS: NavItem[] = [
  {
    id: 'catalogo',
    label: 'Catálogo',
    shortLabel: 'Catálogo',
    description: 'Fontes, gabaritos e PDF',
    shortcut: 'Alt+5',
    icon: FileSpreadsheet,
  },
  {
    id: 'extensao',
    label: 'Sobre',
    shortLabel: 'Sobre',
    description: 'Projeto, equipe e avaliação',
    shortcut: 'Alt+6',
    icon: Users,
  },
];

/**
 * Arquitetura de navegação adaptativa baseada em melhores práticas de UX/UI:
 * - Desktop (>= 1024px): Sidebar vertical fixa à esquerda (Duolingo / Linear) com agrupamento semântico (Lei de Hick).
 * - Tablet (768px–1023px): Navigation Rail compacto à esquerda com todos os 6 destinos visíveis.
 * - Mobile (< 768px): Top bar limpa + Bottom Tab Bar fixa na zona natural do polegar (Thumb Zone).
 */
export function NavigationShell({
  currentView,
  onNavigate,
  theme,
  onToggleTheme,
  streak,
  totalXp,
  level,
  rankTitle,
}: NavigationShellProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const { getSlotSkin } = useCapySkins();
  const brandCostume = getSlotSkin('brand');

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMoreOpen(false);
  };

  const isReferenceActive = currentView === 'catalogo' || currentView === 'extensao';

  const renderDesktopItem = (item: NavItem) => {
    const Icon = item.icon;
    const active = currentView === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelect(item.id)}
        aria-current={active ? 'page' : undefined}
        title={`${item.label} (${item.shortcut})`}
        className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition md:justify-center lg:justify-start ${
          active
            ? 'border border-[#1D4ED8]/25 bg-[#1D4ED8]/10 text-[#1D4ED8] dark:border-blue-500/30 dark:bg-[#1D4ED8]/20 dark:text-blue-300'
            : 'border border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-[#151B23] dark:hover:text-slate-100'
        }`}
      >
        {active && (
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-[#1D4ED8] dark:bg-blue-400"
          />
        )}
        <Icon
          className={`h-[18px] w-[18px] shrink-0 ${
            active ? 'text-[#1D4ED8] dark:text-blue-300' : 'text-slate-500 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200'
          }`}
          strokeWidth={active ? 2.1 : 1.75}
          aria-hidden="true"
        />
        <span className="hidden flex-1 truncate lg:inline">{item.label}</span>
        <span className="hidden font-mono text-[10px] font-medium text-slate-400 opacity-0 transition group-hover:opacity-100 xl:inline dark:text-slate-500">
          {item.shortcut.replace('Alt+', '⌥')}
        </span>
      </button>
    );
  };

  return (
    <>
      {/* DESKTOP (Sidebar 248px) + TABLET (Navigation Rail 76px) */}
      <aside
        aria-label="Navegação principal"
        className="no-print fixed inset-y-0 left-0 z-40 hidden flex-col justify-between border-r border-slate-200/90 bg-white md:flex md:w-[76px] lg:w-[248px] dark:border-[#262E3A] dark:bg-[#0D1117]"
      >
        <div className="flex flex-col overflow-y-auto px-3 py-5 lg:px-4">
          {/* Marca limpa com Mini-Bit */}
          <button
            type="button"
            onClick={() => handleSelect('inicio')}
            className="group mb-7 flex items-center gap-3 rounded-xl px-1 text-left focus:outline-none md:justify-center lg:justify-start"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F9F8F6] transition group-hover:border-slate-300 dark:border-[#262E3A] dark:bg-[#151B23]">
              <CapyMascot costume={brandCostume} mood="idle" size={34} animate={false} />
            </span>
            <div className="hidden min-w-0 lg:block">
              <span className="block truncate font-display text-base font-extrabold tracking-tight text-slate-950 dark:text-white">
                {PROJECT_META.appName}
              </span>
              <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                {PROJECT_META.subtitle}
              </span>
            </div>
          </button>

          {/* Grupo 1: Aprender */}
          <nav aria-label="Menus de aprendizagem" className="space-y-1">
            <p className="mb-1.5 hidden px-3 font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase lg:block dark:text-slate-500">
              Aprender
            </p>
            {LEARNING_ITEMS.map(renderDesktopItem)}
          </nav>

          {/* Divisória semântica */}
          <div className="my-5 border-t border-slate-100 dark:border-[#1E2633]" />

          {/* Grupo 2: Consulta e Projeto */}
          <nav aria-label="Menus de consulta" className="space-y-1">
            <p className="mb-1.5 hidden px-3 font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase lg:block dark:text-slate-500">
              Consulta
            </p>
            {REFERENCE_ITEMS.map(renderDesktopItem)}
          </nav>
        </div>

        {/* Rodapé da Sidebar: Status de progresso + Alternador de tema */}
        <div className="border-t border-slate-100 p-3 lg:p-4 dark:border-[#1E2633]">
          <div className="mb-3 hidden rounded-xl border border-slate-200/90 bg-[#F9F8F6] p-3 lg:block dark:border-[#262E3A] dark:bg-[#151B23]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Nível {level}
              </span>
              <span className="truncate font-display text-xs font-bold text-slate-800 dark:text-slate-100">
                {rankTitle}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/70 pt-2 font-mono text-xs font-semibold tabular-nums dark:border-[#262E3A]">
              <span
                className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400"
                title="Sequência de acertos"
              >
                <Flame className="h-3.5 w-3.5" strokeWidth={2} />
                {streak}
              </span>
              <span
                className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200"
                title="Experiência acumulada"
              >
                <Zap className="h-3.5 w-3.5 text-[#1E9E5A]" strokeWidth={2} />
                {totalXp} XP
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 lg:justify-between dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span className="hidden lg:inline">
              {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            </span>
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </aside>

      {/* MOBILE (< 768px): Top Header enxuto */}
      <header className="no-print sticky top-0 z-40 flex h-14 items-center justify-between border-b border-slate-200/90 bg-white/95 px-4 backdrop-blur-sm md:hidden dark:border-[#262E3A] dark:bg-[#0D1117]/95">
        <button
          type="button"
          onClick={() => handleSelect('inicio')}
          className="flex items-center gap-2 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-[#262E3A] dark:bg-[#151B23]">
            <CapyMascot costume={brandCostume} mood="idle" size={28} animate={false} />
          </span>
          <span className="font-display text-sm font-extrabold tracking-tight text-slate-950 dark:text-white">
            {PROJECT_META.appName}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F9F8F6] px-2.5 py-1 font-mono text-xs font-semibold tabular-nums dark:border-[#262E3A] dark:bg-[#151B23]">
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <Flame className="h-3.5 w-3.5" strokeWidth={2} />
              {streak}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200">
              <Zap className="h-3.5 w-3.5 text-[#1E9E5A]" strokeWidth={2} />
              {totalXp}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-[#262E3A] dark:bg-[#151B23] dark:text-slate-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* MOBILE (< 768px): Popover limpo do botão "Mais" (Catálogo e Sobre) */}
      {moreOpen && (
        <div
          className="no-print fixed inset-0 z-40 bg-slate-950/35 md:hidden"
          onClick={() => setMoreOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-in fixed right-3 bottom-20 left-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-[#262E3A] dark:bg-[#151B23]"
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                Consulta e Projeto
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Fechar opções"
                className="rounded-lg p-1 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1.5">
              {REFERENCE_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                      active
                        ? 'border-[#1D4ED8]/30 bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-blue-300'
                        : 'border-slate-200/80 bg-[#F9F8F6] text-slate-800 dark:border-[#262E3A] dark:bg-[#0D1117] dark:text-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <div>
                      <p className="font-display text-sm font-bold">{item.label}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE (< 768px): Bottom Tab Bar na zona natural do polegar (5 ações) */}
      <nav
        aria-label="Navegação inferior móvel"
        className="no-print fixed right-0 bottom-0 left-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 px-1 py-1.5 backdrop-blur-sm md:hidden dark:border-[#262E3A] dark:bg-[#0D1117]/95"
      >
        {LEARNING_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10.5px] font-semibold transition ${
                active
                  ? 'text-[#1D4ED8] dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.75} aria-hidden="true" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10.5px] font-semibold transition ${
            isReferenceActive || moreOpen
              ? 'text-[#1D4ED8] dark:text-blue-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <MoreHorizontal className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          <span>Mais</span>
        </button>
      </nav>
    </>
  );
}
