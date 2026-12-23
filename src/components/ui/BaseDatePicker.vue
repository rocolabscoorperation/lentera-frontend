<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { CalendarDate, parseDate, type DateValue } from '@internationalized/date'
import { CalendarDays } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

/** A date field. The value is the date as `YYYY-MM-DD`, or an empty string when none is chosen. */
interface Props {
  label: string
  modelValue?: string
  /** The latest date that can be chosen, as `YYYY-MM-DD`. */
  max?: string
  placeholder?: string
  error?: string | null
  hint?: string
  required?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Pilih tanggal',
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const id = useId()
const open = ref(false)

function toDate(text?: string): CalendarDate | undefined {
  if (!text) return undefined
  try { return parseDate(text.slice(0, 10)) } catch { return undefined }
}

const date = computed(() => toDate(props.modelValue))
const latest = computed(() => toDate(props.max))
// The year list reaches back a century from the latest date, enough for a parent's birth date.
const earliest = computed(() => latest.value?.subtract({ years: 100 }))
const text = computed(() => date.value
  ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(date.value.year, date.value.month - 1, date.value.day)))
  : '')

function choose(next: DateValue | undefined) {
  emit('update:modelValue', next ? next.toString().slice(0, 10) : '')
  if (next) open.value = false
}

function clear() {
  emit('update:modelValue', '')
  open.value = false
}
</script>

<template>
  <div class="form-field">
    <label :for="id" class="form-label">
      {{ props.label }}
      <span v-if="props.required" class="form-required" aria-hidden="true">*</span>
    </label>
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button
          :id="id"
          type="button"
          variant="outline"
          :disabled="props.disabled"
          class="date-trigger w-full justify-between font-normal h-12 rounded-[6px] border-input bg-card px-3.5 text-base md:text-base shadow-none"
          :class="{ 'text-muted-foreground': !text }"
          :aria-describedby="props.error ? `${id}-error` : props.hint ? `${id}-hint` : undefined"
          :aria-invalid="!!props.error"
        >
          {{ text || props.placeholder }}
          <CalendarDays class="size-4 opacity-60" aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent class="w-auto p-0" align="start">
        <Calendar
          :model-value="date"
          :default-placeholder="date ?? latest"
          :min-value="earliest"
          :max-value="latest"
          layout="month-and-year"
          locale="id-ID"
          initial-focus
          @update:model-value="choose"
        />
        <div v-if="!props.required && date" class="date-clear">
          <Button type="button" variant="ghost" size="sm" @click="clear">Hapus tanggal</Button>
        </div>
      </PopoverContent>
    </Popover>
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
.date-clear { display: flex; justify-content: flex-end; padding: 0 0.75rem 0.75rem; }
</style>
