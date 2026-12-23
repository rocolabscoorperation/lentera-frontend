<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ResultSummary from '@/components/result/ResultSummary.vue'
import ResultExplanation from '@/components/result/ResultExplanation.vue'
import SchoolRecommendationCard from '@/components/result/SchoolRecommendationCard.vue'
import SchoolRecommendationMap from '@/components/result/SchoolRecommendationMap.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import * as resultsService from '@/services/result/results'
import * as schoolsService from '@/services/schools/schools'
import type { AssessmentResultDetail } from '@/types/result/result'
import type { SchoolRecommendationDetail } from '@/types/schools/school'
import type { ApiError } from '@/types/api'
import { formatDateTime } from '@/utils/date'
import { vReveal } from '@/directives/reveal'

const route = useRoute()
const router = useRouter()

const resultId = computed(() => route.params.id as string)
const result = ref<AssessmentResultDetail | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)
const isPdfDownloading = ref(false)
const pdfError = ref<string | null>(null)
const recommendations = ref<SchoolRecommendationDetail[]>([])
const recommendationError = ref<string | null>(null)
const recommendationsLoading = ref(false)

async function fetchRecommendations() {
  recommendationsLoading.value = true
  recommendationError.value = null
  try {
    recommendations.value = await schoolsService.getSchoolRecommendations(resultId.value)
  } catch (e) {
    recommendationError.value = (e as ApiError).message
  } finally {
    recommendationsLoading.value = false
  }
}

async function fetchResult() {
  isLoading.value = true
  error.value = null
  try {
    result.value = await resultsService.getResult(resultId.value)
    if (result.value.recommendedSchools) {
      recommendations.value = result.value.recommendedSchools
    } else {
      await fetchRecommendations()
    }
  } catch (e) {
    error.value = (e as ApiError).message
  } finally {
    isLoading.value = false
  }
}

async function downloadPdf() {
  isPdfDownloading.value = true
  pdfError.value = null
  try {
    const blob = await resultsService.downloadResultPdf(resultId.value)
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `hasil-asesmen-${resultId.value}.pdf`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } catch {
    pdfError.value = 'Laporan PDF gagal diunduh. Silakan coba lagi.'
  } finally {
    isPdfDownloading.value = false
  }
}

onMounted(fetchResult)
</script>

<template>
  <div class="page">
    <RouterLink class="back-link" to="/results">← Kembali ke riwayat</RouterLink>

    <header class="page-head rise">
      <p class="eyebrow">Hasil asesmen</p>
      <h1>Detail hasil asesmen</h1>
      <p v-if="result" class="lede number">Dikirim {{ formatDateTime(result.createdAt) }}</p>
    </header>

    <LoadingState v-if="isLoading" />

    <ErrorState v-else-if="error" :message="error" @retry="fetchResult" />

    <template v-else-if="result">
      <!-- Summary -->
      <section class="page-section rise" style="--i: 1" aria-labelledby="result-summary-title">
        <h2 id="result-summary-title" class="visually-hidden">Hasil Asesmen</h2>
        <ResultSummary :result="result" />
      </section>

      <!-- Explanation -->
      <section v-reveal class="page-section">
        <header class="section-head">
          <p class="eyebrow">Penjelasan</p>
          <h2>Cara membaca hasil ini</h2>
        </header>
        <ResultExplanation :result="result" />
      </section>

      <!-- School recommendations -->
      <section v-reveal class="page-section">
        <header class="section-head">
          <p class="eyebrow">Sekolah di sekitar tempat tinggal</p>
          <h2>Rekomendasi sekolah</h2>
          <p>Sepuluh sekolah terdekat yang jenisnya sesuai dengan hasil, beserta jaraknya dari tempat tinggal. Jarak tersedia apabila lokasi tempat tinggal telah diisi di profil.</p>
        </header>
        <LoadingState v-if="recommendationsLoading" message="Memuat rekomendasi sekolah…" />
        <ErrorState v-else-if="recommendationError" :message="recommendationError" @retry="fetchRecommendations" />
        <SchoolRecommendationMap v-else-if="recommendations.length > 0" v-slot="{ shown }" :recommendations="recommendations">
          <div class="schools-list">
            <SchoolRecommendationCard
              v-for="rec in shown"
              :key="rec.id"
              :recommendation="rec"
            />
          </div>
        </SchoolRecommendationMap>
        <EmptyState
          v-else
          title="Rekomendasi sekolah belum tersedia"
          message="Belum ada rekomendasi sekolah untuk hasil asesmen ini."
        />
      </section>

      <!-- Actions -->
      <section class="page-section">
        <BaseAlert v-if="pdfError" variant="danger" dismissible class="pdf-error" @dismiss="pdfError = null">
          {{ pdfError }}
        </BaseAlert>
        <div class="actions">
          <BaseButton variant="primary" :loading="isPdfDownloading" @click="downloadPdf">
            Unduh laporan PDF
          </BaseButton>
          <BaseButton variant="secondary" @click="router.push(`/schools/${result.id}`)">
            Lihat seluruh rekomendasi
          </BaseButton>
        </div>
        <p class="fine pdf-note">Laporan PDF memuat rekap skor per bagian, seluruh jawaban Anda, dan daftar sekolah.</p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.schools-list { border-bottom: 1px solid var(--color-border); }
.pdf-error { margin-bottom: 1rem; }
.pdf-note { margin-top: 0.75rem; }
</style>
