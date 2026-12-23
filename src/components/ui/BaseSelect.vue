<script setup lang="ts">
import { computed, useId } from 'vue'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface SelectOption {
  value: string
  label: string
}

interface Props {
  label: string
  modelValue?: string
  options: SelectOption[]
  placeholder?: string
  error?: string | null
  hint?: string
  required?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const id = useId()

// The select component does not accept an empty string as an item value, and forms here use one
// for "Tidak diisi". It is swapped for a stand-in on the way in and back on the way out.
const EMPTY = '__kosong__'
const hasEmptyOption = computed(() => props.options.some((option) => option.value === ''))
const value = computed({
  get: () => props.modelValue ? props.modelValue : hasEmptyOption.value ? EMPTY : undefined,
  set: (next) => emit('update:modelValue', !next || next === EMPTY ? '' : String(next)),
})
</script>

<template>
  <div class="form-field">
    <label :for="id" class="form-label">
      {{ props.label }}
      <span v-if="props.required" class="form-required" aria-hidden="true">*</span>
    </label>
    <Select v-model="value" :disabled="props.disabled" :required="props.required">
      <SelectTrigger
        :id="id"
        class="w-full data-[size=default]:h-12 rounded-[6px] border-input bg-card px-3.5 text-base text-foreground shadow-none"
        :aria-describedby="props.error ? `${id}-error` : props.hint ? `${id}-hint` : undefined"
        :aria-invalid="!!props.error"
      >
        <SelectValue :placeholder="props.placeholder" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          v-for="option in props.options"
          :key="option.value"
          :value="option.value === '' ? EMPTY : option.value"
          class="min-h-11 text-base"
        >
          {{ option.label }}
        </SelectItem>
      </SelectContent>
    </Select>
    <p v-if="props.hint && !props.error" :id="`${id}-hint`" class="form-hint">{{ props.hint }}</p>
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
