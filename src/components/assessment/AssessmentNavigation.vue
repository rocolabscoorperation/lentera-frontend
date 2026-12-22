<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'

interface Props {
  canPrev: boolean
  finishLabel?: string
  hasAnswer: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  prev: []
  next: []
  submit: []
}>()
</script>

<template>
  <div class="assessment-nav">
    <BaseButton
      variant="ghost"
      :disabled="!props.canPrev"
      @click="emit('prev')"
    >
      ← Kembali
    </BaseButton>

    <BaseButton
      variant="primary"
      :disabled="!props.hasAnswer"
      @click="props.finishLabel ? emit('submit') : emit('next')"
    >
      {{ props.finishLabel ?? 'Lanjut →' }}
    </BaseButton>
  </div>
</template>

<style scoped>
.assessment-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.assessment-nav :deep(button) {
  padding-inline: clamp(0.75rem, 2.5vw, 1.25rem);
  font-size: 0.9375rem;
}
</style>
