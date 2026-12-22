import type { EntityId } from '../common'

/** Maps to `assessment_templates` table */
export interface AssessmentTemplate {
  id: EntityId
  name?: string | null
  description?: string | null
  version?: string | null
  isActive?: boolean | null
  createdAt?: string
  updatedAt?: string | null
}

/** One selectable answer of a question: the numeric score and its full description. */
export interface AnswerOption {
  value: number
  description: string
}

/**
 * Where a question's options come from.
 * - `template`: the API sent a valid option list for this question.
 * - `legacy`: the template has no catalogue and the API omitted the list or sent an empty list.
 * - `invalid`: the API sent an option list that cannot be used.
 */
export type AnswerOptionsSource = 'template' | 'legacy' | 'invalid'

/** Question as sent by the API. `options` is validated by the service before use. */
export interface AssessmentQuestionDto {
  id: EntityId
  assessmentId?: EntityId | null
  questionText?: string | null
  category?: string | null
  questionOrder?: number | null
  options?: unknown
}

export interface AssessmentQuestion extends Omit<AssessmentQuestionDto, 'options'> {
  /** Options in API order. Empty when `optionsSource` is `invalid`. */
  options: AnswerOption[]
  optionsSource: AnswerOptionsSource
}

export interface AssessmentAttempt {
  id: EntityId
  childId: EntityId
  assessmentId: EntityId
  status: string
  version?: string | null
  startedAt?: string | null
  completedAt?: string | null
}

export interface AssessmentAttemptDetailDto {
  attempt: AssessmentAttempt
  questions: AssessmentQuestionDto[]
  answers: AssessmentAnswerInput[]
  progress?: { answered: number; total: number }
}

export interface AssessmentAttemptDetail extends Omit<AssessmentAttemptDetailDto, 'questions'> {
  questions: AssessmentQuestion[]
}

/** DTO used when submitting a single answer */
export interface AssessmentAnswerInput {
  questionId: EntityId
  /** One of the `value`s in the question's options. */
  answer: number
}

/** Request body for submitting all answers in one batch */
export interface SubmitAssessmentAnswersRequest {
  answers: AssessmentAnswerInput[]
}
