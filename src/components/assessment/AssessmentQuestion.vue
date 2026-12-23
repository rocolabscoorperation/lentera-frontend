<script setup lang="ts">
import AnswerScale from '@/components/assessment/AnswerScale.vue'
import type { AssessmentQuestion } from '@/types/assessment/assessment'

interface Props {
  question: AssessmentQuestion
  index: number
  total: number
  modelValue?: number | null
  reloading?: boolean
}

defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: number]
  reload: []
}>()
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="grid gap-2.5">
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
        <span class="font-semibold text-primary">Pertanyaan {{ index + 1 }} dari {{ total }}</span>
        <span v-if="question.category" class="text-muted-foreground">{{ question.category }}</span>
      </div>
      <h2 :id="`assessment-question-${question.id}`" tabindex="-1" class="question-text">
        {{ question.questionText ?? '—' }}
      </h2>
    </div>

    <AnswerScale
      :question="question"
      :model-value="modelValue"
      :reloading="reloading"
      @update:model-value="emit('update:modelValue', $event)"
      @reload="emit('reload')"
    />
  </div>
</template>

<style scoped>
.question-text {
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  font-weight: 650;
  line-height: 1.35;
  text-wrap: pretty;
}
</style>
