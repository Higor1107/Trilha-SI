import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS } from '../data/questions';
import {
  computeGamificationSnapshot,
  XP_PER_CORRECT_ANSWER,
  XP_PER_FLASHCARD,
  XP_PER_SIMULATOR,
} from '../services/gamification';
import {
  appendSimulatorResult,
  createEmptyProgress,
  markFlashcardReviewed,
  recordQuestionAnswer,
} from '../services/storage';

describe('Serviço de Gamificação da Trilha (gamification.ts)', () => {
  it('inicia no Nível 1 com 0 XP e recomenda a primeira questão da Unidade 01', () => {
    const progress = createEmptyProgress();
    const snap = computeGamificationSnapshot(ALL_QUESTIONS, progress);

    expect(snap.totalXp).toBe(0);
    expect(snap.rank.level).toBe(1);
    expect(snap.rank.title).toBe('Explorador SI');
    expect(snap.units).toHaveLength(7);
    expect(snap.masteredUnitsCount).toBe(0);
    expect(snap.recommendedQuestion?.topicId).toBe('gestao-projetos');
  });

  it('calcula XP corretamente para acertos, flashcards e simulados e promove de nível', () => {
    let progress = createEmptyProgress();
    const projQuestions = ALL_QUESTIONS.filter((q) => q.topicId === 'gestao-projetos');

    // Acerta todas as 4 questões da Unidade 01 (4 * 20 = 80 XP)
    for (const q of projQuestions) {
      progress = recordQuestionAnswer(progress, q.id, q.correctOption, true, false);
    }

    // Revisa 2 flashcards (+20 XP -> total 100 XP -> Nível 2)
    progress = markFlashcardReviewed(progress, 'fc-proj-01');
    progress = markFlashcardReviewed(progress, 'fc-proj-02');

    // Conclui 1 simulado (+50 XP -> total 150 XP)
    progress = appendSimulatorResult(progress, {
      id: 'sim-test',
      completedAt: new Date().toISOString(),
      totalQuestions: 5,
      correctCount: 4,
      durationSeconds: 180,
      perTopic: {},
    });

    const snap = computeGamificationSnapshot(ALL_QUESTIONS, progress);
    const expectedXp =
      projQuestions.length * XP_PER_CORRECT_ANSWER + 2 * XP_PER_FLASHCARD + XP_PER_SIMULATOR;

    expect(snap.totalXp).toBe(expectedXp);
    expect(snap.rank.level).toBe(2);
    expect(snap.masteredUnitsCount).toBe(1);
    expect(snap.dailyGoalReached).toBe(true);
    // Já dominou Unidade 01, então recomenda a próxima unidade (Governança de TI)
    expect(snap.recommendedQuestion?.topicId).toBe('governanca-ti');
  });
});
