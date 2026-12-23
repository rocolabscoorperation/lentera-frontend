<script setup lang="ts">
import { useId } from 'vue'
import { Textarea } from '@/components/ui/textarea'

interface Props {
  label: string
  modelValue?: string
  placeholder?: string
  rows?: number
  error?: string | null
  hint?: string
  required?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  rows: 4,
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const id = useId()
</script>

<template>
  <div class="form-field">
    <label :for="id" class="form-label">
      {{ props.label }}
      <span v-if="props.required" class="form-required" aria-hidden="true">*</span>
    </label>
    <Textarea
      :id="id"
      :model-value="props.modelValue"
      :placeholder="props.placeholder"
      :rows="props.rows"
      :required="props.required"
      :disabled="props.disabled"
      class="rounded-[6px] border-input bg-card px-3.5 py-2.5 text-base md:text-base shadow-none"
      :aria-describedby="props.error ? `${id}-error` : undefined"
      :aria-invalid="!!props.error"
      @update:model-value="emit('update:modelValue', String($event))"
    />
    <p v-if="props.hint && !props.error" class="form-hint">{{ props.hint }}</p>
    <p v-if="props.error" :id="`${id}-error`" class="form-error" role="alert">
      {{ props.error }}
    </p>
  </div>
</template>

<style scoped>
.form-field { display: flex; flex-direction: column; gap: 0.375rem; }
.form-label { font-size: 0.9375rem; font-weight: 600; color: var(--color-text-2); }
.form-required { color: var(--color-danger); margin-left: 2px; }
.form-hint { font-size: 0.875rem; color: var(--color-muted); margin: 0; }
.form-error { font-size: 0.875rem; color: var(--color-danger); margin: 0; }
</style>
