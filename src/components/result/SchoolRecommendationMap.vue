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

// The order, rank, and reason come from the API; the map only places what it is given.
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
const unplaced = computed(() => props.recommendations.length - places.value.length)
</script>

<template>
  <div v-if="places.length > 0 || home" class="recommendation-map">
    <LocationMap :home="home" :places="places" label="Peta tempat tinggal dan sekolah yang direkomendasikan" />
    <p class="recommendation-map-note">
      <span class="map-legend map-legend--home" aria-hidden="true" /> Tempat tinggal
      <span class="map-legend map-legend--place" aria-hidden="true" /> Sekolah
      <template v-if="!home"> · Lokasi tempat tinggal belum diisi. <RouterLink to="/profile">Isi di Profil</RouterLink> agar sekolah diurutkan dari yang terdekat pada asesmen berikutnya.</template>
      <template v-if="unplaced > 0"> · {{ unplaced }} sekolah belum memiliki titik lokasi dan hanya tampil di daftar.</template>
    </p>
  </div>
</template>

<style scoped>
.recommendation-map { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
.recommendation-map-note { margin: 0; font-size: 0.875rem; color: var(--color-muted); }
.map-legend { display: inline-block; width: 0.75rem; height: 0.75rem; border-radius: 50%; margin: 0 0.25rem 0 0.5rem; vertical-align: middle; }
.map-legend:first-child { margin-left: 0; }
.map-legend--home { background: var(--color-danger); }
.map-legend--place { background: var(--color-primary); }
</style>
