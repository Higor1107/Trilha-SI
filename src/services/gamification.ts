import { FLASHCARDS } from '../data/flashcards';
import { TOPICS, type TopicUnitMeta } from '../data/topics';
import type { Question, TopicId, UserProgress } from '../types/domain';

export const XP_PER_CORRECT_ANSWER = 20;
export const XP_PER_ATTEMPTED_REVIEW = 5;
export const XP_PER_FLASHCARD = 10;
export const XP_PER_SIMULATOR = 50;
export const DAILY_GOAL_TARGET = 5;

export interface RankTier {
  level: number;
  title: string;
  minXp: number;
  nextMinXp: number | null;
}

export const RANK_TIERS: RankTier[] = [
  { level: 1, title: 'Explorador SI', minXp: 0, nextMinXp: 100 },
  { level: 2, title: 'Analista em Formação', minXp: 100, nextMinXp: 240 },
  { level: 3, title: 'Estrategista Digital', minXp: 240, nextMinXp: 420 },
  { level: 4, title: 'Guardião de Governança', minXp: 420, nextMinXp: 650 },
  { level: 5, title: 'Referência ENADE', minXp: 650, nextMinXp: null },
];

export interface UnitProgressSummary {
  topic: TopicUnitMeta;
  questions: Question[];
  answeredCount: number;
  correctCount: number;
  flashcardsTotal: number;
  flashcardsReviewed: number;
  isMastered: boolean;
  completionPercent: number;
}

export interface GamificationSnapshot {
  totalXp: number;
  rank: RankTier;
  xpIntoLevel: number;
  xpNeededForNext: number | null;
  levelProgressPercent: number;
  dailyCompletedCount: number;
  dailyGoalTarget: number;
  dailyGoalReached: boolean;
  masteredUnitsCount: number;
  totalUnits: number;
  units: UnitProgressSummary[];
  recommendedQuestion: Question | null;
}

function isSameLocalDay(isoDate: string, now: Date): boolean {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return false;
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

export function computeGamificationSnapshot(
  allQuestions: Question[],
  progress: UserProgress,
  now: Date = new Date(),
): GamificationSnapshot {
  const answerList = Object.values(progress.answers);

  let totalXp = 0;
  let dailyCompletedCount = 0;

  for (const ans of answerList) {
    totalXp += ans.isCorrect ? XP_PER_CORRECT_ANSWER : XP_PER_ATTEMPTED_REVIEW;
    if (isSameLocalDay(ans.answeredAt, now)) {
      dailyCompletedCount += 1;
    }
  }

  totalXp += progress.reviewedFlashcards.length * XP_PER_FLASHCARD;
  totalXp += progress.simulatorHistory.length * XP_PER_SIMULATOR;

  for (const sim of progress.simulatorHistory) {
    if (isSameLocalDay(sim.completedAt, now)) {
      dailyCompletedCount += 1;
    }
  }

  let rank = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (totalXp >= tier.minXp) {
      rank = tier;
    }
  }

  const xpIntoLevel = totalXp - rank.minXp;
  const xpNeededForNext = rank.nextMinXp !== null ? rank.nextMinXp - rank.minXp : null;
  const levelProgressPercent =
    xpNeededForNext !== null && xpNeededForNext > 0
      ? Math.min(100, Math.round((xpIntoLevel / xpNeededForNext) * 100))
      : 100;

  const units: UnitProgressSummary[] = TOPICS.map((topic) => {
    const questions = allQuestions.filter((q) => q.topicId === topic.id);
    const answeredCount = questions.filter((q) => Boolean(progress.answers[q.id])).length;
    const correctCount = questions.filter((q) => progress.answers[q.id]?.isCorrect).length;
    const topicFlashcards = FLASHCARDS.filter((f) => f.topicId === topic.id);
    const flashcardsReviewed = topicFlashcards.filter((f) =>
      progress.reviewedFlashcards.includes(f.id),
    ).length;

    const totalSteps = questions.length + 1; // questões + revisão de flashcards da unidade
    const completedSteps = correctCount + (flashcardsReviewed === topicFlashcards.length ? 1 : 0);

    return {
      topic,
      questions,
      answeredCount,
      correctCount,
      flashcardsTotal: topicFlashcards.length,
      flashcardsReviewed,
      isMastered: questions.length > 0 && correctCount === questions.length,
      completionPercent: totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0,
    };
  });

  const masteredUnitsCount = units.filter((u) => u.isMastered).length;

  // Próxima questão recomendada na ordem das unidades: 1) ainda não respondida, 2) respondida incorretamente
  const orderedQuestions = units.flatMap((u) => u.questions);
  const firstUnanswered = orderedQuestions.find((q) => !progress.answers[q.id]) ?? null;
  const firstIncorrect =
    orderedQuestions.find((q) => {
      const ans = progress.answers[q.id];
      return Boolean(ans && !ans.isCorrect);
    }) ?? null;

  const recommendedQuestion = firstUnanswered ?? firstIncorrect ?? orderedQuestions[0] ?? null;

  return {
    totalXp,
    rank,
    xpIntoLevel,
    xpNeededForNext,
    levelProgressPercent,
    dailyCompletedCount,
    dailyGoalTarget: DAILY_GOAL_TARGET,
    dailyGoalReached: dailyCompletedCount >= DAILY_GOAL_TARGET,
    masteredUnitsCount,
    totalUnits: units.length,
    units,
    recommendedQuestion,
  };
}

export function getUnitQuestionsOrdered(
  allQuestions: Question[],
  topicId: TopicId,
): Question[] {
  return allQuestions.filter((q) => q.topicId === topicId);
}
