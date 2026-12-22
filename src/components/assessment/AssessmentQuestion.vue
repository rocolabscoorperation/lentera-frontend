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
    <div class="flex flex-col gap-2">
      <p class="text-primary m-0 text-sm font-semibold">
        Pertanyaan {{ index + 1 }} dari {{ total }}
      </p>
      <p v-if="question.category" class="text-muted-foreground m-0 text-sm">
        {{ question.category }}
      </p>
      <h2 :id="`assessment-question-${question.id}`" class="text-foreground m-0 text-xl leading-snug font-semibold sm:text-2xl">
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
