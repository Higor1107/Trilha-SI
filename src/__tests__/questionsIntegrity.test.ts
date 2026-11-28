import { describe, expect, it } from 'vitest';
import { FLASHCARDS } from '../data/flashcards';
import { ALL_QUESTIONS, ANNULLED_QUESTIONS, BANK_STATS } from '../data/questions';
import { TOPICS } from '../data/topics';
import type { OptionLetter } from '../types/domain';

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

describe('Integridade do Banco Oficial de Questões e Flashcards', () => {
  it('contém exatamente 25 questões ativas (16 dos cadernos da disciplina + 9 complementares)', () => {
    expect(ALL_QUESTIONS).toHaveLength(25);
    expect(BANK_STATS.fromCourseNotebooks).toBe(16);
    expect(BANK_STATS.fromVerifiedComplement).toBe(9);
    expect(ANNULLED_QUESTIONS).toHaveLength(1);
    expect(ANNULLED_QUESTIONS[0]?.questionNumber).toContain('14');
  });

  it('cobre todos os 7 subtemas da área Gestão, Organizações e Sociedade com ao menos 3 questões cada', () => {
    for (const topic of TOPICS) {
      const count = ALL_QUESTIONS.filter((q) => q.topicId === topic.id).length;
      expect(count, `Subtema ${topic.title} precisa ter >= 3 questões`).toBeGreaterThanOrEqual(3);
    }
  });

  it('garante IDs únicos, 5 alternativas válidas A-E, gabarito válido e metadados completos em 100% das questões', () => {
    const ids = new Set<string>();

    for (const q of ALL_QUESTIONS) {
      expect(ids.has(q.id), `ID duplicado: ${q.id}`).toBe(false);
      ids.add(q.id);

      expect(q.subtopicLabel.trim().length).toBeGreaterThan(4);
      expect(q.command.trim().length).toBeGreaterThan(10);
      expect(q.hint.trim().length).toBeGreaterThan(10);
      expect(q.explanation.trim().length).toBeGreaterThan(30);

      expect(OPTION_LETTERS).toContain(q.correctOption);
      for (const letter of OPTION_LETTERS) {
        expect(q.options[letter]?.trim().length, `Alternativa ${letter} vazia em ${q.id}`).toBeGreaterThan(1);
      }

      // Validação de fonte obrigatória (Seção 4 do Projeto_AEC.pdf)
      expect(q.source.examName.trim().length).toBeGreaterThan(3);
      expect(q.source.institution.trim().length).toBeGreaterThan(2);
      expect(q.source.year).toBeGreaterThanOrEqual(2010);
      expect(q.source.questionNumber.trim().length).toBeGreaterThan(2);

      // Consistência de formato estrutural
      if (q.format === 'afirmacoes') {
        expect(q.statements?.length ?? 0).toBeGreaterThanOrEqual(3);
      }
      if (q.format === 'assercao-razao') {
        expect(q.assertionReason?.first.trim().length).toBeGreaterThan(10);
        expect(q.assertionReason?.second.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('confere exatamente os gabaritos oficiais das 16 questões extraídas dos cadernos ENADE 2017 e 2021', () => {
    const officialKey: Record<string, OptionLetter> = {
      'enade-2017-q13': 'E',
      'enade-2017-q15': 'A',
      'enade-2017-q18': 'B',
      'enade-2017-q29': 'A',
      'enade-2021-q10': 'E',
      'enade-2021-q30': 'E',
      'enade-2017-q10': 'E',
      'enade-2017-q28': 'E',
      'enade-2017-q32': 'D',
      'enade-2021-q15': 'D',
      'enade-2021-q19': 'A',
      'enade-2021-q22': 'E',
      'enade-2021-q28': 'A',
      'enade-2021-q31': 'A',
      'enade-2017-q33': 'C',
      'enade-2021-q34': 'D',
    };

    for (const [id, expected] of Object.entries(officialKey)) {
      const found = ALL_QUESTIONS.find((q) => q.id === id);
      expect(found, `Questão oficial ${id} ausente`).toBeDefined();
      expect(found?.correctOption, `Gabarito divergente em ${id}`).toBe(expected);
    }
  });

  it('contém 14 flashcards conceituais (2 para cada um dos 7 subtemas)', () => {
    expect(FLASHCARDS).toHaveLength(14);
    for (const topic of TOPICS) {
      const count = FLASHCARDS.filter((fc) => fc.topicId === topic.id).length;
      expect(count).toBe(2);
    }
  });
});
