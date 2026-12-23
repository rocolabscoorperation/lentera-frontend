<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import { computed } from 'vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import type { AssessmentQuestion, AssessmentAnswerInput } from '@/types/assessment/assessment'

interface Props {
  questions: AssessmentQuestion[]
  answers: Map<string, AssessmentAnswerInput>
  isSubmitting: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  goTo: [index: number]
  submit: []
}>()

const items = computed(() => props.questions.map((question) => {
  const answer = props.answers.get(String(question.id))?.answer
  return { question, selected: question.options.find((option) => option.value === answer) }
}))
const unansweredCount = computed(() => items.value.filter(({ selected }) => !selected).length)
</script>

<template>
  <div class="grid gap-4">
    <div>
      <h2 tabindex="-1">Ringkasan Jawaban</h2>
      <p class="mt-1 mb-0 text-sm text-muted-foreground">Periksa kembali jawaban Anda sebelum mengirim.</p>
    </div>

    <BaseAlert v-if="unansweredCount > 0" variant="warning">
      {{ unansweredCount }} pertanyaan perlu dijawab sebelum mengirim.
    </BaseAlert>

    <ol class="review-list" role="list">
      <li v-for="({ question, selected }, index) in items" :key="question.id" class="review-item">
        <span class="text-sm font-semibold text-primary" aria-hidden="true">{{ index + 1 }}</span>
        <div>
          <p class="mb-1 text-sm font-medium">{{ question.questionText }}</p>
          <p class="m-0 text-sm text-muted-foreground">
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
          :aria-label="`Edit jawaban ${index + 1}`"
          :disabled="props.isSubmitting"
          class="review-edit"
          @click="emit('goTo', index)"
        >
          Edit
        </BaseButton>
      </li>
    </ol>

    <BaseButton
      variant="primary"
      size="lg"
      class="justify-self-end"
      :loading="props.isSubmitting"
      :disabled="unansweredCount > 0"
      @click="emit('submit')"
    >
      Kirim Asesmen
    </BaseButton>
  </div>
</template>

<style scoped>
.review-list {
  border-block: 1px solid var(--color-border);
  list-style: none;
}

.review-item {
  display: grid;
  grid-template-columns: 1.25rem minmax(0, 1fr) auto;
  align-items: start;
  gap: 0.625rem;
  padding-block: 0.875rem;
}

.review-item + .review-item { border-top: 1px solid var(--color-border); }

.review-edit {
  min-height: 44px;
  padding-inline: 0.625rem;
}
</style>
