<script setup lang="ts">
import { Icon } from '@iconify/vue'
import refreshIcon from '@iconify-icons/lucide/refresh-cw'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import AnswerOptions from '@/components/assessment/AnswerOptions.vue'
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

</script>

<template>
  <BaseAlert v-if="props.question.optionsSource === 'invalid'" variant="danger">
    <div class="flex flex-col items-start gap-3">
      <div>
        <strong class="block">Pilihan jawaban untuk pertanyaan ini tidak dapat ditampilkan.</strong>
        Data pilihan dari server tidak lengkap, sehingga jawaban belum dapat disimpan. Muat ulang pilihan.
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
    <AnswerOptions
      :key="String(props.question.id)"
      :options="props.question.options"
      :model-value="props.modelValue"
      :labelledby="`assessment-question-${props.question.id}`"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <p v-if="props.question.optionsSource === 'legacy'" class="text-muted-foreground m-0 text-sm">
      Asesmen ini tidak menyertakan deskripsi pilihan. Ikuti petunjuk skor dari penyelenggara asesmen.
    </p>
  </div>
</template>
