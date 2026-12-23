<script setup lang="ts">
import { computed, onMounted } from 'vue'
import LocationMap, { type MapPlace } from '@/components/map/LocationMap.vue'
import { useParentStore } from '@/stores/profile/parent'
import type { SchoolRecommendationDetail } from '@/types/schools/school'

const props = defineProps<{ recommendations: SchoolRecommendationDetail[] }>()

const parent = useParentStore()
onMounted(() => { if (!parent.hasLoaded) parent.fetchProfile() })

const home = computed(() => {
  const { latitude, longitude } = parent.profile ?? {}
  return latitude != null && longitude != null ? { latitude, longitude } : null
})
// Every recommended school is shown. The API already keeps only the nearest ones and ranks them,
// so there is nothing left to narrow by distance here.
const places = computed(() => props.recommendations.flatMap((rec): MapPlace[] => {
  const { latitude, longitude, name, address, city } = rec.school
  if (latitude == null || longitude == null) return []
  return [{
    id: rec.id, latitude, longitude,
    name: name ?? 'Sekolah',
    label: rec.rank != null ? String(rec.rank) : undefined,
    detail: [address, city].filter(Boolean).join(', '),
  }]
}))
// A rank is given only when the schools could be ordered by distance from the home.
const ranked = computed(() => props.recommendations.filter((rec) => rec.rank != null).length)
const unplaced = computed(() => props.recommendations.length - places.value.length)
</script>

<template>
  <div v-if="places.length > 0 || home" class="recommendation-map">
    <p v-if="ranked > 0" class="recommendation-count">
      Menampilkan <strong class="number">{{ ranked }} sekolah terdekat</strong> dari tempat tinggal, diurutkan dari yang paling dekat.
    </p>
    <LocationMap :home="home" :places="places" label="Peta tempat tinggal dan sekolah yang direkomendasikan" />
    <p class="recommendation-map-note" role="status">
      <span class="map-legend map-legend--home" aria-hidden="true" /> Tempat tinggal
      <span class="map-legend map-legend--place" aria-hidden="true" /> Sekolah
      <template v-if="!home"> · Lokasi tempat tinggal belum diisi. <RouterLink to="/profile">Lengkapi di Profil</RouterLink> agar sekolah diurutkan dari yang terdekat pada asesmen berikutnya.</template>
      <template v-if="unplaced > 0"> · {{ unplaced }} sekolah belum memiliki titik lokasi dan hanya tampil di daftar.</template>
    </p>
  </div>
  <!-- The list is drawn by the page. -->
  <slot :shown="props.recommendations" />
</template>

<style scoped>
.recommendation-map { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
.recommendation-count { margin: 0; color: var(--color-text-2); }
.recommendation-count strong { color: var(--color-text); }
.recommendation-map-note { margin: 0; font-size: 0.875rem; color: var(--color-muted); }
.map-legend { display: inline-block; width: 0.75rem; height: 0.75rem; border-radius: 50%; margin: 0 0.25rem 0 0.5rem; vertical-align: middle; }
.map-legend:first-child { margin-left: 0; }
.map-legend--home { background: var(--color-danger); }
.map-legend--place { background: var(--color-primary); }
</style>
