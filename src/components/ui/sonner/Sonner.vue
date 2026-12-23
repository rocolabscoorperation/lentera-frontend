<script lang="ts" setup>
import type { ToasterProps } from "vue-sonner"
import { Toaster as Sonner } from "vue-sonner"
import { cn } from "@/lib/utils"

const props = defineProps<ToasterProps>()
</script>

<template>
  <!-- Colours and radius come from the LENTERA tokens in style.css. -->
  <Sonner
    :class="cn('toaster group', props.class)"
    :style="{
      '--normal-bg': 'var(--color-surface)',
      '--normal-text': 'var(--color-text)',
      '--normal-border': 'var(--color-border)',
      '--border-radius': 'var(--radius-md)',
    }"
    v-bind="props"
  />
</template>
