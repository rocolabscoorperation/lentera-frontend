import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AssessmentTemplate, AssessmentQuestion, AssessmentAttempt, AssessmentAttemptDetail, AssessmentAnswerInput } from '@/types/assessment/assessment'
import type { Child } from '@/types/profile/child'
import type { EntityId } from '@/types/common'
import * as assessmentService from '@/services/assessment/assessments'
import type { ApiError } from '@/types/api'

export const useAssessmentStore = defineStore('assessment', () => {
  // ── State ──────────────────────────────────────────────────────────────────
  const selectedChild = ref<Child | null>(null)
  const template = ref<AssessmentTemplate | null>(null)
  const attempt = ref<AssessmentAttempt | null>(null)
  const questions = ref<AssessmentQuestion[]>([])
  const answers = ref<Map<string, AssessmentAnswerInput>>(new Map())
  const currentIndex = ref(0)
  const isSubmitting = ref(false)
  const isLoading = ref(false)
  const error = ref<ApiError | null>(null)
  /** ISO datetime string from backend indicating when next attempt is allowed */
  const cooldownUntil = ref<string | null>(null)

  // ── Getters ────────────────────────────────────────────────────────────────
  const currentQuestion = computed(() => questions.value[currentIndex.value] ?? null)
  const totalQuestions = computed(() => questions.value.length)
  const isAnswered = (question: AssessmentQuestion) =>
    assessmentService.isValidAnswer(question, answers.value.get(String(question.id))?.answer)
  const answeredCount = computed(() => questions.value.filter(isAnswered).length)
  const progress = computed(() =>
    totalQuestions.value > 0
      ? Math.round((answeredCount.value / totalQuestions.value) * 100)
      : 0,
  )
  const allAnswered = computed(() => questions.value.every(isAnswered))
  const isOnCooldown = computed(() => {
    if (!cooldownUntil.value) return false
    return new Date(cooldownUntil.value) > new Date()
  })

  // ── Actions ────────────────────────────────────────────────────────────────

  function setSelectedChild(child: Child): void {
    selectedChild.value = child
  }

  async function loadAssessment(assessmentId: EntityId): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      attempt.value = null
      questions.value = []
      cooldownUntil.value = null
      template.value = null
      const templates = await assessmentService.getAssessments()
      template.value = templates.find((t) => String(t.id) === String(assessmentId)) ?? null
      if (!template.value) throw new Error('Template asesmen tidak tersedia.')
    } catch (e) {
      error.value = e as ApiError
      throw e
    } finally {
      isLoading.value = false
    }
  }

  async function startAttempt(assessmentId: EntityId): Promise<AssessmentAttempt> {
    const child = selectedChild.value
    if (!child) throw new Error('Pilih anak terlebih dahulu.')
    isLoading.value = true
    error.value = null
    try {
      let current = attempt.value
      if (!current || String(current.childId) !== String(child.id) ||
          String(current.assessmentId) !== String(assessmentId)) {
        current = await assessmentService.startAttempt(assessmentId, child.id)
        if (selectedChild.value !== child) throw new Error('Pilihan anak sudah berubah.')
        attempt.value = current
      }
      const detail = await assessmentService.getAttempt(current.id)
      if (String(attempt.value?.id) !== String(current.id)) throw new Error('Percobaan asesmen sudah berubah.')
      if (String(detail.attempt.assessmentId) !== String(assessmentId)) {
        throw new Error('Percobaan ini dibuat dari template asesmen lain. Kembali ke halaman Asesmen dan mulai lagi.')
      }
      questions.value = questionsOfAttempt(detail)
      answers.value = new Map(detail.answers.map((answer) => [String(answer.questionId), answer]))
      currentIndex.value = 0
      return detail.attempt
    } catch (e) {
      error.value = e as ApiError
      throw e
    } finally {
      isLoading.value = false
    }
  }

  /** Questions of an attempt, checked against the template the attempt was started from. */
  function questionsOfAttempt(detail: AssessmentAttemptDetail): AssessmentQuestion[] {
    if (detail.questions.length === 0) throw new Error('Pertanyaan asesmen belum tersedia.')
    const templateId = String(detail.attempt.assessmentId)
    if (detail.questions.some((q) => q.assessmentId != null && String(q.assessmentId) !== templateId)) {
      throw new Error('Pertanyaan yang diterima tidak sesuai dengan template asesmen ini. Muat ulang halaman atau hubungi penyelenggara asesmen.')
    }
    return detail.questions
  }

  /** Fetch the questions and options of the active attempt again. Answers given so far are kept. */
  async function reloadQuestions(): Promise<void> {
    const current = attempt.value
    if (!current) throw new Error('Tidak ada asesmen aktif')
    const detail = await assessmentService.getAttempt(current.id)
    if (String(attempt.value?.id) !== String(current.id)) throw new Error('Percobaan asesmen sudah berubah.')
    questions.value = questionsOfAttempt(detail)
    currentIndex.value = Math.min(currentIndex.value, questions.value.length - 1)
  }

  /** Store an answer only if it is one of the question's options. Returns whether it was stored. */
  function setAnswer(questionId: EntityId, answer: number): boolean {
    const question = questions.value.find((q) => String(q.id) === String(questionId))
    if (!question || !assessmentService.isValidAnswer(question, answer)) return false
    answers.value.set(String(questionId), { questionId, answer })
    return true
  }

  function getAnswer(questionId: EntityId): number | undefined {
    return answers.value.get(String(questionId))?.answer
  }

  function navigateTo(index: number): void {
    if (index >= 0 && index < questions.value.length) {
      currentIndex.value = index
    }
  }

  function navigateNext(): void {
    navigateTo(currentIndex.value + 1)
  }

  function navigatePrev(): void {
    navigateTo(currentIndex.value - 1)
  }

  async function submitAssessment(): Promise<assessmentService.SubmitAttemptResponse> {
    if (!attempt.value) throw new Error('Tidak ada asesmen aktif')
    if (!allAnswered.value || questions.value.length === 0) throw new Error('Lengkapi semua jawaban')
    isSubmitting.value = true
    error.value = null
    try {
      const answersArray = questions.value.map((q) => answers.value.get(String(q.id))!)
      await assessmentService.submitAnswers(attempt.value.id, { answers: answersArray })
      return await assessmentService.submitAttempt(attempt.value.id)
    } catch (e) {
      error.value = e as ApiError
      throw e
    } finally {
      isSubmitting.value = false
    }
  }

  function setCooldown(until: string | null): void {
    cooldownUntil.value = until
  }

  function reset(): void {
    selectedChild.value = null
    template.value = null
    attempt.value = null
    questions.value = []
    answers.value = new Map()
    currentIndex.value = 0
    isSubmitting.value = false
    isLoading.value = false
    error.value = null
    cooldownUntil.value = null
  }

  return {
    selectedChild,
    template,
    attempt,
    questions,
    answers,
    currentIndex,
    isSubmitting,
    isLoading,
    error,
    cooldownUntil,
    currentQuestion,
    totalQuestions,
    answeredCount,
    progress,
    allAnswered,
    isOnCooldown,
    setSelectedChild,
    loadAssessment,
    startAttempt,
    reloadQuestions,
    setAnswer,
    getAnswer,
    navigateTo,
    navigateNext,
    navigatePrev,
    submitAssessment,
    setCooldown,
    reset,
  }
})
