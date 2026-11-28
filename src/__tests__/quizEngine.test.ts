import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import {
  buildBalancedSimulator,
  computeOverallSummary,
  computeTopicMastery,
  DEFAULT_FILTERS,
  evaluateSimulator,
  filterQuestions,
} from '../services/quizEngine';
import { createEmptyProgress, recordQuestionAnswer, toggleFavoriteQuestion } from '../services/storage';
import type { OptionLetter } from '../types/domain';

describe('Motor de Estudo e Simulado (quizEngine)', () => {
  it('filtra questões por subtema, origem, favoritas e texto', () => {
    let progress = createEmptyProgress();
    progress = toggleFavoriteQuestion(progress, 'enade-2017-q13');

    const byTopic = filterQuestions(
      ALL_QUESTIONS,
      { ...DEFAULT_FILTERS, topicId: 'legislacao' },
      progress,
    );
    expect(byTopic.length).toBe(3);
    expect(byTopic.every((q) => q.topicId === 'legislacao')).toBe(true);

    const byOrigin = filterQuestions(
      ALL_QUESTIONS,
      { ...DEFAULT_FILTERS, origin: 'caderno-disciplina' },
      progress,
    );
    expect(byOrigin.length).toBe(16);

    const byFav = filterQuestions(
      ALL_QUESTIONS,
      { ...DEFAULT_FILTERS, onlyFavorites: true },
      progress,
    );
    expect(byFav.map((q) => q.id)).toEqual(['enade-2017-q13']);

    const bySearch = filterQuestions(
      ALL_QUESTIONS,
      { ...DEFAULT_FILTERS, searchTerm: 'LGPD' },
      progress,
    );
    expect(bySearch.length).toBeGreaterThanOrEqual(2);
  });

  it('monta um simulado balanceado de 10 questões sem repetições cobrindo todos os 7 subtemas', () => {
    const sim = buildBalancedSimulator(ALL_QUESTIONS, 10, () => 0.42);
    expect(sim).toHaveLength(10);

    const uniqueIds = new Set(sim.map((q) => q.id));
    expect(uniqueIds.size).toBe(10);

    const coveredTopics = new Set(sim.map((q) => q.topicId));
    expect(coveredTopics.size).toBe(TOPICS.length);
  });

  it('avalia corretamente acertos totais e parciais no simulado', () => {
    const sample = ALL_QUESTIONS.slice(0, 4);
    const answers: Partial<Record<string, OptionLetter>> = {
      [sample[0].id]: sample[0].correctOption,
      [sample[1].id]: sample[1].correctOption,
      [sample[2].id]: sample[2].correctOption === 'A' ? 'B' : 'A',
    };

    const result = evaluateSimulator(sample, answers, 95);
    expect(result.totalQuestions).toBe(4);
    expect(result.correctCount).toBe(2);
    expect(result.durationSeconds).toBe(95);
  });

  it('calcula resumo geral, sequência (streak) e domínio por subtema', () => {
    let progress = createEmptyProgress();
    const q1 = ALL_QUESTIONS[0];
    const q2 = ALL_QUESTIONS[1];

    progress = recordQuestionAnswer(progress, q1.id, q1.correctOption, true, false);
    progress = recordQuestionAnswer(progress, q2.id, q2.correctOption, true, true);

    const summary = computeOverallSummary(ALL_QUESTIONS, progress);
    expect(summary.answeredCount).toBe(2);
    expect(summary.correctCount).toBe(2);
    expect(summary.accuracyPercent).toBe(100);
    expect(summary.currentStreak).toBe(2);
    expect(summary.bestStreak).toBe(2);

    const mastery = computeTopicMastery(ALL_QUESTIONS, progress);
    expect(mastery).toHaveLength(TOPICS.length);
  });
});
