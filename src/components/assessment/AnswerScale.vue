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

  <div v-else class="flex flex-col gap-3">
    <RadioGroup
      :key="String(props.question.id)"
      :model-value="props.modelValue ?? null"
      :aria-labelledby="`assessment-question-${props.question.id}`"
      @update:model-value="select"
    >
      <label
        v-for="option in props.question.options"
        :key="option.value"
        :for="`${groupId}-${option.value}`"
        class="border-input bg-card hover:border-primary has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-[var(--color-primary-light)] has-[:focus-visible]:outline-primary flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors"
      >
        <RadioGroupItem
          :id="`${groupId}-${option.value}`"
          :value="option.value"
          :aria-label="[option.value, option.description].filter(Boolean).join(' ')"
          class="mt-0.5 size-5"
        />
        <span class="text-foreground w-4 shrink-0 text-center leading-6 font-bold">{{ option.value }}</span>
        <span v-if="option.description" class="text-foreground min-w-0 leading-6 break-words">
          {{ option.description }}
        </span>
      </label>
    </RadioGroup>
    <p v-if="props.question.optionsSource === 'legacy'" class="text-muted-foreground m-0 text-sm">
      Template ini tidak menyertakan deskripsi pilihan. Ikuti petunjuk skor dari penyelenggara asesmen.
    </p>
  </div>
</template>
