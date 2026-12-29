<script setup lang="ts">
// Data-use notice with the consent checkbox a form requires before it saves anything.
// The notice text goes in the default slot; the parent validates `modelValue` on submit.
interface Props {
  id: string
  label: string
  error?: string
}

const props = withDefaults(defineProps<Props>(), { error: '' })
const agreed = defineModel<boolean>({ default: false })
</script>

<template>
  <div class="consent">
    <p class="consent-title">Pemberitahuan penggunaan data</p>
    <p :id="`${props.id}-notice`" class="fine"><slot /></p>
    <label class="consent-option">
      <input
        :id="props.id"
        v-model="agreed"
        type="checkbox"
        required
        :aria-invalid="!!props.error"
        :aria-describedby="props.error ? `${props.id}-notice ${props.id}-error` : `${props.id}-notice`"
      />
      <span>{{ props.label }}</span>
    </label>
    <p v-if="props.error" :id="`${props.id}-error`" class="consent-error" role="alert">{{ props.error }}</p>
  </div>
</template>

<style scoped>
.consent { display: grid; gap: 0.5rem; padding: 1rem; border: 1px solid var(--color-border); border-radius: 0.5rem; background: var(--color-surface-2); min-width: 0; }
.consent-title { margin: 0; font-size: 0.875rem; font-weight: 600; color: var(--color-text); }
.consent-option { display: flex; align-items: flex-start; gap: 0.625rem; min-height: 44px; padding-top: 0.25rem; font-size: 0.9375rem; line-height: 1.5; color: var(--color-text); cursor: pointer; }
.consent-option input { width: 1.125rem; height: 1.125rem; margin-top: 0.1875rem; flex-shrink: 0; accent-color: var(--color-primary); }
.consent-error { margin: 0; font-size: 0.875rem; color: var(--color-danger); }
</style>
