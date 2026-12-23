<script setup lang="ts">
import { useId } from 'vue'
import { Input } from '@/components/ui/input'

interface Props {
  label: string
  modelValue?: string
  type?: string
  placeholder?: string
  error?: string | null
  hint?: string
  required?: boolean
  disabled?: boolean
  autocomplete?: string
  max?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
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
    <Input
      :id="id"
      :type="props.type"
      :model-value="props.modelValue"
      :placeholder="props.placeholder"
      :required="props.required"
      :disabled="props.disabled"
      :autocomplete="props.autocomplete"
      :max="props.max"
      class="h-12 rounded-[6px] border-input bg-card px-3.5 text-base md:text-base shadow-none"
      :aria-describedby="props.error ? `${id}-error` : props.hint ? `${id}-hint` : undefined"
      :aria-invalid="!!props.error"
      @update:model-value="emit('update:modelValue', String($event))"
    />
    <p v-if="props.hint && !props.error" :id="`${id}-hint`" class="form-hint">
      {{ props.hint }}
    </p>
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
