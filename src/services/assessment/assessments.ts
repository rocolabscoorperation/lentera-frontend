import { api } from '../api'
import type {
  AnswerOption,
  AssessmentTemplate,
  AssessmentAttempt,
  AssessmentAttemptDetail,
  AssessmentAttemptDetailDto,
  AssessmentQuestion,
  AssessmentQuestionDto,
  SubmitAssessmentAnswersRequest,
} from '@/types/assessment/assessment'
import type { EntityId } from '@/types/common'

export interface SubmitAttemptResponse {
  id?: EntityId
  resultId?: EntityId
}

/** The `version` of the respondent instrument's template. */
export const RESPONDENT_VERSION = 'responden-v1'

/** Scores accepted for templates without an option catalogue. */
const LEGACY_ANSWER_VALUES = [1, 2, 3, 4, 5]
const RESPONDENT_ANSWER_VALUES = [1, 2, 3, 4]

function parseOptions(raw: unknown): AnswerOption[] | null {
  if (!Array.isArray(raw) || raw.length !== RESPONDENT_ANSWER_VALUES.length) return null
  const options: AnswerOption[] = []
  for (const item of raw as { value?: unknown; description?: unknown }[]) {
    const value = item?.value
    const description = typeof item?.description === 'string' ? item.description.trim() : ''
    if (typeof value !== 'number' || !RESPONDENT_ANSWER_VALUES.includes(value) || !description ||
        options.some((option) => option.value === value)) return null
    options.push({ value, description })
  }
  return options
}

/**
 * Attach a validated option list to a question.
 * The respondent template sends `options: [{ value, description }]` per question; values,
 * texts, and order are used as sent. Older templates omit `options` or send an empty list.
 * They keep the 1–5 scale with no descriptions. A malformed catalogue leaves the question
 * without selectable options so no value outside the template can be stored.
 */
export function mapQuestion(dto: AssessmentQuestionDto, expectsOptions = false): AssessmentQuestion {
  const { options: raw, ...question } = dto
  const noCatalogue = raw === undefined || (Array.isArray(raw) && raw.length === 0)
  if (noCatalogue && !expectsOptions) {
    return {
      ...question,
      options: LEGACY_ANSWER_VALUES.map((value) => ({ value, description: '' })),
      optionsSource: 'legacy',
    }
  }
  const options = parseOptions(raw)
  return options
    ? { ...question, options, optionsSource: 'template' }
    : { ...question, options: [], optionsSource: 'invalid' }
}

/** True when `answer` is one of the question's option values. */
export function isValidAnswer(question: AssessmentQuestion, answer: unknown): answer is number {
  return question.options.some((option) => option.value === answer)
}

/**
 * GET /assessments
 * Return all active assessment templates.
 */
export async function getAssessments(): Promise<AssessmentTemplate[]> {
  const { data } = await api.get<AssessmentTemplate[]>('/assessments')
  return data.filter((template) => template.isActive !== false)
}

/**
 * POST /assessments/:id/start
 * Start a new attempt for a child.
 */
export async function startAttempt(
  assessmentId: string | number,
  childId: string | number,
): Promise<AssessmentAttempt> {
  const { data } = await api.post<AssessmentAttempt>(
    `/assessments/${assessmentId}/start`,
    { childId },
  )
  return data
}

/**
 * GET /assessments/attempt/:id
 * Return an existing attempt (for resuming) with its questions, options, and saved answers.
 */
export async function getAttempt(attemptId: EntityId): Promise<AssessmentAttemptDetail> {
  const { data } = await api.get<AssessmentAttemptDetailDto>(`/assessments/attempt/${attemptId}`)
  if (!Array.isArray(data?.questions) || data.questions.some((question) => !question || typeof question !== 'object')) {
    throw new Error('Pertanyaan asesmen belum lengkap. Muat ulang atau hubungi pengelola.')
  }
  // Beberapa versi API mengirim katalog tanpa attempt.version.
  const expectsOptions = data.attempt?.version === RESPONDENT_VERSION ||
    data.questions.some(({ options }) => Array.isArray(options) && options.length > 0)
  return { ...data, questions: data.questions.map((question) => mapQuestion(question, expectsOptions)) }
}

/**
 * POST /assessments/attempt/:id/answers
 * Save answers of an attempt: one or a few while the assessment is being filled in, all of them before it is sent.
 * An answer sent again replaces the earlier one. The frontend collects answers but does NOT calculate DSS.
 */
export async function submitAnswers(
  attemptId: string | number,
  payload: SubmitAssessmentAnswersRequest,
): Promise<void> {
  await api.post(`/assessments/attempt/${attemptId}/answers`, payload)
}

/**
 * POST /assessments/attempt/:id/submit
 * Finalise an attempt and trigger backend DSS processing.
 */
export async function submitAttempt(attemptId: EntityId): Promise<SubmitAttemptResponse> {
  const { data } = await api.post<SubmitAttemptResponse>(`/assessments/attempt/${attemptId}/submit`)
  return data ?? {}
}
