<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import circleAlert from '@iconify-icons/lucide/circle-alert'
import loaderCircle from '@iconify-icons/lucide/loader-circle'
import { toast } from 'vue-sonner'
import PasswordInput from '@/components/auth/PasswordInput.vue'
import DataConsent from '@/components/ui/DataConsent.vue'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/stores/auth/auth'
import type { ApiError } from '@/types/api'
import { PHONE_PATTERN, normalizePhone } from '@/utils/phone'

const router = useRouter()
const auth = useAuthStore()

const form = ref({ phoneNumber: '', password: '', confirmPassword: '', consent: false })
const errors = ref({ phoneNumber: '', password: '', confirmPassword: '', consent: '' })
const submitError = ref<string | null>(null)

function validate(): boolean {
  errors.value = { phoneNumber: '', password: '', confirmPassword: '', consent: '' }
  let valid = true

  if (!form.value.phoneNumber.trim()) {
    errors.value.phoneNumber = 'Nomor telepon wajib diisi'
    valid = false
  }
  else if (!PHONE_PATTERN.test(normalizePhone(form.value.phoneNumber))) {
    errors.value.phoneNumber = 'Masukkan nomor telepon yang valid'
    valid = false
  }
  // The backend (bcrypt) limits a password to 72 bytes, which is 72 characters unless it has
  // accented letters or emoji. The length is checked in bytes, and the message speaks of characters.
  if ([...form.value.password].length < 8) {
    errors.value.password = 'Kata sandi paling sedikit 8 karakter'
    valid = false
  }
  else if (new TextEncoder().encode(form.value.password).length > 72) {
    errors.value.password = 'Kata sandi paling banyak 72 karakter'
    valid = false
  }
  if (form.value.password !== form.value.confirmPassword) {
    errors.value.confirmPassword = 'Konfirmasi kata sandi tidak sesuai'
    valid = false
  }
  // Nothing is sent to the API until the user has agreed to the data-use notice.
  if (!form.value.consent) {
    errors.value.consent = 'Centang persetujuan ini untuk membuat akun'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (auth.isLoading || !validate()) return
  submitError.value = null
  try {
    const authenticated = await auth.register({ phoneNumber: form.value.phoneNumber, password: form.value.password })
    toast.success('Pendaftaran berhasil.')
    router.push(authenticated ? '/profile' : '/login?registered=1')
  } catch (e) {
    const error = e as ApiError
    // The backend answers 409 for a phone number that already has an account.
    if (error.status === 409) errors.value.phoneNumber = 'Nomor telepon sudah terdaftar. Silakan masuk.'
    else submitError.value = error.message ?? 'Gagal mendaftar. Silakan coba lagi.'
  }
}
</script>

<template>
  <div>
    <p class="eyebrow">Daftar</p>
    <h1 class="text-foreground">Buat akun LENTERA</h1>
    <p class="mt-2 mb-6 text-muted-foreground">Buat akun untuk memulai asesmen anak Anda.</p>

    <form class="flex flex-col gap-5" novalidate @submit.prevent="handleSubmit">
      <Alert v-if="submitError" variant="destructive" class="rounded-md">
        <Icon :icon="circleAlert" aria-hidden="true" />
        <AlertDescription>{{ submitError }}</AlertDescription>
      </Alert>

      <Field :data-invalid="!!errors.phoneNumber">
        <FieldLabel for="register-phone">Nomor telepon</FieldLabel>
        <Input
          id="register-phone"
          v-model="form.phoneNumber"
          class="h-11 border-muted-foreground"
          type="tel"
          placeholder="Contoh: 08123456789"
          autocomplete="username"
          required
          :aria-invalid="!!errors.phoneNumber"
          :aria-describedby="errors.phoneNumber ? 'register-phone-error' : undefined"
        />
        <FieldError v-if="errors.phoneNumber" id="register-phone-error">{{ errors.phoneNumber }}</FieldError>
      </Field>

      <Field :data-invalid="!!errors.password">
        <FieldLabel for="register-password">Kata sandi</FieldLabel>
        <PasswordInput
          id="register-password"
          v-model="form.password"
          placeholder="Minimal 8 karakter"
          autocomplete="new-password"
          required
          :aria-invalid="!!errors.password"
          :aria-describedby="errors.password ? 'register-password-error' : undefined"
        />
        <FieldError v-if="errors.password" id="register-password-error">{{ errors.password }}</FieldError>
      </Field>

      <Field :data-invalid="!!errors.confirmPassword">
        <FieldLabel for="register-confirm">Konfirmasi kata sandi</FieldLabel>
        <PasswordInput
          id="register-confirm"
          v-model="form.confirmPassword"
          placeholder="Ulangi kata sandi"
          autocomplete="new-password"
          required
          :aria-invalid="!!errors.confirmPassword"
          :aria-describedby="errors.confirmPassword ? 'register-confirm-error' : undefined"
        />
        <FieldError v-if="errors.confirmPassword" id="register-confirm-error">{{ errors.confirmPassword }}</FieldError>
      </Field>

      <DataConsent
        id="register-consent"
        v-model="form.consent"
        label="Saya sudah membaca pemberitahuan ini dan setuju data saya disimpan dan digunakan untuk keperluan tersebut."
        :error="errors.consent"
      >
        LENTERA menyimpan nomor telepon, profil Anda, data anak, dan jawaban asesmen yang Anda isi. Data ini digunakan
        untuk menyusun hasil asesmen dan rekomendasi sekolah, dan hanya dapat dibuka melalui akun Anda.
      </DataConsent>

      <Button type="submit" class="h-12 w-full text-base" :disabled="auth.isLoading" :aria-busy="auth.isLoading">
        <Icon v-if="auth.isLoading" :icon="loaderCircle" class="animate-spin" aria-hidden="true" />
        Daftar
      </Button>
    </form>

    <p class="mt-5 mb-0 text-center text-sm text-muted-foreground">
      Sudah punya akun?
      <RouterLink to="/login">Masuk</RouterLink>
    </p>
  </div>
</template>
