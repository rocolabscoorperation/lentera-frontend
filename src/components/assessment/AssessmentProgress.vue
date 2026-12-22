<script setup lang="ts">
import ProgressBar from '@/components/ui/ProgressBar.vue'

interface Props {
  answered: number
  total: number
}

const props = defineProps<Props>()
</script>

<template>
  <div class="assessment-progress">
    <ProgressBar
      :value="props.answered"
      :max="props.total"
      label="Progres asesmen"
      :show-text="true"
    />
  </div>
</template>

<style scoped>
.assessment-progress {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

</style>
