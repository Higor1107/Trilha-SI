import type {
  AnswerRecord,
  CommunityFeedback,
  OptionLetter,
  SimulatorResult,
  UserProgress,
} from '../types/domain';

const PROGRESS_KEY = 'trilha-si:progress:v1';
const FEEDBACK_KEY = 'trilha-si:feedbacks:v1';
const THEME_KEY = 'trilha-si:theme:v1';

export type ThemeMode = 'light' | 'dark';

export function createEmptyProgress(): UserProgress {
  return {
    version: 1,
    answers: {},
    favorites: [],
    reviewedFlashcards: [],
    simulatorHistory: [],
    currentStreak: 0,
    bestStreak: 0,
  };
}

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Fallback silencioso caso o navegador bloqueie armazenamento local (ex.: aba anônima restrita)
  }
}

export function loadProgress(): UserProgress {
  const raw = safeGetItem(PROGRESS_KEY);
  if (!raw) return createEmptyProgress();

  try {
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (parsed.version !== 1 || typeof parsed.answers !== 'object' || parsed.answers === null) {
      return createEmptyProgress();
    }

    return {
      version: 1,
      answers: parsed.answers,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      reviewedFlashcards: Array.isArray(parsed.reviewedFlashcards) ? parsed.reviewedFlashcards : [],
      simulatorHistory: Array.isArray(parsed.simulatorHistory) ? parsed.simulatorHistory : [],
      currentStreak: typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  safeSetItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function recordQuestionAnswer(
  progress: UserProgress,
  questionId: string,
  selectedOption: OptionLetter,
  isCorrect: boolean,
  usedHint: boolean,
): UserProgress {
  const nextStreak = isCorrect ? progress.currentStreak + 1 : 0;
  const nextBest = Math.max(progress.bestStreak, nextStreak);

  const record: AnswerRecord = {
    questionId,
    selectedOption,
    isCorrect,
    usedHint,
    answeredAt: new Date().toISOString(),
  };

  const next: UserProgress = {
    ...progress,
    answers: {
      ...progress.answers,
      [questionId]: record,
    },
    currentStreak: nextStreak,
    bestStreak: nextBest,
  };

  saveProgress(next);
  return next;
}

export function toggleFavoriteQuestion(progress: UserProgress, questionId: string): UserProgress {
  const exists = progress.favorites.includes(questionId);
  const favorites = exists
    ? progress.favorites.filter((id) => id !== questionId)
    : [...progress.favorites, questionId];

  const next: UserProgress = { ...progress, favorites };
  saveProgress(next);
  return next;
}

export function markFlashcardReviewed(progress: UserProgress, flashcardId: string): UserProgress {
  if (progress.reviewedFlashcards.includes(flashcardId)) {
    return progress;
  }
  const next: UserProgress = {
    ...progress,
    reviewedFlashcards: [...progress.reviewedFlashcards, flashcardId],
  };
  saveProgress(next);
  return next;
}

export function appendSimulatorResult(
  progress: UserProgress,
  result: SimulatorResult,
): UserProgress {
  const next: UserProgress = {
    ...progress,
    simulatorHistory: [result, ...progress.simulatorHistory].slice(0, 15),
  };
  saveProgress(next);
  return next;
}

export function resetProgress(): UserProgress {
  const fresh = createEmptyProgress();
  saveProgress(fresh);
  return fresh;
}

export function loadFeedbacks(): CommunityFeedback[] {
  const raw = safeGetItem(FEEDBACK_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CommunityFeedback[]) : [];
  } catch {
    return [];
  }
}

export function addFeedback(
  current: CommunityFeedback[],
  input: Omit<CommunityFeedback, 'id' | 'createdAt'>,
): CommunityFeedback[] {
  const entry: CommunityFeedback = {
    ...input,
    id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  const next = [entry, ...current];
  safeSetItem(FEEDBACK_KEY, JSON.stringify(next));
  return next;
}

export function loadTheme(): ThemeMode {
  const stored = safeGetItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  safeSetItem(THEME_KEY, theme);
}
