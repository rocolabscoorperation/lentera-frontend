<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'

interface Props {
  title?: string
  message?: string
  ctaText?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Data belum tersedia',
  message: 'Belum ada data yang dapat ditampilkan.',
})

const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <div class="empty-state">
    <h3 class="empty-title">{{ props.title }}</h3>
    <p class="empty-message">{{ props.message }}</p>
    <slot name="action">
      <BaseButton v-if="props.ctaText" class="empty-cta" variant="primary" @click="emit('action')">
        {{ props.ctaText }}
      </BaseButton>
    </slot>
  </div>
</template>

<style scoped>
.empty-state {
  display: grid;
  justify-items: start;
  gap: 0.5rem;
  padding: 1.5rem;
  border: 1px dashed var(--color-border-2);
  border-radius: var(--radius-md);
}

.empty-title { margin: 0; color: var(--color-text); }
.empty-message { margin: 0; max-width: 32rem; color: var(--color-text-2); line-height: 1.6; }
.empty-cta { margin-top: 0.75rem; }
</style>
