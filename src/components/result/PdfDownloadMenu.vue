<script setup lang="ts">
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuTrigger,
} from 'reka-ui'
import BaseButton from '@/components/ui/BaseButton.vue'
import type { PdfVariant } from '@/services/result/results'

/** The one download button of a result: pressing it opens a menu to choose the full or the short report. */
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), { variant: 'primary', size: 'md', loading: false, disabled: false })
const emit = defineEmits<{ select: [variant: PdfVariant] }>()

const choices: { value: PdfVariant; title: string; text: string }[] = [
  { value: 'full', title: 'Versi lengkap', text: 'Hasil, level tiap aspek, seluruh jawaban Anda, dan daftar sekolah.' },
  { value: 'short', title: 'Versi ringkas', text: 'Hasil, level tiap aspek, dan daftar sekolah, tanpa jawaban per pertanyaan.' },
]
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger as-child :disabled="disabled || loading">
      <BaseButton :variant="variant" :size="size" :loading="loading" :disabled="disabled">
        <slot>Unduh PDF</slot>
        <span class="pdf-menu-caret" aria-hidden="true">▾</span>
      </BaseButton>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent class="pdf-menu" align="start" :side-offset="6" aria-label="Pilih versi laporan PDF">
        <DropdownMenuItem
          v-for="choice in choices"
          :key="choice.value"
          class="pdf-menu-item"
          @select="emit('select', choice.value)"
        >
          <span class="pdf-menu-title">{{ choice.title }}</span>
          <span class="pdf-menu-text">{{ choice.text }}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>

<style scoped>
.pdf-menu-caret { font-size: 0.75em; line-height: 1; }
</style>

<!-- The menu is drawn in a portal outside this component, so its rules cannot be scoped. -->
<style>
.pdf-menu {
  z-index: 210;
  display: grid;
  gap: 0.125rem;
  width: min(19rem, calc(100vw - 2rem));
  padding: 0.375rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}
.pdf-menu-item {
  display: grid;
  gap: 0.125rem;
  min-height: 44px;
  padding: 0.625rem 0.75rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  outline: none;
}
.pdf-menu-item[data-highlighted] { background: var(--color-surface-2); }
.pdf-menu-title { font-weight: 650; color: var(--color-text); }
.pdf-menu-text { font-size: 0.875rem; line-height: 1.45; color: var(--color-muted); }
</style>
