<script setup lang="ts">
import { useId } from 'vue'
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui'

/**
 * The four answers of a question, each with a round mark that fills when chosen. The score behind an answer is
 * not shown, so the choice does not read as a mark on a test. It is a radio group: the arrow keys move between
 * the answers and a screen reader announces "1 dari 4".
 * Used by the assessment and by the sample question on the home page, so both look the same.
 */
interface Option {
  value: number
  description?: string | null
}

const props = defineProps<{
  options: Option[]
  modelValue?: number | null
  /** The id of the element that holds the question text. */
  labelledby?: string
}>()

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const groupId = useId()

function select(value: unknown) {
  // Only a value that belongs to these options leaves the component.
  const option = props.options.find((item) => item.value === value)
  if (option) emit('update:modelValue', option.value)
}
</script>

<template>
  <RadioGroupRoot
    class="answer-options"
    :model-value="props.modelValue ?? null"
    :aria-labelledby="props.labelledby"
    @update:model-value="select"
  >
    <label
      v-for="option in props.options"
      :key="option.value"
      :for="`${groupId}-${option.value}`"
      class="answer-option"
    >
      <RadioGroupItem
        :id="`${groupId}-${option.value}`"
        :value="option.value"
        :aria-label="option.description || String(option.value)"
        class="answer-mark"
      />
      <!-- A template without descriptions has only its numbers to show. -->
      <span class="answer-text">{{ option.description || option.value }}</span>
    </label>
  </RadioGroupRoot>
</template>

<style scoped>
.answer-options {
  display: grid;
  border: 1px solid var(--color-border-2);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.answer-option {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 0.875rem;
  min-height: 3.5rem;
  padding: 0.875rem;
  cursor: pointer;
  line-height: 1.55;
  color: var(--color-text-2);
}

.answer-option:first-child { border-start-start-radius: inherit; border-start-end-radius: inherit; }
.answer-option:last-child { border-end-start-radius: inherit; border-end-end-radius: inherit; }
.answer-option + .answer-option { border-top: 1px solid var(--color-border); }
.answer-option:hover { background: var(--color-background); }
.answer-option:hover .answer-mark:not([data-state="checked"]) { border-color: var(--color-primary); }

.answer-option:has([data-state="checked"]) {
  background: var(--color-primary-light);
  box-shadow: inset 3px 0 var(--color-primary);
  color: var(--color-text);
}

/* The mark is the control that records the answer: an empty circle, filled when chosen. */
.answer-mark {
  position: relative;
  width: 1.375rem;
  height: 1.375rem;
  margin-top: 0.125rem;
  padding: 0;
  border: 2px solid var(--color-border-2);
  border-radius: 50%;
  background: var(--color-surface);
  cursor: pointer;
  transition: border-color 0.15s ease;
}
.answer-mark::after {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--color-primary);
  transform: scale(0);
  transition: transform 0.15s ease;
}
.answer-mark[data-state="checked"] { border-color: var(--color-primary); }
.answer-mark[data-state="checked"]::after { transform: scale(1); }
.answer-mark:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  .answer-mark, .answer-mark::after { transition: none; }
}
</style>
