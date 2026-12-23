<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router'
import AssessmentQuestion from '@/components/assessment/AssessmentQuestion.vue'
import AssessmentProgress from '@/components/assessment/AssessmentProgress.vue'
import AssessmentNavigation from '@/components/assessment/AssessmentNavigation.vue'
import AssessmentReview from '@/components/assessment/AssessmentReview.vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import { useAssessmentStore } from '@/stores/assessment/assessment'
import { getAssessments, getAttempt, isValidAnswer, startAttempt } from '@/services/assessment/assessments'
import { getChild } from '@/services/profile/children'
import { getResults } from '@/services/result/results'
import { formatDateTime } from '@/utils/date'
import type { AssessmentQuestion as Question, AssessmentTemplate } from '@/types/assessment/assessment'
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
const reloadingOptions = ref(false)
const optionsError = ref('')
const sectionStart = ref<number>()
const startedSections = new Set<number>()
const fillingSkipped = ref(false)
// The question last opened from the summary, so the summary reopens on its section.
const editedIndex = ref<number>()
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
function answeredValue(question: Question) {
  const value = assessment.getAnswer(question.id)
  return isValidAnswer(question, value) ? value : undefined
}
const currentAnswer = computed(() => assessment.currentQuestion ? answeredValue(assessment.currentQuestion) : undefined)
const childName = computed(() => String(assessment.selectedChild?.id) === route.query.childId
  ? assessment.selectedChild?.name
  : undefined)
const sections = computed(() => {
  const items: { category: string; start: number; count: number }[] = []
  assessment.questions.forEach((question, index) => {
    const category = question.category?.trim()
    if (!category) return
    const previous = items.at(-1)
    if (previous?.category === category && previous.start + previous.count === index) {
      previous.count++
    } else {
      items.push({ category, start: index, count: 1 })
    }
  })
  return items
})
const sectionIntro = computed(() => sections.value.find(({ start }) => start === sectionStart.value))
const sectionDescriptions: Record<string, string> = {
  'kemampuan komunikasi dan interaksi sosial':
    'Ingat bagaimana anak memakai kata, gerakan, atau alat bantu untuk meminta sesuatu dan berinteraksi dengan orang lain.',
  'regulasi emosi':
    'Ingat bagaimana anak menunjukkan perasaannya, menghadapi perubahan, dan kembali tenang saat kecewa.',
  'kemandirian (activities of daily living/adl)':
    'Pikirkan kegiatan yang biasa anak lakukan, seperti makan, minum, menggunakan toilet, dan mandi.',
  'kesiapan akademik':
    'Pikirkan bagaimana anak mengenali huruf atau angka, mengikuti instruksi, dan menyelesaikan tugas sederhana.',
  'persepsi sensorik dan kemampuan motorik':
    'Ingat respons anak terhadap suara, cahaya, atau tekstur, serta bagaimana ia bergerak dan menggunakan tangannya.',
}
const nextQuestionIndex = computed(() => {
  if (!fillingSkipped.value && assessment.currentIndex < assessment.totalQuestions - 1) {
    return assessment.currentIndex + 1
  }
  const skippedIndex = assessment.questions.findIndex((question, index) =>
    index !== assessment.currentIndex && answeredValue(question) == null,
  )
  return skippedIndex === -1 ? assessment.currentIndex : skippedIndex
})
const nextLabel = computed(() => {
  if (assessment.allAnswered || nextQuestionIndex.value === assessment.currentIndex) return 'Periksa jawaban'
  if (fillingSkipped.value || nextQuestionIndex.value < assessment.currentIndex) return 'Lengkapi yang terlewat'
  return currentAnswer.value == null ? 'Lewati sementara' : 'Lanjut'
})

const isFilling = () => phase.value === 'questions' || phase.value === 'review'
function confirmLeave() {
  if (assessment.isSubmitting) return false
  return !isFilling() || window.confirm('Jawaban yang belum dikirim akan hilang. Tinggalkan asesmen?')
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
    sectionStart.value = undefined
    startedSections.clear()
    editedIndex.value = undefined
    fillingSkipped.value = false
    reloadingOptions.value = false
    optionsError.value = ''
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
        throw new Error('Tautan asesmen tidak lengkap atau tidak valid. Silakan pilih anak dan asesmen kembali.')
      }
      if (attemptId === undefined) {
        const [child, templates] = await Promise.all([getChild(childId), getAssessments()])
        if (!current) return
        template.value = templates.find((item) => String(item.id) === assessmentId) ?? null
        if (!template.value) throw new Error('Asesmen tidak tersedia.')
        assessment.setSelectedChild(child)
        return
      }

      const detail = await getAttempt(attemptId)
      if (!current) return
      if (String(detail.attempt?.id) !== attemptId || String(detail.attempt?.childId) !== childId ||
          String(detail.attempt?.assessmentId) !== assessmentId) {
        throw new Error('Sesi asesmen tidak sesuai dengan anak atau asesmen yang dipilih.')
      }
      if (detail.attempt.status === 'completed') {
        const results = await getResults()
        if (!current) return
        const result = results.find((item) => String(item.attemptId) === attemptId)
        if (!isEntityId(result?.id)) throw new Error('Asesmen sudah selesai, tetapi hasilnya belum tersedia.')
        await router.replace({ name: 'result-detail', params: { id: result.id } })
        return
      }
      if (detail.attempt.status !== 'in_progress') throw new Error('Sesi asesmen ini tidak dapat dilanjutkan.')
      assessment.loadAttempt(detail)
      phase.value = assessment.allAnswered ? 'review' : 'questions'
      if (phase.value === 'questions') openSectionIntro(assessment.currentIndex)
      if (String(assessment.selectedChild?.id) !== childId) {
        // Profil anak melengkapi tampilan. Gangguan layanan profil tidak menghalangi attempt yang sudah dimuat.
        void getChild(childId).then((child) => {
          if (current) assessment.setSelectedChild(child)
        }).catch(() => {})
      }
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
    if (!isEntityId(started?.id)) throw new Error('Asesmen belum dapat dimulai. Silakan coba lagi.')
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

async function handleReloadOptions() {
  const activeAttempt = assessment.attempt
  if (!activeAttempt || reloadingOptions.value) return
  reloadingOptions.value = true
  optionsError.value = ''
  try {
    await assessment.reloadQuestions()
  } catch (error) {
    if (assessment.attempt === activeAttempt) {
      optionsError.value = (error as ApiError).message || 'Pilihan gagal dimuat ulang. Silakan coba lagi.'
    }
  } finally {
    if (assessment.attempt === activeAttempt) reloadingOptions.value = false
  }
}

async function focusPanel() {
  await nextTick()
  panel.value?.querySelector('h2')?.focus({ preventScroll: true })
  sheet.value?.scrollIntoView({ block: 'start' })
}

function goToQuestion(index: number) {
  optionsError.value = ''
  sectionStart.value = undefined
  assessment.navigateTo(index)
  void focusPanel()
}

function previousQuestion() {
  if (assessment.currentIndex === communicationIndex.value) {
    sectionStart.value = assessment.currentIndex
    void focusPanel()
    return
  }
  goToQuestion(assessment.currentIndex - 1)
}

function openSectionIntro(index: number) {
  if (startedSections.has(index) || !sections.value.some(({ start }) => start === index)) return false
  sectionStart.value = index
  void focusPanel()
  return true
}

function beginSection(index: number) {
  startedSections.add(index)
  goToQuestion(index)
}

function advance() {
  if (!assessment.allAnswered) {
    const nextIndex = nextQuestionIndex.value
    if (nextIndex < assessment.currentIndex) fillingSkipped.value = true
    if (!fillingSkipped.value && openSectionIntro(nextIndex)) return
    goToQuestion(nextIndex)
    return
  }

  phase.value = 'review'
  void focusPanel()
}

function editAnswer(index: number) {
  editedIndex.value = index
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
  <div class="mx-auto px-5 pt-8 pb-16 sm:pt-10"
    :class="isFilling() ? 'max-w-[820px]' : 'max-w-[680px]'">
    <LoadingState v-if="loading" message="Memuat asesmen…" />
    <div v-else-if="loadError" class="grid gap-4">
      <ErrorState :message="loadError" @retry="reload++" />
      <RouterLink class="text-link" :to="{ name: 'assessment' }">← Kembali ke pilihan asesmen</RouterLink>
    </div>

    <section v-else-if="phase === 'intro' && template" class="flex flex-col gap-5">
      <RouterLink class="back-link self-start" :to="{ name: 'assessment' }">← Pilih anak atau asesmen lain</RouterLink>
      <header class="rise">
        <p class="eyebrow">Asesmen<template v-if="template.version"> · Versi {{ template.version }}</template></p>
        <h1 class="mb-3">{{ template.name ?? 'Asesmen' }}</h1>
        <p v-if="template.description" class="lede whitespace-pre-line">{{ template.description }}</p>
      </header>
      <dl class="intro-facts rise" style="--i: 1">
        <div><dt>Anak yang mengikuti asesmen</dt><dd>{{ childName ?? '—' }}</dd></div>
      </dl>
      <p class="note note--muted rise" style="--i: 2">
        Anda dapat melewati pertanyaan dan kembali mengisinya sebelum mengirim. Jawaban yang belum dikirim akan hilang apabila halaman ditutup.
      </p>
      <BaseAlert v-if="cooldownUntil" variant="warning">
        Anda dapat mencoba kembali pada {{ formatDateTime(cooldownUntil) }}.
      </BaseAlert>
      <BaseAlert v-if="actionError" variant="danger">{{ actionError }}</BaseAlert>
      <BaseButton variant="primary" size="lg" full :loading="starting" @click="handleStart">
        {{ cooldownUntil || actionError ? 'Coba lagi' : 'Mulai asesmen' }}
      </BaseButton>
    </section>

    <section v-else-if="isFilling()" ref="sheet" class="assessment-sheet" aria-labelledby="assessment-title">
      <header class="sheet-header">
        <div class="min-w-0">
          <h1 id="assessment-title" class="text-xl sm:text-2xl">Asesmen</h1>
          <p v-if="childName" class="mt-0.5 mb-0 text-sm break-words text-muted-foreground">{{ childName }}</p>
        </div>
        <AssessmentProgress :answered="assessment.answeredCount" :total="assessment.totalQuestions" />
      </header>


      <div v-if="sectionIntro" ref="panel" class="section-intro">
        <div>
          <p class="eyebrow">
            Bagian {{ sections.indexOf(sectionIntro) + 1 }} dari {{ sections.length }} · {{ sectionIntro.count }} pertanyaan
          </p>
          <h2 tabindex="-1">{{ sectionIntro.category }}</h2>
          <p class="mt-2 mb-0 text-muted-foreground">
            {{ sectionDescriptions[sectionIntro.category.toLowerCase()] ?? 'Pilih jawaban yang paling sesuai dengan kondisi anak saat ini.' }}
          </p>
        </div>
        <section v-if="sectionIntro.start === communicationIndex" class="communication">
          <div>
            <h3 class="text-base">Profil cara komunikasi anak <span class="text-sm font-normal text-muted-foreground">(opsional)</span></h3>
            <p class="mt-1 mb-0 text-sm text-muted-foreground">
              Informasi pendukung untuk menentukan dukungan komunikasi di kelas. Isian ini hanya tersedia selama pengisian asesmen.
            </p>
          </div>
          <BaseSelect v-model="communication" label="Cara komunikasi" :options="communicationOptions" />
          <BaseInput v-if="communication === 'Kombinasi'" v-model="communicationDetail" label="Rincian kombinasi" />
        </section>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <BaseButton
            v-if="sectionIntro.start > 0"
            variant="ghost"
            @click="goToQuestion(sectionIntro.start - 1)"
          >
            Kembali
          </BaseButton>
          <BaseButton class="ms-auto" @click="beginSection(sectionIntro.start)">
            Mulai bagian
          </BaseButton>
        </div>
      </div>

      <div v-else-if="phase === 'questions' && assessment.currentQuestion" ref="panel" class="question-content">
        <BaseAlert v-if="optionsError" variant="danger">{{ optionsError }}</BaseAlert>
        <AssessmentQuestion
          :key="assessment.currentQuestion.id"
          :question="assessment.currentQuestion"
          :index="assessment.currentIndex"
          :total="assessment.totalQuestions"
          :model-value="currentAnswer"
          :reloading="reloadingOptions"
          @update:model-value="handleAnswer"
          @reload="handleReloadOptions"
        />

        <div class="grid gap-2">
          <p v-if="currentAnswer == null" class="m-0 text-sm text-muted-foreground">
            Belum pernah mengamati perilaku ini? Amati terlebih dahulu atau tanyakan kepada guru atau terapis anak.
          </p>
          <AssessmentNavigation
            :can-prev="!reloadingOptions && (assessment.currentIndex > 0 || assessment.currentIndex === communicationIndex)"
            :can-next="!reloadingOptions && (assessment.allAnswered || nextQuestionIndex !== assessment.currentIndex)"
            :has-answer="currentAnswer != null"
            :next-label="nextLabel"
            @prev="previousQuestion"
            @next="advance"
          />
        </div>
      </div>

      <div v-else-if="phase === 'review'" ref="panel" class="review-content">
        <BaseAlert v-if="actionError" variant="danger" class="mb-4">{{ actionError }}</BaseAlert>
        <AssessmentReview
          :questions="assessment.questions"
          :answers="assessment.answers"
          :is-submitting="assessment.isSubmitting"
          :focus-index="editedIndex"
          @go-to="editAnswer"
          @submit="handleSubmit"
        />
      </div>
    </section>

    <LoadingState v-else-if="phase === 'done'" message="Memuat hasil asesmen…" />
  </div>
</template>

<style scoped>
.assessment-sheet {
  --sheet-padding: clamp(1rem, 3.5vw, 2.5rem);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  scroll-margin-top: calc(var(--nav-height) + 0.75rem);
}

.intro-facts { margin: 0; border-block: 1px solid var(--color-border); }
.intro-facts div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.25rem 1.5rem; padding: 0.875rem 0; }
.intro-facts dt { color: var(--color-muted); }
.intro-facts dd { margin: 0; font-weight: 650; }

/* Each question and section intro fades up as it replaces the previous one. */
.question-content, .section-intro, .review-content { animation: rise 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both; }


@media (prefers-reduced-motion: reduce) {
  .question-content, .section-intro, .review-content { animation: none; }
}

.sheet-header {
  display: grid;
  grid-template-columns: 1fr minmax(7rem, 45%);
  align-items: center;
  gap: 0.75rem;
  padding: 1rem var(--sheet-padding);
  border-bottom: 1px solid var(--color-border);
}

.question-content,
.section-intro,
.review-content {
  display: grid;
  gap: clamp(1.125rem, 3vw, 1.75rem);
  min-width: 0;
  padding: var(--sheet-padding);
}

.section-intro,
.review-content { max-width: 48rem; margin-inline: auto; }

.communication {
  display: grid;
  gap: 0.75rem;
  border-top: 1px solid var(--color-border);
  padding-top: 1rem;
}

@media (min-width: 860px) {
  .sheet-header {
    grid-template-columns: 1fr minmax(15rem, 18rem);
    padding-block: 1.25rem;
  }
}
</style>
