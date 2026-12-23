<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { HomeBuffer, MapPoint } from '@/utils/geo'

export interface MapPlace extends MapPoint {
  id: string | number
  name: string
  /** Short text inside the pin, such as a rank. */
  label?: string
  detail?: string
}

const props = withDefaults(defineProps<{
  home?: MapPoint | null
  places?: MapPlace[]
  /** The area around the home to outline, from `homeBuffer()`. */
  buffer?: HomeBuffer | null
  /** Lets the user set the home by clicking the map or dragging its pin. */
  editable?: boolean
  label: string
}>(), { home: null, places: () => [], buffer: null, editable: false })

const emit = defineEmits<{ 'update:home': [point: MapPoint] }>()

// Denpasar, where the listed schools are; shown until there is a pin to centre on.
const DEFAULT_CENTRE: L.LatLngTuple = [-8.6705, 115.2126]
const container = ref<HTMLElement | null>(null)
let map: L.Map | null = null
let pins: L.LayerGroup | null = null

// Pins are drawn with CSS, so the map needs none of Leaflet's marker images.
const pin = (kind: 'home' | 'place', text = '') => L.divIcon({
  className: '',
  html: `<span class="map-pin map-pin--${kind}">${text}</span>`,
  iconSize: [28, 28],
  // The home pin is a drop whose tip hangs below the 28 px box; a place is a disc centred on its point.
  iconAnchor: kind === 'home' ? [14, 34] : [14, 14],
})
const escape = (text: string) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

// A pin the user just placed stays where the map is; any other change re-centres the view.
let placedByUser = false
function place(at: L.LatLng) {
  placedByUser = true
  emit('update:home', { latitude: at.lat, longitude: at.lng })
}

function draw(refit: boolean) {
  if (!map || !pins) return
  pins.clearLayers()
  const points: L.LatLngTuple[] = []
  // The outline does not take clicks, so the map under it can still be clicked to move the home.
  const area = props.buffer
    ? L.geoJSON(props.buffer, { interactive: false, style: { color: '#2563EB', weight: 1.5, fillOpacity: 0.08 } }).addTo(pins)
    : null
  for (const place of props.places) {
    const at: L.LatLngTuple = [place.latitude, place.longitude]
    points.push(at)
    L.marker(at, { icon: pin('place', escape(place.label ?? '')), title: place.name, alt: place.name })
      .bindPopup(`<strong>${escape(place.name)}</strong>${place.detail ? `<br>${escape(place.detail)}` : ''}`)
      .addTo(pins)
  }
  if (props.home) {
    const at: L.LatLngTuple = [props.home.latitude, props.home.longitude]
    points.push(at)
    const marker = L.marker(at, { icon: pin('home'), title: 'Tempat tinggal', alt: 'Tempat tinggal', draggable: props.editable, zIndexOffset: 1000 })
      .bindPopup('Tempat tinggal')
      .addTo(pins)
    marker.on('dragend', () => place(marker.getLatLng()))
  }
  if (!refit) return
  if (area) map.fitBounds(area.getBounds().extend(L.latLngBounds(points)), { padding: [16, 16] })
  else if (points.length > 1) map.fitBounds(points, { padding: [32, 32], maxZoom: 16 })
  else map.setView(points[0] ?? DEFAULT_CENTRE, points.length ? 15 : 12)
}

onMounted(() => {
  if (!container.value) return
  map = L.map(container.value, { scrollWheelZoom: false })
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map)
  pins = L.layerGroup().addTo(map)
  if (props.editable) {
    map.on('click', (event: L.LeafletMouseEvent) => place(event.latlng))
  }
  draw(true)
})

watch(() => [props.home, props.places, props.buffer], () => {
  draw(!placedByUser)
  placedByUser = false
}, { deep: true })

onBeforeUnmount(() => {
  map?.remove()
  map = null
})
</script>

<template>
  <div ref="container" class="location-map" role="application" :aria-label="props.label" />
</template>

<style>
.location-map {
  height: 320px;
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  /* Keeps the map's own stacking below the navigation bar and modals. */
  isolation: isolate;
}

.map-pin {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  font: 700 12px/1 var(--font-sans);
  color: #fff;
}

.map-pin--place { background: var(--color-primary); }

.map-pin--home {
  background: var(--color-danger);
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
}
</style>
