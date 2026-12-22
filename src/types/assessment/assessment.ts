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

export interface AssessmentOption {
  value: number
  description: string
}

export interface AssessmentQuestion {
  id: EntityId
  assessmentId?: EntityId | null
  questionText?: string | null
  category?: string | null
  questionOrder?: number | null
  options?: AssessmentOption[] | null
}

export interface AssessmentAttempt {
  id: EntityId
  childId: EntityId
  assessmentId: EntityId
  status: string
  startedAt?: string | null
  completedAt?: string | null
}

export interface AssessmentAttemptDetail {
  attempt: AssessmentAttempt
  questions: AssessmentQuestion[]
  answers: AssessmentAnswerInput[]
}

/** DTO used when submitting a single answer */
export interface AssessmentAnswerInput {
  questionId: EntityId
  answer: number
}

/** Request body for submitting all answers in one batch */
export interface SubmitAssessmentAnswersRequest {
  answers: AssessmentAnswerInput[]
}
