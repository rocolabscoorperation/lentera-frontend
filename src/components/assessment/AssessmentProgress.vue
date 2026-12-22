<script setup lang="ts">
import ProgressBar from '@/components/ui/ProgressBar.vue'

interface Props {
  answered: number
  total: number
}

const props = defineProps<Props>()
</script>

<template>
  <ProgressBar
    :value="props.answered"
    :max="props.total"
    label="Terjawab"
    :show-text="true"
  />
</template>
