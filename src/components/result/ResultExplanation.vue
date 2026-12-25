<script setup lang="ts">
import { computed } from 'vue'
import { levelOf } from '@/content/instrument'
import type { AssessmentResultDetail } from '@/types/result/result'

interface Props {
  result: AssessmentResultDetail
}

const props = defineProps<Props>()

// A result on one of the three levels is already explained by the summary above, in the words of
// content/instrument.ts. Any other result keeps the interpretation the API sent.
const level = computed(() => levelOf(props.result.classification))
</script>

<template>
  <div class="result-explanation">
    <!-- Interpretation -->
    <section v-if="!level && result.interpretation" class="explanation-section">
      <h3>Interpretasi hasil</h3>
      <p>{{ result.interpretation }}</p>
    </section>

    <!-- Recommendation explanation (optional API field) -->
    <section v-if="result.recommendationExplanation" class="explanation-section">
      <h3>Dasar rekomendasi</h3>
      <p>Berdasarkan jawaban yang diberikan: {{ result.recommendationExplanation }}</p>
    </section>

    <!-- Research disclaimer -->
    <p class="note">
      <strong>Bukan diagnosis.</strong> Gunakan hasil ini sebagai bahan diskusi dengan sekolah dan profesional
      yang mengenal anak Anda. Hasil ini tidak menggantikan penilaian psikolog, dokter, atau terapis.
    </p>
  </div>
</template>

<style scoped>
.result-explanation { display: grid; gap: 1.5rem; max-width: 44rem; }
.explanation-section h3 { margin: 0 0 0.375rem; }
.explanation-section p { color: var(--color-text-2); line-height: 1.7; margin: 0; }
</style>
