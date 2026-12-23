<script setup lang="ts">
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface Props {
  title?: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const emit = defineEmits<{ close: [] }>()

const widths = { sm: 'sm:max-w-[360px]', md: 'sm:max-w-[520px]', lg: 'sm:max-w-[720px]' }
</script>

<template>
  <!-- The parent mounts this component to open the dialog and removes it on `close`. -->
  <Dialog :open="true" @update:open="(open: boolean) => { if (!open) emit('close') }">
    <DialogContent
      class="max-h-[90dvh] gap-5 bg-card overflow-y-auto rounded-[10px] shadow-md"
      :class="widths[props.size]"
    >
      <DialogHeader>
        <slot name="header">
          <DialogTitle class="text-lg font-bold">{{ props.title }}</DialogTitle>
        </slot>
        <DialogDescription class="sr-only">{{ props.title }}</DialogDescription>
      </DialogHeader>
      <slot />
      <DialogFooter v-if="$slots.footer">
        <slot name="footer" />
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
