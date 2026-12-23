<script setup lang="ts">
import { computed } from 'vue'
import { ExternalLink, MapPin } from '@lucide/vue'
import { webLink } from '@/utils/text'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import type { SchoolRecommendationDetail } from '@/types/schools/school'

interface Props {
  recommendation: SchoolRecommendationDetail
}

const props = defineProps<Props>()

// The API states the distance inside the reason ("Jarak dari tempat tinggal sekitar 0,6 km."), measured when the
// assessment was sent. It is lifted out to stand as a figure of its own; the value itself is not recalculated.
// A reason without that sentence is shown as it came.
const DISTANCE = /\s*Jarak dari tempat tinggal sekitar ([\d.,]+) km\.?/
const distance = computed(() => props.recommendation.reason?.match(DISTANCE)?.[1] ?? null)
const mapsLink = computed(() => webLink(props.recommendation.school.googleMapsUrl))
const siteLink = computed(() => webLink(props.recommendation.school.websiteUrl))
const reason = computed(() => props.recommendation.reason?.replace(DISTANCE, '').trim() || null)
</script>

<template>
  <div class="school-card">
    <!-- Rank -->
    <div v-if="recommendation.rank != null" class="school-rank number">{{ recommendation.rank }}</div>

    <div class="school-body">
      <!-- Name & type -->
      <div class="school-header">
        <h3 class="school-name">{{ recommendation.school.name ?? '—' }}</h3>
        <BaseBadge v-if="recommendation.school.schoolType" variant="primary">
          {{ recommendation.school.schoolType }}
        </BaseBadge>
      </div>

      <!-- Distance from the home -->
      <p v-if="distance" class="school-distance">
        <strong class="number">{{ distance }} km</strong> dari tempat tinggal
      </p>

      <!-- Location -->
      <p v-if="recommendation.school.address || recommendation.school.city" class="school-location">
        <span v-if="recommendation.school.address">{{ recommendation.school.address }}</span>
        <span v-if="recommendation.school.city">{{ recommendation.school.address ? ', ' : '' }}{{ recommendation.school.city }}</span>
      </p>

      <!-- Description -->
      <p v-if="recommendation.school.description" class="fine">{{ recommendation.school.description }}</p>

      <!-- Reason from backend -->
      <p v-if="reason" class="school-reason">{{ reason }}</p>

      <!-- Links from the school catalogue -->
      <p v-if="mapsLink || siteLink" class="school-links">
        <a v-if="mapsLink" class="school-link" :href="mapsLink" target="_blank" rel="noopener noreferrer">
          <MapPin class="size-4" aria-hidden="true" />
          Buka di Google Maps
          <span class="sr-only">: {{ recommendation.school.name }} (tab baru)</span>
        </a>
        <a v-if="siteLink" class="school-link" :href="siteLink" target="_blank" rel="noopener noreferrer">
          <ExternalLink class="size-4" aria-hidden="true" />
          Situs web sekolah
          <span class="sr-only">: {{ recommendation.school.name }} (tab baru)</span>
        </a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.school-card { display: grid; grid-template-columns: 2rem minmax(0, 1fr); gap: 0.5rem 1rem; padding: 1.25rem 0; border-top: 1px solid var(--color-border); }
.school-rank { font-weight: 700; color: var(--color-muted); padding-top: 0.0625rem; }
.school-body { grid-column: 2; display: grid; gap: 0.375rem; min-width: 0; }
.school-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem 0.75rem; flex-wrap: wrap; }
.school-name { margin: 0; flex: 1 1 14rem; min-width: 0; overflow-wrap: anywhere; }
.school-distance { margin: 0; color: var(--color-text-2); }
.school-distance strong { color: var(--color-primary); font-weight: 700; }
.school-location { color: var(--color-text-2); line-height: 1.55; margin: 0; }
.school-links { display: flex; flex-wrap: wrap; gap: 0.25rem 1.5rem; margin: 0.25rem 0 0; }
.school-link { display: inline-flex; align-items: center; gap: 0.375rem; min-height: 44px; font-weight: 650; color: var(--color-primary); text-decoration: none; }
.school-link:hover { text-decoration: underline; text-underline-offset: 0.2em; }
.school-reason { font-size: 0.9375rem; color: var(--color-text-2); line-height: 1.55; margin: 0.125rem 0 0; font-variant-numeric: tabular-nums; }
</style>
