<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router'
import AssessmentQuestion from '@/components/assessment/AssessmentQuestion.vue'
import AnswerScale from '@/components/assessment/AnswerScale.vue'
import AssessmentProgress from '@/components/assessment/AssessmentProgress.vue'
import AssessmentNavigation from '@/components/assessment/AssessmentNavigation.vue'
import AssessmentReview from '@/components/assessment/AssessmentReview.vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import { useAssessmentStore } from '@/stores/assessment/assessment'
import { getAssessments, getAttempt, startAttempt } from '@/services/assessment/assessments'
import { getChild } from '@/services/profile/children'
import { getResults } from '@/services/result/results'
import { formatDateTime } from '@/utils/date'
import type { AssessmentTemplate } from '@/types/assessment/assessment'
import type { ApiError } from '@/types/api'
import { isEntityId } from '@/types/common'

const route = useRoute()
const router = useRouter()
const assessment = useAssessmentStore()
const phase = ref<'intro' | 'questions' | 'review' | 'done'>('intro')
const template = ref<AssessmentTemplate | null>(null)
const loading = ref(true)
const starting = ref(false)
const loadError = ref('')
const actionError = ref('')
const cooldownUntil = ref<string>()
const desktop = useMediaQuery('(min-width: 860px)')
const questionIndex = ref<HTMLDetailsElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const sheet = ref<HTMLElement | null>(null)
const reload = ref(0)
const communication = ref('')
const communicationDetail = ref('')
const communicationOptions = [
  { value: '', label: 'Tidak diisi' },
  ...['Lisan', 'Gestur', 'Gambar/kartu', 'Tulisan', 'AAC', 'Kombinasi'].map((value) => ({ value, label: value })),
]
const communicationIndex = computed(() => assessment.questions.findIndex((question) =>
  question.category?.toLowerCase().includes('komunikasi dan interaksi sosial'),
))
const currentAnswer = computed(() => assessment.currentQuestion && assessment.getAnswer(assessment.currentQuestion.id))

const isFilling = () => phase.value === 'questions' || phase.value === 'review'
function confirmLeave() {
  if (assessment.isSubmitting) return false
  return !isFilling() || window.confirm('Isian yang belum tersimpan akan hilang. Tinggalkan asesmen?')
}

onBeforeRouteLeave((to) => to.name === 'login' || confirmLeave())
onBeforeRouteUpdate((to, from) =>
  (to.params.id === from.params.id && to.query.childId === from.query.childId &&
    to.query.attemptId === from.query.attemptId) || confirmLeave(),
)

function warnBeforeUnload(event: BeforeUnloadEvent) {
  if (isFilling()) {
    event.preventDefault()
    event.returnValue = ''
  }
}
window.addEventListener('beforeunload', warnBeforeUnload)
onUnmounted(() => {
  window.removeEventListener('beforeunload', warnBeforeUnload)
  assessment.clearAttempt()
})

watch([() => route.params.id, () => route.query.childId, () => route.query.attemptId, reload],
  async ([assessmentId, childId, attemptId], _previous, onCleanup) => {
    if (route.name !== 'assessment-intro') return
    let current = true
    onCleanup(() => { current = false })
    assessment.clearAttempt()
    phase.value = 'intro'
    communication.value = ''
    communicationDetail.value = ''
    template.value = null
    loadError.value = ''
    actionError.value = ''
    cooldownUntil.value = undefined
    loading.value = true
    try {
      if (!isEntityId(assessmentId) || !isEntityId(childId) ||
          (attemptId !== undefined && !isEntityId(attemptId))) {
        throw new Error('Tautan asesmen tidak lengkap atau tidak valid. Pilih anak dan template kembali.')
      }
      if (attemptId === undefined) {
        const [child, templates] = await Promise.all([getChild(childId), getAssessments()])
        if (!current) return
        template.value = templates.find((item) => String(item.id) === assessmentId) ?? null
        if (!template.value) throw new Error('Template asesmen tidak tersedia.')
        assessment.setSelectedChild(child)
        return
      }

      const detail = await getAttempt(attemptId)
      if (!current) return
      if (String(detail.attempt?.id) !== attemptId || String(detail.attempt?.childId) !== childId ||
          String(detail.attempt?.assessmentId) !== assessmentId) {
        throw new Error('Percobaan tidak sesuai dengan anak atau template yang dipilih.')
      }
      if (detail.attempt.status === 'completed') {
        const results = await getResults()
        if (!current) return
        const result = results.find((item) => String(item.attemptId) === attemptId)
        if (!isEntityId(result?.id)) throw new Error('Asesmen sudah selesai, tetapi hasilnya belum tersedia.')
        await router.replace({ name: 'result-detail', params: { id: result.id } })
        return
      }
      if (detail.attempt.status !== 'in_progress') throw new Error('Percobaan ini tidak dapat dilanjutkan.')
      assessment.loadAttempt(detail)
      phase.value = assessment.allAnswered ? 'review' : 'questions'
    } catch (error) {
      if (!current) return
      const { status, message } = error as ApiError
      loadError.value = status === 403 || status === 404
        ? 'Data asesmen atau anak tidak ditemukan atau akses ditolak.'
        : message || 'Gagal memuat asesmen.'
    } finally {
      if (current) loading.value = false
    }
  },
  { immediate: true },
)

async function handleStart() {
  if (starting.value || !template.value || !assessment.selectedChild) return
  starting.value = true
  actionError.value = ''
  cooldownUntil.value = undefined
  const from = route.fullPath
  try {
    const started = await startAttempt(template.value.id, assessment.selectedChild.id)
    if (from !== route.fullPath) return
    if (!isEntityId(started?.id)) throw new Error('API belum mengembalikan ID percobaan yang valid.')
    await router.replace({ name: 'assessment-intro', params: route.params, query: { ...route.query, attemptId: String(started.id) } })
  } catch (error) {
    if (from !== route.fullPath) return
    const { message, cooldownUntil: retryAt } = error as ApiError
    cooldownUntil.value = retryAt
    if (!retryAt) actionError.value = message || 'Gagal memulai asesmen.'
  } finally {
    starting.value = false
  }
}

function handleAnswer(answer: number) {
  if (assessment.currentQuestion) assessment.setAnswer(assessment.currentQuestion.id, answer)
}

async function focusPanel() {
  await nextTick()
  panel.value?.querySelector('h2')?.focus({ preventScroll: true })
  sheet.value?.scrollIntoView({ block: 'start' })
}

function goToQuestion(index: number) {
  if (!desktop.value && questionIndex.value) questionIndex.value.open = false
  assessment.navigateTo(index)
  void focusPanel()
}

function showReview() {
  if (!assessment.allAnswered) {
    const firstUnanswered = assessment.questions.findIndex((question) => assessment.getAnswer(question.id) == null)
    goToQuestion(firstUnanswered)
    return
  }

  phase.value = 'review'
  void focusPanel()
}

function editAnswer(index: number) {
  phase.value = 'questions'
  goToQuestion(index)
}

async function handleSubmit() {
  if (assessment.isSubmitting) return
  actionError.value = ''
  try {
    const resultId = await assessment.submitAssessment()
    if (route.name !== 'assessment-intro' || !assessment.attempt) return
    phase.value = 'done'
    await router.replace({ name: 'result-detail', params: { id: resultId } })
  } catch (error) {
    actionError.value = (error as ApiError).message || 'Gagal mengirim asesmen.'
    phase.value = 'review'
  }
}
</script>

<template>
  <div class="mx-auto px-4 pt-5 pb-10 sm:pt-8"
    :class="isFilling() ? 'max-w-[1040px]' : 'max-w-[680px]'">
    <LoadingState v-if="loading" message="Memuat asesmen..." />
    <div v-else-if="loadError" class="text-center">
      <ErrorState :message="loadError" @retry="reload++" />
      <RouterLink :to="{ name: 'assessment' }">Kembali ke pilihan asesmen</RouterLink>
    </div>

    <section v-else-if="phase === 'intro' && template" class="flex flex-col gap-4">
      <h1>{{ template.name ?? 'Asesmen' }}</h1>
      <p v-if="template.version">Versi {{ template.version }}</p>
      <p><strong>Anak yang mengikuti asesmen</strong> {{ assessment.selectedChild?.name }}</p>
      <BaseCard v-if="template.description" padding="md">
        <p class="m-0 whitespace-pre-line">{{ template.description }}</p>
      </BaseCard>
      <BaseAlert v-if="cooldownUntil" variant="warning">
        Anda dapat mencoba kembali pada {{ formatDateTime(cooldownUntil) }}.
      </BaseAlert>
      <BaseAlert v-if="actionError" variant="danger">{{ actionError }}</BaseAlert>
      <BaseButton variant="primary" size="lg" full :loading="starting" @click="handleStart">
        {{ cooldownUntil || actionError ? 'Coba Lagi' : 'Mulai Asesmen' }}
      </BaseButton>
    </section>

    <section v-else-if="isFilling()" ref="sheet" class="assessment-sheet" aria-labelledby="assessment-title">
      <header class="sheet-header">
        <h1 id="assessment-title" class="text-2xl">Asesmen</h1>
        <AssessmentProgress :answered="assessment.answeredCount" :total="assessment.totalQuestions" />
      </header>

      <div v-if="phase === 'questions' && assessment.currentQuestion" class="question-layout">
        <details ref="questionIndex" :open="desktop" class="question-index">
          <summary class="disclosure">
            Daftar pertanyaan
          </summary>
          <nav aria-label="Daftar pertanyaan" class="index-grid">
            <button
              v-for="(question, index) in assessment.questions"
              :key="question.id"
              type="button"
              class="index-button"
              :class="{ 'index-button--answered': assessment.answers.has(String(question.id)) }"
              :aria-current="index === assessment.currentIndex ? 'step' : undefined"
              :aria-label="`Pertanyaan ${index + 1}, ${assessment.answers.has(String(question.id)) ? 'sudah dijawab' : 'belum dijawab'}`"
              @click="goToQuestion(index)"
            >
              {{ index + 1 }}
              <span v-if="assessment.answers.has(String(question.id))" class="index-check" aria-hidden="true">✓</span>
            </button>
          </nav>
        </details>

        <div ref="panel" class="question-content">
          <AssessmentQuestion
            :question="assessment.currentQuestion"
            :index="assessment.currentIndex"
            :total="assessment.totalQuestions"
          />
          <AnswerScale
            :key="assessment.currentQuestion.id"
            :question-id="assessment.currentQuestion.id"
            :model-value="currentAnswer"
            :options="assessment.currentQuestion.options"
            @update:model-value="handleAnswer"
          />

          <details v-if="assessment.currentIndex === communicationIndex" class="communication">
            <summary class="disclosure">
              Profil cara komunikasi anak
              <span class="text-xs font-normal text-muted-foreground">{{ communication || 'Opsional' }}</span>
            </summary>
            <div class="flex flex-col gap-3 pb-3">
              <p class="m-0 text-sm text-muted-foreground">Isian ini hanya tersedia selama pengisian.</p>
              <BaseSelect v-model="communication" label="Cara komunikasi" :options="communicationOptions" />
              <BaseInput v-if="communication === 'Kombinasi'" v-model="communicationDetail" label="Rincian kombinasi" />
            </div>
          </details>

          <AssessmentNavigation
            :can-prev="assessment.currentIndex > 0"
            :has-answer="currentAnswer != null"
            :finish-label="assessment.allAnswered ? 'Lihat Ringkasan'
              : assessment.currentIndex === assessment.totalQuestions - 1 ? 'Ke pertanyaan kosong' : undefined"
            @prev="goToQuestion(assessment.currentIndex - 1)"
            @next="goToQuestion(assessment.currentIndex + 1)"
            @submit="showReview"
          />
        </div>
      </div>

      <div v-else-if="phase === 'review'" ref="panel" class="review-content">
        <BaseAlert v-if="actionError" variant="danger" class="mb-4">{{ actionError }}</BaseAlert>
        <AssessmentReview
          :questions="assessment.questions"
          :answers="assessment.answers"
          :is-submitting="assessment.isSubmitting"
          @go-to="editAnswer"
          @submit="handleSubmit"
        />
      </div>
    </section>

    <LoadingState v-else-if="phase === 'done'" message="Memuat hasil asesmen..." />
  </div>
</template>

<style scoped>
.assessment-sheet {
  --sheet-padding: clamp(1rem, 3.5vw, 2.5rem);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  scroll-margin-top: calc(var(--nav-height) + 0.75rem);
}

.sheet-header {
  display: grid;
  grid-template-columns: 1fr minmax(7rem, 45%);
  align-items: center;
  gap: 0.75rem;
  padding: 1rem var(--sheet-padding);
  border-bottom: 1px solid var(--color-border);
}

.question-index {
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  padding: 0 var(--sheet-padding);
}

.disclosure {
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  padding-block: 0.75rem;
}

.disclosure::marker { color: var(--color-primary); }

.index-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
  gap: 0.375rem;
  padding: 0.125rem 0.125rem 1rem;
  max-height: 18rem;
  overflow-y: auto;
}

.index-button {
  position: relative;
  min-height: 44px;
  border: 1px solid var(--color-border-2);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text-2);
  cursor: pointer;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}

.index-button--answered {
  background: var(--color-primary-light);
  border-color: var(--color-primary);
  color: var(--color-primary-hover);
  font-weight: 600;
}

.index-button:hover { border-color: var(--color-primary); }

.index-check {
  position: absolute;
  inset-block-start: 0.125rem;
  inset-inline-end: 0.25rem;
  font-size: 0.625rem;
  line-height: 1;
}

.index-button[aria-current="step"] {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-primary-foreground);
  font-weight: 600;
}

.question-content,
.review-content {
  display: grid;
  gap: clamp(1.125rem, 3vw, 1.75rem);
  min-width: 0;
  padding: var(--sheet-padding);
}

.review-content { max-width: 48rem; margin-inline: auto; }

.communication {
  border-block: 1px solid var(--color-border);
}

.communication .disclosure span {
  margin-inline-start: 0.375rem;
}

@media (min-width: 860px) {
  .sheet-header {
    grid-template-columns: 1fr minmax(15rem, 18rem);
    padding-block: 1.25rem;
  }

  .question-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 14rem;
  }

  .question-index {
    order: 1;
    border-bottom: 0;
    border-left: 1px solid var(--color-border);
    border-end-end-radius: var(--radius-lg);
    padding: 0.75rem 0.875rem 0;
  }
}
</style>
