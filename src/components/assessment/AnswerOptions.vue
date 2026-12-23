<script setup lang="ts">
import { useId } from 'vue'
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui'

/**
 * The four answers of a question. The score in its box is the control itself: there is no separate radio button.
 * It remains a radio group, so the arrow keys move between the answers and a screen reader announces "1 dari 4".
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
        :aria-label="[option.value, option.description].filter(Boolean).join(' ')"
        class="answer-score number"
      >
        {{ option.value }}
      </RadioGroupItem>
      <span class="answer-text">{{ option.description }}</span>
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
.answer-option:hover .answer-score:not([data-state="checked"]) { border-color: var(--color-primary); color: var(--color-primary); }

.answer-option:has([data-state="checked"]) {
  background: var(--color-primary-light);
  box-shadow: inset 3px 0 var(--color-primary);
  color: var(--color-text);
}

/* The score is the answer that gets recorded and the control that records it. */
.answer-score {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 1.5px solid var(--color-border-2);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: 1rem;
  font-weight: 750;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.answer-score[data-state="checked"] {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-primary-foreground);
}
.answer-score:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
.answer-text { padding-top: 0.1875rem; }

@media (prefers-reduced-motion: reduce) {
  .answer-score { transition: none; }
}
</style>
