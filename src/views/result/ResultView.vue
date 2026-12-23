<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { useResultHistory } from '@/composables/result/useResultHistory'
import { formatDateTime } from '@/utils/date'
import { formatScore } from '@/utils/score'
import { vReveal } from '@/directives/reveal'

const router = useRouter()

const { results, isLoading, error, loadResults } = useResultHistory()
onMounted(loadResults)
</script>

<template>
  <div class="page">
    <header class="page-head rise">
      <p class="eyebrow">Riwayat</p>
      <h1>Hasil asesmen</h1>
      <p class="lede">Seluruh asesmen yang telah Anda kirim, diurutkan dari yang terbaru. Buka salah satu hasil untuk melihat penjelasan dan sekolah yang direkomendasikan.</p>
    </header>

    <LoadingState v-if="isLoading" />
    <ErrorState v-else-if="error" :message="error" @retry="loadResults" />
    <EmptyState
      v-else-if="results.length === 0"
      class="rise"
      style="--i: 1"
      title="Belum ada hasil"
      message="Hasil akan tampil di halaman ini setelah Anda mengirim asesmen pertama."
      cta-text="Mulai asesmen"
      @action="router.push('/assessment')"
    />
    <ol v-else class="rows">
      <li v-for="(result, index) in results" :key="result.id" v-reveal="index + 1" class="row result-row">
        <div class="result-info">
          <p class="fine number">{{ formatDateTime(result.createdAt) }}</p>
          <h2 class="result-placement">{{ result.placement ?? 'Menunggu hasil' }}</h2>
          <p v-if="result.classification" class="result-level">{{ result.classification }}</p>
        </div>
        <div v-if="result.totalScore != null" class="result-score">
          <span class="result-score-label">Skor</span>
          <span class="result-score-value number">{{ formatScore(result.totalScore) }}</span>
        </div>
        <RouterLink class="text-link result-link" :to="`/results/${result.id}`">Lihat detail →</RouterLink>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.result-row { align-items: start; }
.result-info { display: grid; gap: 0.25rem; }
.result-placement { font-size: 1.125rem; font-weight: 650; letter-spacing: 0; line-height: 1.35; margin: 0; overflow-wrap: anywhere; }
.result-level { margin: 0; color: var(--color-text-2); font-weight: 600; }
.result-score { display: grid; justify-items: end; gap: 0.125rem; }
.result-score-label { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-muted); }
.result-score-value { font-size: 1.75rem; font-weight: 750; letter-spacing: -0.03em; line-height: 1; color: var(--color-primary); }
.result-link { grid-column: 1 / -1; justify-self: start; display: inline-flex; align-items: center; min-height: 44px; margin-block: -0.5rem; }
</style>
