<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import { computed, nextTick, ref } from 'vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import type { AssessmentQuestion, AssessmentAnswerInput } from '@/types/assessment/assessment'

interface Props {
  questions: AssessmentQuestion[]
  answers: Map<string, AssessmentAnswerInput>
  isSubmitting: boolean
  /** Index of the question the user just came back from editing; its section opens first. */
  focusIndex?: number
}

const props = defineProps<Props>()
const emit = defineEmits<{
  goTo: [index: number]
  submit: []
}>()

const items = computed(() => props.questions.map((question, index) => {
  const answer = props.answers.get(String(question.id))?.answer
  return { question, index, selected: question.options.find((option) => option.value === answer) }
}))
const unansweredCount = computed(() => items.value.filter(({ selected }) => !selected).length)

// The same sections the assessment is filled in: consecutive questions of one category, in template order.
// Questions are numbered from 1 inside each section, and `index` still points at the question to edit.
const sections = computed(() => {
  const groups: { category: string; items: typeof items.value }[] = []
  for (const item of items.value) {
    const category = item.question.category?.trim() || 'Pertanyaan lain'
    const last = groups.at(-1)
    if (last?.category === category) last.items.push(item)
    else groups.push({ category, items: [item] })
  }
  return groups.map((group) => ({ ...group, answered: group.items.filter(({ selected }) => selected).length }))
})

// One section is open at a time, so the summary stays short; the list of sections is the navigation between them.
// It opens on the section just edited, else on the first one with an unanswered question, else on the first.
function initialSection() {
  const edited = sections.value.findIndex((section) => section.items.some(({ index }) => index === props.focusIndex))
  if (edited !== -1) return edited
  return Math.max(0, sections.value.findIndex((section) => section.answered < section.items.length))
}
const open = ref<number | null>(initialSection())
const allOpen = ref(false)
const isOpen = (sectionIndex: number) => allOpen.value || open.value === sectionIndex

function toggle(sectionIndex: number) {
  if (allOpen.value) {
    // From "all open", a click on one section returns to that section alone.
    allOpen.value = false
    open.value = sectionIndex
    return
  }
  open.value = open.value === sectionIndex ? null : sectionIndex
}

async function goToSection(sectionIndex: number) {
  allOpen.value = false
  open.value = sectionIndex
  await nextTick()
  const head = document.getElementById(`review-section-button-${sectionIndex}`)
  head?.focus({ preventScroll: true })
  head?.scrollIntoView({ block: 'start', behavior: 'auto' })
}
</script>

<template>
  <div class="grid gap-6">
    <div>
      <p class="eyebrow">Sebelum mengirim</p>
      <h2 tabindex="-1">Ringkasan jawaban</h2>
      <p class="mt-2 mb-0 text-muted-foreground">
        Jawaban dikelompokkan per bagian. Buka satu bagian untuk memeriksa jawabannya sebelum mengirim.
      </p>
    </div>

    <BaseAlert v-if="unansweredCount > 0" variant="warning">
      {{ unansweredCount }} pertanyaan perlu dijawab sebelum mengirim.
    </BaseAlert>

    <div class="review-tools">
      <p class="m-0 text-sm text-muted-foreground">{{ sections.length }} bagian · {{ questions.length }} pertanyaan</p>
      <button type="button" class="review-all" :aria-pressed="allOpen" @click="allOpen = !allOpen">
        {{ allOpen ? 'Tutup semua bagian' : 'Buka semua bagian' }}
      </button>
    </div>

    <div class="review-sections">
      <section
        v-for="(section, sectionIndex) in sections"
        :key="section.category"
        class="review-section"
        :class="{ 'is-open': isOpen(sectionIndex) }"
      >
        <h3 class="review-section-title">
          <button
            :id="`review-section-button-${sectionIndex}`"
            type="button"
            class="review-section-button"
            :aria-expanded="isOpen(sectionIndex)"
            :aria-controls="`review-section-panel-${sectionIndex}`"
            @click="toggle(sectionIndex)"
          >
            <span class="review-section-number">{{ sectionIndex + 1 }}</span>
            <span class="review-section-name">{{ section.category }}</span>
            <span class="review-section-count" :class="{ 'is-incomplete': section.answered < section.items.length }">
              {{ section.answered }}/{{ section.items.length }}
              <span class="visually-hidden">pertanyaan terjawab</span>
            </span>
            <span class="review-chevron" aria-hidden="true" />
          </button>
        </h3>

        <div
          v-show="isOpen(sectionIndex)"
          :id="`review-section-panel-${sectionIndex}`"
          class="review-panel"
          role="region"
          :aria-labelledby="`review-section-button-${sectionIndex}`"
        >
          <ol class="review-list" role="list">
            <li v-for="({ question, selected, index }, order) in section.items" :key="question.id" class="review-item">
              <span class="review-number" aria-hidden="true">{{ order + 1 }}</span>
              <div>
                <p class="mb-1 text-sm font-medium">{{ question.questionText }}</p>
                <p class="m-0 text-sm text-muted-foreground" :class="{ 'review-missing': !selected }">
                  <template v-if="selected">
                    <strong>{{ selected.value }}</strong>
                    {{ selected.description }}
                  </template>
                  <template v-else>
                    {{ question.optionsSource === 'invalid' ? 'Pilihan jawaban tidak dapat ditampilkan' : 'Belum dijawab' }}
                  </template>
                </p>
              </div>
              <BaseButton
                variant="ghost"
                size="sm"
                :aria-label="`Ubah jawaban ${section.category} nomor ${order + 1}`"
                :disabled="props.isSubmitting"
                class="review-edit"
                @click="emit('goTo', index)"
              >
                Ubah
              </BaseButton>
            </li>
          </ol>

          <!-- Move to the neighbouring section without scrolling back to the list -->
          <div v-if="!allOpen" class="review-step">
            <button v-if="sectionIndex > 0" type="button" class="review-step-link" @click="goToSection(sectionIndex - 1)">
              ← {{ sections[sectionIndex - 1].category }}
            </button>
            <button
              v-if="sectionIndex < sections.length - 1"
              type="button"
              class="review-step-link review-step-link--next"
              @click="goToSection(sectionIndex + 1)"
            >
              {{ sections[sectionIndex + 1].category }} →
            </button>
          </div>
        </div>
      </section>
    </div>

    <BaseButton
      variant="primary"
      size="lg"
      class="justify-self-end"
      :loading="props.isSubmitting"
      :disabled="unansweredCount > 0"
      @click="emit('submit')"
    >
      Kirim asesmen
    </BaseButton>
  </div>
</template>

<style scoped>
.review-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; }
.review-all { min-height: 44px; padding: 0; border: 0; background: none; font: inherit; font-size: 0.9375rem; font-weight: 600; color: var(--color-primary); cursor: pointer; }
.review-all:hover { text-decoration: underline; text-underline-offset: 0.25em; }

/* The sections are a list of lined rows; the open one carries the accent edge of a card with a status. */
.review-sections { border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }
.review-section { border-left: 3px solid transparent; transition: border-color 0.35s ease; }
.review-section + .review-section { border-top: 1px solid var(--color-border); }
.review-section.is-open { border-left-color: var(--color-primary); }

.review-section-title { margin: 0; font-size: 1rem; }
.review-section-button {
  display: grid;
  grid-template-columns: 1.5rem minmax(0, 1fr) auto 1rem;
  align-items: baseline;
  gap: 0.625rem;
  width: 100%;
  min-height: 56px;
  padding: 0.875rem 1rem;
  border: 0;
  background: var(--color-surface);
  font: inherit;
  font-weight: 650;
  color: var(--color-text);
  text-align: left;
  cursor: pointer;
  scroll-margin-top: calc(var(--nav-height) + 0.75rem);
  transition: background-color 0.2s ease;
}
.review-section-button:hover { background: var(--color-background); }
.review-section-button:focus-visible { outline-offset: -2px; }
.is-open > .review-section-title .review-section-button { color: var(--color-primary); }
.review-section-number { color: var(--color-muted); font-variant-numeric: tabular-nums; }
.review-section-count { font-size: 0.875rem; font-weight: 600; color: var(--color-muted); font-variant-numeric: tabular-nums; }
.review-section-count.is-incomplete { color: var(--color-warning); font-weight: 700; }
.review-chevron { align-self: center; width: 0.5rem; height: 0.5rem; border-right: 2px solid var(--color-muted); border-bottom: 2px solid var(--color-muted); transform: translateY(-2px) rotate(45deg); transition: transform 0.25s ease; }
.is-open .review-chevron { transform: translateY(2px) rotate(-135deg); }

.review-panel { padding: 0 1rem 1rem; animation: rise 0.35s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
.review-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--color-border); }

.review-item {
  display: grid;
  grid-template-columns: 1.25rem minmax(0, 1fr) auto;
  align-items: start;
  gap: 0.625rem;
  padding-block: 0.875rem;
}

.review-item + .review-item { border-top: 1px solid var(--color-border); }
.review-number { font-size: 0.875rem; font-weight: 700; color: var(--color-muted); font-variant-numeric: tabular-nums; }
.review-missing { color: var(--color-warning); font-weight: 600; }

.review-edit {
  min-height: 44px;
  padding-inline: 0.625rem;
}

.review-step { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.25rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--color-border); }
.review-step-link { min-height: 44px; padding: 0; border: 0; background: none; font: inherit; font-size: 0.9375rem; font-weight: 600; color: var(--color-primary); text-align: left; cursor: pointer; }
.review-step-link:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.review-step-link--next { margin-left: auto; text-align: right; }

@media (prefers-reduced-motion: reduce) {
  .review-panel { animation: none; }
  .review-chevron, .review-section { transition: none; }
}
</style>
