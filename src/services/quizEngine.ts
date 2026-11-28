import { TOPICS } from '../data/topics';
import type {
  Difficulty,
  OptionLetter,
  Question,
  QuestionOrigin,
  SimulatorResult,
  TopicId,
  UserProgress,
} from '../types/domain';

export interface QuestionFilterCriteria {
  topicId: TopicId | 'todos';
  origin: QuestionOrigin | 'todas';
  difficulty: Difficulty | 'todas';
  onlyFavorites: boolean;
  onlyUnanswered: boolean;
  searchTerm: string;
}

export const DEFAULT_FILTERS: QuestionFilterCriteria = {
  topicId: 'todos',
  origin: 'todas',
  difficulty: 'todas',
  onlyFavorites: false,
  onlyUnanswered: false,
  searchTerm: '',
};

export function filterQuestions(
  questions: Question[],
  filters: QuestionFilterCriteria,
  progress: UserProgress,
): Question[] {
  const query = filters.searchTerm.trim().toLowerCase();

  return questions.filter((q) => {
    if (filters.topicId !== 'todos' && q.topicId !== filters.topicId) {
      return false;
    }
    if (filters.origin !== 'todas' && q.source.origin !== filters.origin) {
      return false;
    }
    if (filters.difficulty !== 'todas' && q.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.onlyFavorites && !progress.favorites.includes(q.id)) {
      return false;
    }
    if (filters.onlyUnanswered && Boolean(progress.answers[q.id])) {
      return false;
    }
    if (query) {
      const searchable = [
        q.subtopicLabel,
        q.contextText ?? '',
        q.command,
        q.source.examName,
        q.source.institution,
        String(q.source.year),
        q.source.questionNumber,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export interface TopicMasteryMetric {
  topicId: TopicId;
  shortTitle: string;
  accentColor: string;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  accuracyPercent: number;
}

export function computeTopicMastery(
  questions: Question[],
  progress: UserProgress,
): TopicMasteryMetric[] {
  return TOPICS.map((topic) => {
    const topicQuestions = questions.filter((q) => q.topicId === topic.id);
    const answered = topicQuestions.filter((q) => Boolean(progress.answers[q.id]));
    const correct = answered.filter((q) => progress.answers[q.id]?.isCorrect);

    return {
      topicId: topic.id,
      shortTitle: topic.shortTitle,
      accentColor: topic.accentColor,
      totalQuestions: topicQuestions.length,
      answeredCount: answered.length,
      correctCount: correct.length,
      accuracyPercent: answered.length > 0 ? Math.round((correct.length / answered.length) * 100) : 0,
    };
  });
}

export function computeOverallSummary(questions: Question[], progress: UserProgress) {
  const totalQuestions = questions.length;
  const answeredIds = questions.filter((q) => Boolean(progress.answers[q.id]));
  const correctCount = answeredIds.filter((q) => progress.answers[q.id]?.isCorrect).length;
  const accuracyPercent =
    answeredIds.length > 0 ? Math.round((correctCount / answeredIds.length) * 100) : 0;
  const completionPercent =
    totalQuestions > 0 ? Math.round((answeredIds.length / totalQuestions) * 100) : 0;

  return {
    totalQuestions,
    answeredCount: answeredIds.length,
    correctCount,
    accuracyPercent,
    completionPercent,
    favoritesCount: progress.favorites.length,
    currentStreak: progress.currentStreak,
    bestStreak: progress.bestStreak,
  };
}

function shuffleDeterministicOrRandom<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Gera um simulado equilibrado garantindo representatividade dos 7 subtemas do Grupo 5.
 * Prioriza ao menos 1 questão de cada subtema disponível e completa até `size` sem repetições.
 */
export function buildBalancedSimulator(
  questions: Question[],
  size = 10,
  rng: () => number = Math.random,
): Question[] {
  const targetSize = Math.min(size, questions.length);
  const selected: Question[] = [];
  const selectedIds = new Set<string>();

  const shuffledTopics = shuffleDeterministicOrRandom(TOPICS, rng);
  for (const topic of shuffledTopics) {
    if (selected.length >= targetSize) break;
    const candidates = shuffleDeterministicOrRandom(
      questions.filter((q) => q.topicId === topic.id && !selectedIds.has(q.id)),
      rng,
    );
    if (candidates[0]) {
      selected.push(candidates[0]);
      selectedIds.add(candidates[0].id);
    }
  }

  const remaining = shuffleDeterministicOrRandom(
    questions.filter((q) => !selectedIds.has(q.id)),
    rng,
  );
  for (const q of remaining) {
    if (selected.length >= targetSize) break;
    selected.push(q);
    selectedIds.add(q.id);
  }

  return shuffleDeterministicOrRandom(selected, rng);
}

export function evaluateSimulator(
  questions: Question[],
  selectedAnswers: Partial<Record<string, OptionLetter>>,
  durationSeconds: number,
): SimulatorResult {
  let correctCount = 0;
  const perTopic: Partial<Record<TopicId, { total: number; correct: number }>> = {};

  for (const q of questions) {
    const bucket = perTopic[q.topicId] ?? { total: 0, correct: 0 };
    bucket.total += 1;
    if (selectedAnswers[q.id] === q.correctOption) {
      correctCount += 1;
      bucket.correct += 1;
    }
    perTopic[q.topicId] = bucket;
  }

  return {
    id: `sim-${Date.now()}`,
    completedAt: new Date().toISOString(),
    totalQuestions: questions.length,
    correctCount,
    durationSeconds,
    perTopic,
  };
}
