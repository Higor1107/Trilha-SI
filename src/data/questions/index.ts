import type { AnnulledQuestionRecord, Question } from '../../types/domain';
import { EIXO1_QUESTIONS } from './eixo1-fundamentos';
import { EIXO7_QUESTIONS } from './eixo7-governanca';
import { EIXO6_QUESTIONS } from './eixo6-interseccao';
import { COMPLEMENTARES_QUESTIONS } from './complementares';

export const ALL_QUESTIONS: Question[] = [
  ...EIXO1_QUESTIONS,
  ...EIXO7_QUESTIONS,
  ...EIXO6_QUESTIONS,
  ...COMPLEMENTARES_QUESTIONS,
];

/**
 * Registro transparente de questão presente nos cadernos originais da disciplina
 * que foi oficialmente anulada no gabarito definitivo do INEP e, por rigor acadêmico,
 * excluída das pontuações interativas.
 */
export const ANNULLED_QUESTIONS: AnnulledQuestionRecord[] = [
  {
    examName: 'ENADE — Sistemas de Informação',
    year: 2017,
    questionNumber: 'Questão 14',
    courseNotebook: 'Eixo 1 — Fundamentos de SI, Gestão e Estratégia',
    topicTitle: 'Sistemas de Informação como apoio à decisão organizacional',
    reason:
      'Questão oficialmente ANULADA no gabarito definitivo divulgado pelo INEP (registrada no gabarito do Eixo 1 disponibilizado pela disciplina). Mantida fora do quiz pontuado para preservar integridade técnica.',
  },
];

export const BANK_STATS = {
  totalActive: ALL_QUESTIONS.length,
  fromCourseNotebooks: ALL_QUESTIONS.filter((q) => q.source.origin === 'caderno-disciplina').length,
  fromVerifiedComplement: ALL_QUESTIONS.filter(
    (q) => q.source.origin === 'complementar-verificada',
  ).length,
  enadeCount: ALL_QUESTIONS.filter((q) => q.source.category === 'ENADE').length,
  concursoCount: ALL_QUESTIONS.filter((q) => q.source.category === 'Concurso').length,
  annulledDocumented: ANNULLED_QUESTIONS.length,
};
