<script setup lang="ts">
import { Progress } from '@/components/ui/progress'
interface Props {
  value: number
  max?: number
  label?: string
  showText?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  max: 100,
  showText: true,
})

const percentage = () => Math.min(100, Math.max(0, (props.value / props.max) * 100))
</script>

<template>
  <div class="progress-wrapper">
    <div v-if="props.label || props.showText" class="progress-header">
      <span v-if="props.label" class="progress-label">{{ props.label }}</span>
      <span v-if="props.showText" class="progress-text">
        {{ props.value }} / {{ props.max }}
      </span>
    </div>
    <Progress
      :model-value="percentage()"
      class="bg-border"
      :aria-label="props.label"
      :aria-valuetext="`${props.value} dari ${props.max}`"
    />
  </div>
</template>

<style scoped>
.progress-wrapper { display: flex; flex-direction: column; gap: 0.375rem; }

.progress-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.progress-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-2);
}

.progress-text {
  font-size: 0.8125rem;
  color: var(--color-muted);
}

</style>
