<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'

interface Props {
  message?: string
  retryText?: string
}

const props = withDefaults(defineProps<Props>(), {
  message: 'Terjadi kesalahan. Silakan coba lagi.',
  retryText: 'Coba lagi',
})

const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="error-state" role="alert">
    <p class="error-message">{{ props.message }}</p>
    <BaseButton variant="ghost" size="sm" @click="emit('retry')">
      {{ props.retryText }}
    </BaseButton>
  </div>
</template>

<style scoped>
.error-state {
  display: grid;
  justify-items: start;
  gap: 0.75rem;
  padding: 0.25rem 0 0.25rem 1rem;
  border-left: 3px solid var(--color-danger);
}

.error-message { margin: 0; max-width: 32rem; color: var(--color-text); line-height: 1.6; }
</style>
