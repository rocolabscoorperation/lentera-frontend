<script setup lang="ts">
import type { AssessmentResultDetail } from '@/types/result/result'

interface Props {
  result: AssessmentResultDetail
}

defineProps<Props>()
</script>

<template>
  <div class="result-explanation">
    <!-- Interpretation -->
    <section v-if="result.interpretation" class="explanation-section">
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
      <strong>Bukan alat diagnosis.</strong> LENTERA adalah sistem pendukung keputusan.
      Hasil ini dimaksudkan sebagai pertimbangan awal dan tidak menggantikan penilaian profesional.
    </p>
  </div>
</template>

<style scoped>
.result-explanation { display: grid; gap: 1.5rem; max-width: 44rem; }
.explanation-section h3 { margin: 0 0 0.375rem; }
.explanation-section p { color: var(--color-text-2); line-height: 1.7; margin: 0; }
</style>
