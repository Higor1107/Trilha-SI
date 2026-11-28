export type TopicId =
  | 'gestao-projetos'
  | 'governanca-ti'
  | 'sistemas-organizacoes'
  | 'etica'
  | 'legislacao'
  | 'inovacao'
  | 'impactos-sociais';

export type Difficulty = 'facil' | 'medio' | 'dificil';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type QuestionOrigin = 'caderno-disciplina' | 'complementar-verificada';

export type QuestionFormat = 'direta' | 'afirmacoes' | 'assercao-razao';

export type QuestionVisualId =
  | 'enade-2017-q13-cadeia-valor'
  | 'enade-2017-q29-bpms-niveis'
  | 'enade-2021-q10-redes-sociais'
  | 'enade-2021-q28-governanca-fatores';

export type AppView =
  | 'inicio'
  | 'estudo'
  | 'simulado'
  | 'flashcards'
  | 'catalogo'
  | 'extensao';

export interface QuestionSource {
  examName: string;
  institution: string;
  year: number;
  questionNumber: string;
  category: 'ENADE' | 'Concurso' | 'POSCOMP';
  origin: QuestionOrigin;
  courseNotebook?: string;
}

export interface AssertionReasonBlock {
  first: string;
  second: string;
}

export interface Question {
  id: string;
  topicId: TopicId;
  subtopicLabel: string;
  difficulty: Difficulty;
  format: QuestionFormat;
  contextText?: string;
  contextCitation?: string;
  visualId?: QuestionVisualId;
  visualCaption?: string;
  statements?: string[];
  assertionReason?: AssertionReasonBlock;
  command: string;
  options: Record<OptionLetter, string>;
  correctOption: OptionLetter;
  hint: string;
  explanation: string;
  source: QuestionSource;
}

export interface AnnulledQuestionRecord {
  examName: string;
  year: number;
  questionNumber: string;
  courseNotebook: string;
  topicTitle: string;
  reason: string;
}

export interface TopicMeta {
  id: TopicId;
  title: string;
  shortTitle: string;
  description: string;
  keyConcepts: string[];
  accentColor: string;
  badgeClasses: string;
  iconName:
    | 'Kanban'
    | 'ShieldCheck'
    | 'Building2'
    | 'Scale'
    | 'FileText'
    | 'Lightbulb'
    | 'Globe';
}

export interface Flashcard {
  id: string;
  topicId: TopicId;
  front: string;
  back: string;
  examTip: string;
}

export interface AnswerRecord {
  questionId: string;
  selectedOption: OptionLetter;
  isCorrect: boolean;
  usedHint: boolean;
  answeredAt: string;
}

export interface SimulatorResult {
  id: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  durationSeconds: number;
  perTopic: Partial<Record<TopicId, { total: number; correct: number }>>;
}

export interface CommunityFeedback {
  id: string;
  authorName: string;
  profile: 'Estudante de SI' | 'Estudante de outro curso' | 'Docente' | 'Comunidade / Concurseiro';
  rating: 1 | 2 | 3 | 4 | 5;
  clarityRating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  createdAt: string;
}

export interface UserProgress {
  version: 1;
  answers: Record<string, AnswerRecord>;
  favorites: string[];
  reviewedFlashcards: string[];
  simulatorHistory: SimulatorResult[];
  currentStreak: number;
  bestStreak: number;
}
