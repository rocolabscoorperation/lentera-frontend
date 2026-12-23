<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import LocationMap, { type MapPlace } from '@/components/map/LocationMap.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import { useParentStore } from '@/stores/profile/parent'
import type { SchoolRecommendationDetail } from '@/types/schools/school'
import { DEFAULT_RADIUS_KM, RADIUS_OPTIONS_KM, homeBuffer, isInside } from '@/utils/geo'

const props = defineProps<{ recommendations: SchoolRecommendationDetail[] }>()

const parent = useParentStore()
onMounted(() => { if (!parent.hasLoaded) parent.fetchProfile() })

const home = computed(() => {
  const { latitude, longitude } = parent.profile ?? {}
  return latitude != null && longitude != null ? { latitude, longitude } : null
})
const radiusOptions = RADIUS_OPTIONS_KM.map((km) => ({ value: String(km), label: `${km} km` }))
const located = computed(() => props.recommendations.flatMap(({ school }) =>
  school.latitude != null && school.longitude != null ? [{ latitude: school.latitude, longitude: school.longitude }] : []))
// Until the user picks a radius, it is the smallest one that holds every recommended school,
// so nothing is hidden at first and the map is no wider than it has to be.
const chosen = ref<string | null>(null)
const radius = computed({
  get: () => chosen.value ?? String(RADIUS_OPTIONS_KM.find((km) => {
    const area = home.value && homeBuffer(home.value, km)
    return area && located.value.every((school) => isInside(school, area))
  }) ?? (home.value && located.value.length ? RADIUS_OPTIONS_KM[RADIUS_OPTIONS_KM.length - 1] : DEFAULT_RADIUS_KM)),
  set: (km) => { chosen.value = km },
})
const buffer = computed(() => home.value ? homeBuffer(home.value, Number(radius.value)) : null)

// A school is hidden only when it is known to lie outside the radius: with no home there is no radius,
// and a school without coordinates cannot be placed. The order, rank, and reason stay as the API sent them.
const shown = computed(() => props.recommendations.filter(({ school }) =>
  !buffer.value || school.latitude == null || school.longitude == null ||
  isInside({ latitude: school.latitude, longitude: school.longitude }, buffer.value)))
const places = computed(() => shown.value.flatMap((rec): MapPlace[] => {
  const { latitude, longitude, name, address, city } = rec.school
  if (latitude == null || longitude == null) return []
  return [{
    id: rec.id, latitude, longitude,
    name: name ?? 'Sekolah',
    label: rec.rank != null ? String(rec.rank) : undefined,
    detail: [address, city].filter(Boolean).join(', '),
  }]
}))
const outside = computed(() => props.recommendations.length - shown.value.length)
const unplaced = computed(() => shown.value.length - places.value.length)
</script>

<template>
  <div v-if="places.length > 0 || home" class="recommendation-map">
    <BaseSelect v-if="home" v-model="radius" class="recommendation-radius" label="Radius dari tempat tinggal" :options="radiusOptions" />
    <LocationMap :home="home" :places="places" :buffer="buffer" label="Peta tempat tinggal dan sekolah yang direkomendasikan" />
    <p class="recommendation-map-note" role="status">
      <span class="map-legend map-legend--home" aria-hidden="true" /> Tempat tinggal
      <span class="map-legend map-legend--place" aria-hidden="true" /> Sekolah
      <template v-if="!home"> · Lokasi tempat tinggal belum diisi. <RouterLink to="/profile">Isi di Profil</RouterLink> agar sekolah diurutkan dari yang terdekat pada asesmen berikutnya.</template>
      <template v-if="outside > 0"> · {{ outside }} sekolah berada di luar radius {{ radius }} km dan disembunyikan. Perbesar radius untuk melihatnya.</template>
      <template v-if="unplaced > 0"> · {{ unplaced }} sekolah belum memiliki titik lokasi dan hanya tampil di daftar.</template>
    </p>
  </div>
  <!-- The list is drawn by the page, from the schools that passed the radius. -->
  <slot :shown="shown" />
</template>

<style scoped>
.recommendation-map { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
.recommendation-radius { max-width: 16rem; }
.recommendation-map-note { margin: 0; font-size: 0.875rem; color: var(--color-muted); }
.map-legend { display: inline-block; width: 0.75rem; height: 0.75rem; border-radius: 50%; margin: 0 0.25rem 0 0.5rem; vertical-align: middle; }
.map-legend:first-child { margin-left: 0; }
.map-legend--home { background: var(--color-danger); }
.map-legend--place { background: var(--color-primary); }
</style>
