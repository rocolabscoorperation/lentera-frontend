<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseDatePicker from '@/components/ui/BaseDatePicker.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import LocationMap from '@/components/map/LocationMap.vue'
import { DEFAULT_RADIUS_KM, homeBuffer, type MapPoint } from '@/utils/geo'
import type { ParentProfile, UpdateParentProfileRequest } from '@/types/profile/parent'
import type { Gender } from '@/types/common'
import { todayInputDate, calculateAge } from '@/utils/date'

interface Props {
  profile?: ParentProfile | null
  phoneNumber?: string | null
  isLoading?: boolean
  error?: string | null
}

const props = withDefaults(defineProps<Props>(), {
  profile: null,
  isLoading: false,
  error: null,
})

const emit = defineEmits<{
  submit: [data: UpdateParentProfileRequest]
}>()

const genderOptions = [
  { value: '', label: 'Tidak diisi' },
  { value: 'Laki-laki', label: 'Laki-laki' },
  { value: 'Perempuan', label: 'Perempuan' },
]

const form = ref({
  name: '',
  birthDate: '',
  gender: '' as Gender | '',
  address: '',
  latitude: null as number | null,
  longitude: null as number | null,
})
const locationStatus = ref<string | null>(null)
const locating = ref(false)

const home = computed(() => form.value.latitude != null && form.value.longitude != null
  ? { latitude: form.value.latitude, longitude: form.value.longitude } : null)

function setHome(point: MapPoint | null, status: string) {
  form.value.latitude = point?.latitude ?? null
  form.value.longitude = point?.longitude ?? null
  locationStatus.value = status
}

const errors = ref({ name: '', birthDate: '' })

watch(
  () => props.profile,
  (p) => {
    if (p) {
      form.value.name = p.name ?? ''
      form.value.birthDate = p.birthDate?.slice(0, 10) ?? ''
      form.value.gender = p.gender ?? ''
      form.value.address = p.address ?? ''
      form.value.latitude = p.latitude ?? null
      form.value.longitude = p.longitude ?? null
    }
  },
  { immediate: true },
)

// Drop a field's error once the user corrects it; a stale message would also hide the age hint.
watch(() => form.value.name, () => { errors.value.name = '' })
watch(() => form.value.birthDate, () => { errors.value.birthDate = '' })

const derivedAge = () => {
  const a = calculateAge(form.value.birthDate)
  return a !== null ? `${a} tahun` : null
}

function validate(): boolean {
  errors.value = { name: '', birthDate: '' }
  let valid = true

  if (!form.value.name.trim()) { errors.value.name = 'Nama wajib diisi'; valid = false }
  if (form.value.birthDate > todayInputDate()) { errors.value.birthDate = 'Tanggal lahir tidak boleh melewati hari ini'; valid = false }

  return valid
}

function handleSubmit() {
  if (!validate()) return
  emit('submit', {
    name: form.value.name.trim(),
    birthDate: form.value.birthDate || undefined,
    gender: form.value.gender || undefined,
    address: form.value.address.trim() || undefined,
    latitude: form.value.latitude ?? undefined,
    longitude: form.value.longitude ?? undefined,
  })
}

function requestLocation() {
  if (!navigator.geolocation) {
    locationStatus.value = 'Perangkat ini tidak mendukung lokasi. Alamat tetap dapat diisi secara manual.'
    return
  }
  locating.value = true
  locationStatus.value = null
  navigator.geolocation.getCurrentPosition(
    (position) => {
      setHome(position.coords, 'Lokasi berhasil ditambahkan. Simpan profil untuk mengirimkannya.')
      locating.value = false
    },
    () => {
      locationStatus.value = 'Lokasi tidak dapat diakses. Anda tetap dapat mengisi alamat secara manual.'
      locating.value = false
    },
    { enableHighAccuracy: false, timeout: 10000 },
  )
}
</script>

<template>
  <form @submit.prevent="handleSubmit" novalidate>
    <div class="parent-form">
      <BaseAlert v-if="props.error" variant="danger">{{ props.error }}</BaseAlert>

      <!-- Phone number (read-only — from users table) -->
      <div class="form-field">
        <label class="form-label">Nomor telepon <span class="form-badge">Akun</span></label>
        <p class="form-readonly">{{ props.phoneNumber ?? '—' }}</p>
        <p class="form-hint-text">Nomor telepon tidak dapat diubah dari halaman ini.</p>
      </div>

      <BaseInput
        v-model="form.name"
        label="Nama lengkap"
        placeholder="Masukkan nama lengkap"
        :error="errors.name"
        required
      />

      <BaseDatePicker
        v-model="form.birthDate"
        label="Tanggal lahir"
        :max="todayInputDate()"
        :hint="derivedAge() ? `Usia saat ini: ${derivedAge()}` : undefined"
        :error="errors.birthDate"
      />

      <BaseSelect
        v-model="form.gender"
        label="Jenis kelamin"
        :options="genderOptions"
      />

      <BaseInput
        v-model="form.address"
        label="Alamat"
        placeholder="Masukkan alamat (opsional)"
      />

      <div class="location-field">
        <p class="form-label">Lokasi tempat tinggal (opsional)</p>
        <p class="form-hint-text">
          Ketuk peta untuk menandai tempat tinggal, geser penandanya, atau gunakan lokasi perangkat.
          Lokasi digunakan untuk mencari sekolah terdekat dan dikirim saat profil disimpan.
          Lingkaran menunjukkan jarak {{ DEFAULT_RADIUS_KM }} km dari tempat tinggal.
        </p>
        <LocationMap
          :home="home"
          :buffer="home ? homeBuffer(home, DEFAULT_RADIUS_KM) : null"
          editable
          label="Peta lokasi tempat tinggal"
          @update:home="setHome($event, 'Lokasi ditandai di peta. Simpan profil untuk mengirimkannya.')"
        />
        <div class="location-actions">
          <BaseButton type="button" variant="secondary" :loading="locating" @click="requestLocation">
            Gunakan lokasi perangkat
          </BaseButton>
          <BaseButton v-if="home" type="button" variant="ghost" @click="setHome(null, 'Lokasi dihapus. Simpan profil untuk menerapkannya.')">
            Hapus lokasi
          </BaseButton>
        </div>
        <p v-if="locationStatus" class="form-hint-text" role="status">{{ locationStatus }}</p>
      </div>

      <div class="parent-form-actions">
        <BaseButton type="submit" variant="primary" full :loading="props.isLoading">
          Simpan profil
        </BaseButton>
      </div>
    </div>
  </form>
</template>

<style scoped>
.location-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }

.parent-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.parent-form-actions {
  padding-top: 0.5rem;
}

.form-field { display: flex; flex-direction: column; gap: 0.375rem; }
.form-label {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text-2);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.form-badge {
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--color-surface-2);
  color: var(--color-muted);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
}

.form-readonly {
  font-size: 1rem;
  color: var(--color-text);
  padding: 0.6875rem 0.875rem;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin: 0;
  min-height: 44px;
  display: flex;
  align-items: center;
}

.form-hint-text {
  font-size: 0.875rem;
  color: var(--color-muted);
  margin: 0;
}
.location-field { display: flex; flex-direction: column; align-items: flex-start; gap: 0.5rem; }
.location-field p { margin: 0; }
</style>
