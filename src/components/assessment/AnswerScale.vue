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
  <fieldset class="flex min-w-0 flex-col gap-2 border-0 p-0" :aria-labelledby="`assessment-question-${props.questionId}`">
    <legend class="sr-only">Pilih satu jawaban</legend>
    <label
      v-for="option in options"
      :key="option.value"
      class="flex min-h-11 cursor-pointer items-start gap-3 rounded-md border p-3 text-foreground hover:border-primary focus-within:outline-2 focus-within:outline-primary"
      :class="props.modelValue === option.value ? 'border-primary bg-accent' : 'border-input'"
    >
      <input
        type="radio"
        :name="groupId"
        :value="option.value"
        :checked="props.modelValue === option.value"
        class="mt-1 shrink-0 accent-primary"
        @change="emit('update:modelValue', option.value)"
      />
      <span><strong>{{ option.value }}</strong> {{ option.description }}</span>
    </label>
  </fieldset>
</template>
