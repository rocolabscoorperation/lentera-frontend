<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import pencilIcon from '@iconify-icons/lucide/pencil'
import alertIcon from '@iconify-icons/lucide/triangle-alert'
import BaseButton from '@/components/ui/BaseButton.vue'
import type { AssessmentQuestion, AssessmentAnswerInput } from '@/types/assessment/assessment'

interface Props {
  questions: AssessmentQuestion[]
  answers: Map<string, AssessmentAnswerInput>
  isSubmitting: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  goTo: [index: number]
  submit: []
}>()

/** Each question with the option that matches its stored answer, if any. */
const items = computed(() => props.questions.map((question, index) => {
  const answer = props.answers.get(String(question.id))?.answer
  return {
    question,
    number: index + 1,
    selected: question.options.find((option) => option.value === answer),
  }
}))
const unanswered = computed(() => items.value.filter((item) => !item.selected))
</script>

<template>
  <section class="flex flex-col gap-5" aria-labelledby="review-title">
    <div class="flex flex-col gap-1">
      <h2 id="review-title" class="text-foreground m-0 text-[1.375rem] font-bold">Ringkasan Jawaban</h2>
      <p class="text-muted-foreground m-0 text-[0.9375rem]">
        Periksa skor dan deskripsi pilihan pada setiap pertanyaan sebelum mengirim.
      </p>
    </div>

    <div
      v-if="unanswered.length > 0"
      role="status"
      class="border-[var(--color-warning)] bg-[var(--color-warning-bg)] text-foreground flex items-start gap-3 rounded-md border p-4 text-[0.9375rem]"
    >
      <Icon :icon="alertIcon" class="text-[var(--color-warning)] mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p class="m-0">
        {{ unanswered.length }} pertanyaan belum dijawab: nomor
        {{ unanswered.map((item) => item.number).join(', ') }}.
        Pilih “Ubah” pada pertanyaan tersebut untuk melengkapinya.
      </p>
    </div>

    <ol role="list" class="m-0 flex list-none flex-col gap-3 p-0">
      <li
        v-for="item in items"
        :key="item.question.id"
        class="bg-card flex flex-col gap-2 rounded-md border p-4"
        :class="item.selected ? 'border-border' : 'border-[var(--color-warning)]'"
      >
        <div class="flex items-center justify-between gap-3">
          <p class="text-primary m-0 text-sm font-semibold">Pertanyaan {{ item.number }}</p>
          <button
            type="button"
            class="text-primary hover:text-[var(--color-primary-hover)] -my-2 -mr-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm px-2 text-sm font-semibold"
            :aria-label="`Ubah jawaban pertanyaan ${item.number}`"
            :disabled="props.isSubmitting"
            @click="emit('goTo', item.number - 1)"
          >
            <Icon :icon="pencilIcon" class="size-4" aria-hidden="true" />
            Ubah
          </button>
        </div>
        <p class="text-foreground m-0 text-[0.9375rem]">{{ item.question.questionText }}</p>

        <div v-if="item.selected" class="bg-accent text-foreground flex items-start gap-3 rounded-sm p-3 text-[0.9375rem]">
          <span class="text-foreground shrink-0 font-bold">
            <span class="visually-hidden">Jawaban Anda:</span> Skor {{ item.selected.value }}
          </span>
          <span v-if="item.selected.description" class="min-w-0 break-words">{{ item.selected.description }}</span>
        </div>
        <p v-else class="text-foreground m-0 flex items-center gap-2 text-[0.9375rem] font-semibold">
          <Icon :icon="alertIcon" class="text-[var(--color-warning)] size-4 shrink-0" aria-hidden="true" />
          {{ item.question.optionsSource === 'invalid' ? 'Pilihan jawaban tidak dapat ditampilkan' : 'Belum dijawab' }}
        </p>
      </li>
    </ol>

    <div class="flex flex-col gap-2">
      <BaseButton
        variant="primary"
        size="lg"
        full
        :loading="props.isSubmitting"
        :disabled="unanswered.length > 0"
        @click="emit('submit')"
      >
        Kirim Asesmen
      </BaseButton>
      <p v-if="unanswered.length > 0" class="text-muted-foreground m-0 text-center text-sm">
        Lengkapi semua jawaban sebelum mengirim.
      </p>
    </div>
  </section>
</template>
