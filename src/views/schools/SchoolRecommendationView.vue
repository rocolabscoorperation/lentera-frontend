<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SchoolRecommendationCard from '@/components/result/SchoolRecommendationCard.vue'
import SchoolRecommendationMap from '@/components/result/SchoolRecommendationMap.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import * as schoolsService from '@/services/schools/schools'
import type { SchoolRecommendationDetail } from '@/types/schools/school'
import type { ApiError } from '@/types/api'
import { vReveal } from '@/directives/reveal'

const route = useRoute()
const router = useRouter()

const resultId = computed(() => route.params.resultId as string)
const recommendations = ref<SchoolRecommendationDetail[]>([])
const isLoading = ref(false)
const error = ref<string | null>(null)

async function fetchRecommendations() {
  isLoading.value = true
  error.value = null
  try {
    recommendations.value = await schoolsService.getSchoolRecommendations(resultId.value)
  } catch (e) {
    error.value = (e as ApiError).message
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchRecommendations)
</script>

<template>
  <div class="page">
    <RouterLink class="back-link" :to="`/results/${resultId}`">← Kembali ke hasil</RouterLink>

    <header class="page-head rise">
      <p class="eyebrow">Sekolah di sekitar tempat tinggal</p>
      <h1>Rekomendasi sekolah</h1>
      <p class="lede">
        Hingga 10 sekolah terdekat yang jenisnya sesuai dengan hasil asesmen, beserta perkiraan jaraknya dari tempat tinggal. Jarak tersedia apabila lokasi tempat tinggal telah diisi di profil.
      </p>
    </header>

    <p class="note note--muted rise" style="--i: 1">
      Jarak dihitung sebagai garis lurus dan dapat berbeda dari jarak tempuh di jalan.
      Daftar ini tidak memuat kuota, biaya, maupun layanan pendamping. Silakan hubungi sekolah yang bersangkutan.
    </p>

    <section class="page-section">
      <LoadingState v-if="isLoading" message="Memuat rekomendasi sekolah…" />
      <ErrorState v-else-if="error" :message="error" @retry="fetchRecommendations" />
      <EmptyState
        v-else-if="recommendations.length === 0"
        title="Belum ada rekomendasi"
        message="Rekomendasi sekolah belum tersedia untuk hasil asesmen ini."
      />

      <SchoolRecommendationMap v-else v-slot="{ shown }" :recommendations="recommendations">
        <div class="schools-list">
          <SchoolRecommendationCard
            v-for="(rec, index) in shown"
            :key="rec.id"
            v-reveal="index % 4"
            :recommendation="rec"
          />
        </div>
      </SchoolRecommendationMap>
    </section>

    <div class="actions page-section">
      <BaseButton variant="primary" @click="router.push('/assessment')">
        Mulai asesmen baru
      </BaseButton>
      <RouterLink class="text-link" to="/results">Kembali ke riwayat</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.schools-list { border-bottom: 1px solid var(--color-border); }
</style>
