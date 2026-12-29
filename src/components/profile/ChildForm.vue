<script setup lang="ts">
import { ref, watch } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseDatePicker from '@/components/ui/BaseDatePicker.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import DataConsent from '@/components/ui/DataConsent.vue'
import type { Child, CreateChildRequest } from '@/types/profile/child'
import type { Gender } from '@/types/common'
import { todayInputDate } from '@/utils/date'
import { communicationModes } from '@/content/instrument'

interface Props {
  child?: Child | null
  isLoading?: boolean
  error?: string | null
}

const props = withDefaults(defineProps<Props>(), {
  child: null,
  isLoading: false,
  error: null,
})

const emit = defineEmits<{
  submit: [data: CreateChildRequest]
  cancel: []
}>()

const genderOptions = [
  { value: 'Laki-laki', label: 'Laki-laki' },
  { value: 'Perempuan', label: 'Perempuan' },
]

const form = ref({
  name: '',
  birthDate: '',
  gender: '' as Gender | '',
  communicationModes: [] as string[],
  communicationOther: '',
})
// "Lainnya" is ticked for a child who already has a description of their own.
const hasOther = ref(false)
// Asked when a child is added; a child being edited was saved with this consent already.
const consent = ref(false)

const errors = ref({
  name: '',
  birthDate: '',
  gender: '',
  consent: '',
})

// Populate form if editing
watch(
  () => props.child,
  (child) => {
    if (child) {
      form.value.name = child.name ?? ''
      form.value.birthDate = child.birthDate?.slice(0, 10) ?? ''
      form.value.gender = (child.gender ?? '') as Gender | ''
      form.value.communicationModes = [...(child.communicationModes ?? [])]
      form.value.communicationOther = child.communicationOther ?? ''
    } else {
      form.value = { name: '', birthDate: '', gender: '', communicationModes: [], communicationOther: '' }
    }
    hasOther.value = !!form.value.communicationOther
    consent.value = false
  },
  { immediate: true },
)

// A message goes away once its field is filled in, instead of staying until the next submit.
watch(() => form.value.name, () => { errors.value.name = '' })
watch(() => form.value.birthDate, () => { errors.value.birthDate = '' })
watch(() => form.value.gender, () => { errors.value.gender = '' })
watch(consent, () => { errors.value.consent = '' })

function validate(): boolean {
  errors.value = { name: '', birthDate: '', gender: '', consent: '' }
  let valid = true

  if (!form.value.name.trim()) {
    errors.value.name = 'Nama anak wajib diisi'
    valid = false
  }
  if (!form.value.birthDate) {
    errors.value.birthDate = 'Tanggal lahir wajib diisi'
    valid = false
  }
  else if (form.value.birthDate > todayInputDate()) {
    errors.value.birthDate = 'Tanggal lahir tidak boleh melewati hari ini'
    valid = false
  }
  if (!form.value.gender) {
    errors.value.gender = 'Jenis kelamin wajib dipilih'
    valid = false
  }
  if (!props.child && !consent.value) {
    errors.value.consent = 'Centang persetujuan ini untuk menyimpan data anak'
    valid = false
  }

  return valid
}

function handleSubmit() {
  if (!validate()) return
  emit('submit', {
    name: form.value.name.trim(),
    birthDate: form.value.birthDate,
    gender: form.value.gender as Gender,
    communicationModes: form.value.communicationModes,
    communicationOther: hasOther.value ? form.value.communicationOther.trim() : '',
  })
}
</script>

<template>
  <form @submit.prevent="handleSubmit" novalidate>
    <div class="child-form">
      <BaseAlert v-if="props.error" variant="danger">{{ props.error }}</BaseAlert>

      <BaseInput
        v-model="form.name"
        label="Nama anak"
        placeholder="Masukkan nama lengkap"
        :error="errors.name"
        required
        autocomplete="off"
      />

      <BaseDatePicker
        v-model="form.birthDate"
        label="Tanggal lahir"
        :max="todayInputDate()"
        :error="errors.birthDate"
        required
      />

      <BaseSelect
        v-model="form.gender"
        label="Jenis kelamin"
        placeholder="Pilih jenis kelamin"
        :options="genderOptions"
        :error="errors.gender"
        required
      />

      <fieldset class="communication">
        <legend>Bagaimana anak biasanya berkomunikasi? <span>(opsional)</span></legend>
        <p class="fine">
          Boleh pilih lebih dari satu. Isian ini tidak memengaruhi rekomendasi, tetapi akan ditampilkan di laporan
          sebagai informasi untuk membantu sekolah menyiapkan dukungan.
        </p>
        <label v-for="mode in communicationModes" :key="mode.value" class="communication-option">
          <input v-model="form.communicationModes" type="checkbox" :value="mode.value" />
          {{ mode.label }}
        </label>
        <label class="communication-option">
          <input v-model="hasOther" type="checkbox" />
          Lainnya
        </label>
        <BaseInput
          v-if="hasOther"
          v-model="form.communicationOther"
          label="Cara komunikasi lainnya"
          maxlength="100"
          autocomplete="off"
        />
      </fieldset>

      <DataConsent
        v-if="!props.child"
        id="child-consent"
        v-model="consent"
        label="Saya setuju data anak ini disimpan dan digunakan untuk keperluan tersebut."
        :error="errors.consent"
      >
        LENTERA menyimpan nama, tanggal lahir, jenis kelamin, dan cara komunikasi anak. Data ini digunakan untuk
        menyusun hasil asesmen dan rekomendasi sekolah, dan hanya dapat dibuka melalui akun Anda.
      </DataConsent>

      <div class="child-form-actions">
        <BaseButton type="button" variant="ghost" @click="emit('cancel')">
          Batal
        </BaseButton>
        <BaseButton type="submit" variant="primary" :loading="props.isLoading">
          {{ props.child ? 'Simpan perubahan' : 'Tambah anak' }}
        </BaseButton>
      </div>
    </div>
  </form>
</template>

<style scoped>
.child-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.communication { display: grid; gap: 0.25rem; margin: 0; padding: 1rem 0 0; border: 0; border-top: 1px solid var(--color-border); min-width: 0; }
.communication legend { float: left; width: 100%; padding: 0; font-weight: 600; color: var(--color-text); }
.communication legend span { font-weight: 400; color: var(--color-muted); }
.communication .fine { clear: both; margin-bottom: 0.5rem; }
.communication-option { display: flex; align-items: center; gap: 0.625rem; min-height: 44px; color: var(--color-text-2); cursor: pointer; }
.communication-option input { width: 1.125rem; height: 1.125rem; flex-shrink: 0; accent-color: var(--color-primary); }

.child-form-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  padding-top: 0.5rem;
}
</style>
