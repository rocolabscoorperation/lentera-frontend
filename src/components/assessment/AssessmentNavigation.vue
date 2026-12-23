<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'

interface Props {
  canPrev: boolean
  canNext: boolean
  nextLabel: string
  hasAnswer: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  prev: []
  next: []
}>()
</script>

<template>
  <div class="assessment-nav">
    <BaseButton
      variant="ghost"
      :disabled="!props.canPrev"
      @click="emit('prev')"
    >
      ← Sebelumnya
    </BaseButton>

    <BaseButton
      :variant="props.hasAnswer ? 'primary' : 'ghost'"
      :disabled="!props.canNext"
      @click="emit('next')"
    >
      {{ props.nextLabel }}
      <span aria-hidden="true">→</span>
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
