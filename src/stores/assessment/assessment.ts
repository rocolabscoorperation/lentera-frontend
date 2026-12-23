import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AssessmentQuestion, AssessmentAttempt, AssessmentAttemptDetail, AssessmentAnswerInput } from '@/types/assessment/assessment'
import type { Child } from '@/types/profile/child'
import { isEntityId, type EntityId } from '@/types/common'
import { isValidAnswer, submitAnswers, submitAttempt } from '@/services/assessment/assessments'
import { getResults } from '@/services/result/results'
import type { ApiError } from '@/types/api'

export const useAssessmentStore = defineStore('assessment', () => {
  const selectedChild = ref<Child | null>(null)
  const attempt = ref<AssessmentAttempt | null>(null)
  const questions = ref<AssessmentQuestion[]>([])
  const answers = ref(new Map<string, AssessmentAnswerInput>())
  const currentIndex = ref(0)
  const isSubmitting = ref(false)
  let answersSaved = false

  const currentQuestion = computed(() => questions.value[currentIndex.value] ?? null)
  const totalQuestions = computed(() => questions.value.length)
  const answeredCount = computed(() => answers.value.size)
  const allAnswered = computed(() => totalQuestions.value > 0 && answeredCount.value === totalQuestions.value)

  function setSelectedChild(child: Child): void {
    selectedChild.value = child
  }

  function loadAttempt(detail: AssessmentAttemptDetail): void {
    if (!Array.isArray(detail.questions) || detail.questions.length === 0) {
      throw new Error('Belum ada pertanyaan untuk asesmen ini.')
    }
    if (detail.questions.some((question) =>
      !question || !isEntityId(question.id) || typeof question.questionText !== 'string' || !question.questionText.trim(),
    )) {
      throw new Error('Pertanyaan asesmen belum lengkap. Muat ulang atau hubungi pengelola.')
    }
    if (detail.questions.some((question) => question.assessmentId != null &&
        String(question.assessmentId) !== String(detail.attempt.assessmentId))) {
      throw new Error('Pertanyaan tidak sesuai dengan template asesmen ini.')
    }
    if (new Set(detail.questions.map((question) => String(question.id))).size !== detail.questions.length) {
      throw new Error('Ada pertanyaan dengan ID yang sama. Hubungi pengelola asesmen.')
    }

    clearAttempt()
    attempt.value = detail.attempt
    questions.value = detail.questions
    for (const { questionId, answer } of detail.answers ?? []) setAnswer(questionId, answer)
    answersSaved = allAnswered.value
    const unanswered = questions.value.findIndex((question) => !answers.value.has(String(question.id)))
    navigateTo(unanswered === -1 ? questions.value.length - 1 : unanswered)
  }

  function setAnswer(questionId: EntityId, answer: number): void {
    const question = questions.value.find((item) => String(item.id) === String(questionId))
    if (isSubmitting.value || !question || !isValidAnswer(question, answer) ||
        getAnswer(questionId) === answer) return
    answers.value.set(String(question.id), { questionId: question.id, answer })
    answersSaved = false
  }

  function getAnswer(questionId: EntityId): number | undefined {
    return answers.value.get(String(questionId))?.answer
  }

  function navigateTo(index: number): void {
    if (index >= 0 && index < totalQuestions.value) currentIndex.value = index
  }

  async function submitAssessment(): Promise<EntityId> {
    const activeAttempt = attempt.value
    if (isSubmitting.value || !activeAttempt || !allAnswered.value) {
      throw new Error('Asesmen belum siap dikirim.')
    }
    isSubmitting.value = true
    try {
      if (!answersSaved) {
        const orderedAnswers = questions.value.map((question) => answers.value.get(String(question.id))!)
        await submitAnswers(activeAttempt.id, { answers: orderedAnswers })
        if (attempt.value !== activeAttempt) throw new Error('Asesmen sudah ditutup.')
        answersSaved = true
      }
      try {
        const { resultId, id } = await submitAttempt(activeAttempt.id)
        const result = resultId ?? id
        if (isEntityId(result)) return result
        throw new Error('API belum mengembalikan ID hasil yang valid.')
      } catch (error) {
        const { status, code } = error as ApiError
        if (attempt.value === activeAttempt && code !== 'METHODOLOGY_NOT_CONFIGURED' &&
            (!status || status === 409 || status >= 500)) {
          const result = await getResults()
            .then((results) => results.find((item) => String(item.attemptId) === String(activeAttempt.id)))
            .catch(() => undefined)
          if (isEntityId(result?.id)) return result.id
        }
        throw error
      }
    } finally {
      if (attempt.value === activeAttempt) isSubmitting.value = false
    }
  }

  function clearAttempt(): void {
    attempt.value = null
    questions.value = []
    answers.value.clear()
    currentIndex.value = 0
    isSubmitting.value = false
    answersSaved = false
  }

  function reset(): void {
    selectedChild.value = null
    clearAttempt()
  }

  return {
    selectedChild,
    attempt,
    questions,
    answers,
    currentIndex,
    isSubmitting,
    currentQuestion,
    totalQuestions,
    answeredCount,
    allAnswered,
    setSelectedChild,
    loadAttempt,
    setAnswer,
    getAnswer,
    navigateTo,
    submitAssessment,
    clearAttempt,
    reset,
  }
})
