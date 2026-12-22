<script setup lang="ts">
import { useId } from 'vue'
import { Icon } from '@iconify/vue'
import refreshIcon from '@iconify-icons/lucide/refresh-cw'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import type { AssessmentQuestion } from '@/types/assessment/assessment'

interface Props {
  question: AssessmentQuestion
  modelValue?: number | null
  /** True while the options are being fetched again after `reload`. */
  reloading?: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: number]
  reload: []
}>()

const groupId = useId()

function select(value: unknown) {
  // Only a value that belongs to this question's options leaves the component.
  const option = props.question.options.find((item) => item.value === value)
  if (option) emit('update:modelValue', option.value)
}
</script>

<template>
  <BaseAlert v-if="props.question.optionsSource === 'invalid'" variant="danger">
    <div class="flex flex-col items-start gap-3">
      <div>
        <strong class="block">Pilihan jawaban untuk pertanyaan ini tidak dapat ditampilkan.</strong>
        Data pilihan dari server tidak lengkap, sehingga jawaban belum bisa disimpan. Muat ulang pilihan.
        Jika pesan ini tetap muncul, hubungi penyelenggara asesmen.
      </div>
      <BaseButton variant="secondary" size="sm" :loading="props.reloading" @click="emit('reload')">
        <Icon :icon="refreshIcon" class="size-4" aria-hidden="true" />
        Muat ulang pilihan
      </BaseButton>
    </div>
  </BaseAlert>

  <div v-else class="flex flex-col gap-2">
    <p class="m-0 text-sm font-semibold">Pilih satu jawaban yang paling sesuai dengan kondisi anak saat ini</p>
    <RadioGroup
      :key="String(props.question.id)"
      class="answer-options"
      :model-value="props.modelValue ?? null"
      :aria-labelledby="`assessment-question-${props.question.id}`"
      @update:model-value="select"
    >
      <label
        v-for="option in props.question.options"
        :key="option.value"
        :for="`${groupId}-${option.value}`"
        class="answer-option"
      >
        <RadioGroupItem
          :id="`${groupId}-${option.value}`"
          :value="option.value"
          :aria-label="[option.value, option.description].filter(Boolean).join(' ')"
          class="mt-1 size-4"
        />
        <span>
          <span class="answer-score">{{ option.value }}</span> {{ option.description }}
        </span>
      </label>
    </RadioGroup>
    <p v-if="props.question.optionsSource === 'legacy'" class="text-muted-foreground m-0 text-sm">
      Template ini tidak menyertakan deskripsi pilihan. Ikuti petunjuk skor dari penyelenggara asesmen.
    </p>
  </div>
</template>

<style scoped>
.answer-options {
  gap: 0;
  border: 1px solid var(--color-border-2);
  border-radius: var(--radius-md);
}

.answer-option {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 0.75rem;
  min-height: 3.25rem;
  padding: 0.75rem;
  cursor: pointer;
  line-height: 1.55;
  color: var(--color-text-2);
}

.answer-option:first-child { border-start-start-radius: inherit; border-start-end-radius: inherit; }
.answer-option:last-child { border-end-start-radius: inherit; border-end-end-radius: inherit; }
.answer-option + .answer-option { border-top: 1px solid var(--color-border); }
.answer-option:hover { background: var(--color-background); }

.answer-option:has([data-state="checked"]) {
  background: var(--color-primary-light);
  box-shadow: inset 3px 0 var(--color-primary);
  color: var(--color-text);
}

.answer-option:has(:focus-visible) {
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
