import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { NavigationShell } from './components/layout/NavigationShell';
import { CatalogView } from './components/views/CatalogView';
import { CommunityView } from './components/views/CommunityView';
import { FlashcardsView } from './components/views/FlashcardsView';
import { HomeView } from './components/views/HomeView';
import { SimulatorView } from './components/views/SimulatorView';
import { StudyView } from './components/views/StudyView';
import { ALL_QUESTIONS } from './data/questions';
import { CapySkinProvider, useCapySkins } from './context/CapySkinContext';
import { computeGamificationSnapshot } from './services/gamification';
import { DEFAULT_FILTERS, type QuestionFilterCriteria } from './services/quizEngine';
import {
  addFeedback,
  appendSimulatorResult,
  loadFeedbacks,
  loadProgress,
  loadTheme,
  markFlashcardReviewed,
  recordQuestionAnswer,
  resetProgress,
  saveTheme,
  toggleFavoriteQuestion,
  type ThemeMode,
} from './services/storage';
import type {
  AppView,
  CommunityFeedback,
  OptionLetter,
  Question,
  SimulatorResult,
  TopicId,
  UserProgress,
} from './types/domain';

const VALID_VIEWS: AppView[] = [
  'inicio',
  'estudo',
  'simulado',
  'flashcards',
  'catalogo',
  'extensao',
];

function parseHashToView(): AppView {
  const hash = window.location.hash.replace('#', '').trim() as AppView;
  return VALID_VIEWS.includes(hash) ? hash : 'inicio';
}

function AppContent() {
  const { rotateForView } = useCapySkins();
  const [currentView, setCurrentView] = useState<AppView>(() => parseHashToView());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [feedbacks, setFeedbacks] = useState<CommunityFeedback[]>(() => loadFeedbacks());
  const [studyFilters, setStudyFilters] = useState<QuestionFilterCriteria>(DEFAULT_FILTERS);
  const [targetQuestionId, setTargetQuestionId] = useState<string | null>(null);
  const [flashcardsTopic, setFlashcardsTopic] = useState<TopicId | 'todos'>('todos');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToView();
      setCurrentView(next);
      rotateForView(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [rotateForView]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentView, targetQuestionId]);

  const navigate = (view: AppView) => {
    if (view === 'flashcards' && currentView !== 'inicio') {
      setFlashcardsTopic('todos');
    }
    if (view === 'estudo') {
      setTargetQuestionId(null);
    }
    rotateForView(view);
    setCurrentView(view);
    window.location.hash = view;
    window.scrollTo(0, 0);
  };

  // Atalhos globais Alt+1 a Alt+6 para alternância rápida entre os 6 menus
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      const num = Number(event.key);
      if (num >= 1 && num <= VALID_VIEWS.length) {
        event.preventDefault();
        navigate(VALID_VIEWS[num - 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentView]);

  const handleOpenQuestionFromTrail = (question: Question) => {
    rotateForView('estudo');
    setStudyFilters({ ...DEFAULT_FILTERS, topicId: question.topicId });
    setTargetQuestionId(question.id);
    setCurrentView('estudo');
    window.location.hash = 'estudo';
    window.scrollTo(0, 0);
  };

  const handleStartTopicStudy = (topicId: TopicId) => {
    rotateForView('estudo');
    setStudyFilters({ ...DEFAULT_FILTERS, topicId });
    setTargetQuestionId(null);
    setCurrentView('estudo');
    window.location.hash = 'estudo';
    window.scrollTo(0, 0);
  };

  const handleOpenUnitFlashcards = (topicId: TopicId) => {
    rotateForView('flashcards');
    setFlashcardsTopic(topicId);
    setCurrentView('flashcards');
    window.location.hash = 'flashcards';
    window.scrollTo(0, 0);
  };

  const handleAnswerQuestion = (
    questionId: string,
    selected: OptionLetter,
    isCorrect: boolean,
    usedHint: boolean,
  ) => {
    setProgress((prev) =>
      recordQuestionAnswer(prev, questionId, selected, isCorrect, usedHint),
    );
  };

  const handleCompleteSimulator = (
    result: SimulatorResult,
    answers: Partial<Record<string, OptionLetter>>,
    questions: Question[],
  ) => {
    setProgress((prev) => {
      let updated = prev;
      for (const q of questions) {
        const chosen = answers[q.id];
        if (chosen) {
          updated = recordQuestionAnswer(
            updated,
            q.id,
            chosen,
            chosen === q.correctOption,
            false,
          );
        }
      }
      return appendSimulatorResult(updated, result);
    });
  };

  const gamification = useMemo(
    () => computeGamificationSnapshot(ALL_QUESTIONS, progress),
    [progress],
  );

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#111827] transition-colors dark:bg-[#0D1117] dark:text-[#F3F4F6]">
      <NavigationShell
        currentView={currentView}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        streak={progress.currentStreak}
        totalXp={gamification.totalXp}
        level={gamification.rank.level}
        rankTitle={gamification.rank.title}
      />

      <div className="flex min-h-screen flex-col pb-20 md:pb-0 md:pl-[76px] lg:pl-[248px]">
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-7 sm:px-6 sm:py-9">
          {currentView === 'inicio' && (
            <HomeView
              progress={progress}
              onNavigate={navigate}
              onOpenQuestion={handleOpenQuestionFromTrail}
              onOpenUnitFlashcards={handleOpenUnitFlashcards}
              onResetProgress={() => setProgress(resetProgress())}
            />
          )}

          {currentView === 'estudo' && (
            <StudyView
              progress={progress}
              filters={studyFilters}
              targetQuestionId={targetQuestionId}
              onFiltersChange={(next) => {
                setTargetQuestionId(null);
                setStudyFilters(next);
              }}
              onAnswerQuestion={handleAnswerQuestion}
              onToggleFavorite={(id) =>
                setProgress((prev) => toggleFavoriteQuestion(prev, id))
              }
              onBackToTrail={() => navigate('inicio')}
            />
          )}

          {currentView === 'simulado' && (
            <SimulatorView
              progress={progress}
              onCompleteSimulator={handleCompleteSimulator}
              onStudyTopic={handleStartTopicStudy}
            />
          )}

          {currentView === 'flashcards' && (
            <FlashcardsView
              progress={progress}
              initialTopic={flashcardsTopic}
              onMarkReviewed={(id) =>
                setProgress((prev) => markFlashcardReviewed(prev, id))
              }
            />
          )}

          {currentView === 'catalogo' && <CatalogView />}

          {currentView === 'extensao' && (
            <CommunityView
              feedbacks={feedbacks}
              onSubmitFeedback={(input) =>
                setFeedbacks((prev) => addFeedback(prev, input))
              }
            />
          )}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
}

export function App() {
  return (
    <CapySkinProvider>
      <AppContent />
    </CapySkinProvider>
  );
}

export default App;
