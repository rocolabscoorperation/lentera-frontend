<script setup lang="ts">
import { computed, useId } from 'vue'
import type { AssessmentOption } from '@/types/assessment/assessment'
import type { EntityId } from '@/types/common'

const props = defineProps<{
  questionId: EntityId
  options?: AssessmentOption[] | null
  modelValue?: number | null
}>()
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const groupId = useId()
const options = computed(() => [...(props.options ?? [])].sort((a, b) => a.value - b.value))
</script>

<template>
  <fieldset class="min-w-0 border-0 p-0" :aria-labelledby="`assessment-question-${props.questionId}`">
    <legend class="mb-2 text-sm font-semibold">Pilih satu jawaban yang paling sesuai dengan kondisi anak saat ini</legend>
    <div class="answer-options">
      <label v-for="option in options" :key="option.value" class="answer-option">
        <input
          type="radio"
          :name="groupId"
          :value="option.value"
          :checked="props.modelValue === option.value"
          class="mt-1 size-4 accent-primary"
          @change="emit('update:modelValue', option.value)"
        />
        <span>
          <span class="answer-score">{{ option.value }}</span> {{ option.description }}
        </span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.answer-options {
  border: 1px solid var(--color-border-2);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.answer-option {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 0.75rem;
  padding: 0.75rem;
  min-height: 3.25rem;
  cursor: pointer;
  font-size: 1rem;
  line-height: 1.55;
  color: var(--color-text-2);
}

.answer-option + .answer-option { border-top: 1px solid var(--color-border); }
.answer-option:hover { background: var(--color-background); }

.answer-option:has(input:checked) {
  background: var(--color-primary-light);
  box-shadow: inset 3px 0 var(--color-primary);
  color: var(--color-text);
}

.answer-option:has(input:focus-visible) {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.answer-score {
  margin-inline-end: 0.25rem;
  color: var(--color-muted);
  font-size: 0.875rem;
  font-weight: 600;
}
</style>
