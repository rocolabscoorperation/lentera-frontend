<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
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
const editingReview = ref(false)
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
    editingReview.value = false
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

function showReview() {
  if (assessment.allAnswered) phase.value = 'review'
}

function editAnswer(index: number) {
  editingReview.value = true
  assessment.navigateTo(index)
  phase.value = 'questions'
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
  <div class="mx-auto flex max-w-[680px] flex-col gap-6 px-4 py-6 pb-12">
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

    <div v-else-if="phase === 'questions' && assessment.currentQuestion" class="flex flex-col gap-5">
      <AssessmentProgress :answered="assessment.answeredCount" :total="assessment.totalQuestions" />

      <BaseCard v-if="assessment.currentIndex === communicationIndex" padding="md">
        <div class="flex flex-col gap-3">
          <h2 class="text-lg">Profil cara komunikasi anak</h2>
          <p class="m-0 text-sm text-muted-foreground">Isian pendukung ini opsional dan hanya tersedia selama pengisian.</p>
          <BaseSelect v-model="communication" label="Cara komunikasi" :options="communicationOptions" />
          <BaseInput v-if="communication === 'Kombinasi'" v-model="communicationDetail" label="Rincian kombinasi" />
        </div>
      </BaseCard>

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
      <AssessmentNavigation
        :can-prev="assessment.currentIndex > 0"
        :is-last="editingReview || assessment.currentIndex === assessment.totalQuestions - 1"
        :has-answer="currentAnswer != null"
        @prev="assessment.navigateTo(assessment.currentIndex - 1)"
        @next="assessment.navigateTo(assessment.currentIndex + 1)"
        @submit="showReview"
      />
    </div>

    <div v-else-if="phase === 'review'">
      <BaseAlert v-if="actionError" variant="danger" class="mb-4">{{ actionError }}</BaseAlert>
      <AssessmentReview
        :questions="assessment.questions"
        :answers="assessment.answers"
        :is-submitting="assessment.isSubmitting"
        @go-to="editAnswer"
        @submit="handleSubmit"
      />
    </div>

    <LoadingState v-else-if="phase === 'done'" message="Memuat hasil asesmen..." />
  </div>
</template>
