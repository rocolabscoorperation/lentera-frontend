<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import circleAlert from '@iconify-icons/lucide/circle-alert'
import circleCheck from '@iconify-icons/lucide/circle-check'
import info from '@iconify-icons/lucide/info'
import loaderCircle from '@iconify-icons/lucide/loader-circle'
import { toast } from 'vue-sonner'
import PasswordInput from '@/components/auth/PasswordInput.vue'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/stores/auth/auth'
import type { ApiError } from '@/types/api'
import { PHONE_PATTERN, normalizePhone } from '@/utils/phone'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const isDemo = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'

const form = ref({ phoneNumber: '', password: '' })
const errors = ref({ phoneNumber: '', password: '' })
const submitError = ref<string | null>(null)

function validate(): boolean {
  errors.value = { phoneNumber: '', password: '' }
  let valid = true
  if (!form.value.phoneNumber.trim()) {
    errors.value.phoneNumber = 'Nomor telepon wajib diisi'
    valid = false
  }
  else if (!PHONE_PATTERN.test(normalizePhone(form.value.phoneNumber))) {
    errors.value.phoneNumber = 'Masukkan nomor telepon yang valid'
    valid = false
  }
  if (!form.value.password) {
    errors.value.password = 'Kata sandi wajib diisi'
    valid = false
  }
  return valid
}

async function handleSubmit() {
  if (auth.isLoading || !validate()) return
  submitError.value = null
  try {
    await auth.login({ phoneNumber: form.value.phoneNumber, password: form.value.password })
    toast.success('Berhasil masuk.')
    const requested = route.query.redirect
    // Only return to an internal route that exists and is not a guest page.
    const target = typeof requested === 'string' && requested.startsWith('/') && !requested.startsWith('//') && !requested.includes('\\')
      ? router.resolve(requested) : null
    router.push(target?.name && target.name !== 'not-found' && !target.meta.requiresGuest ? target.fullPath : '/profile')
  } catch (e) {
    const error = e as ApiError
    submitError.value = error.status === 401
      ? 'Nomor telepon atau kata sandi tidak sesuai.'
      : error.message ?? 'Gagal masuk. Periksa kembali data Anda.'
  }
}
</script>

<template>
  <div>
    <h1 class="text-xl font-bold text-foreground">Masuk ke LENTERA</h1>
    <p class="mt-1.5 mb-6 text-sm text-muted-foreground">Gunakan nomor telepon yang telah terdaftar.</p>

    <form class="flex flex-col gap-5" novalidate @submit.prevent="handleSubmit">
      <Alert v-if="isDemo" class="rounded-md">
        <Icon :icon="info" aria-hidden="true" />
        <AlertDescription>
          <p class="m-0">Akun simulasi: <strong>081234567890</strong> · Kata sandi: <strong>Lentera123</strong></p>
        </AlertDescription>
      </Alert>
      <Alert v-if="route.query.registered === '1'" class="rounded-md">
        <Icon :icon="circleCheck" aria-hidden="true" />
        <AlertDescription>Pendaftaran berhasil. Silakan masuk menggunakan akun Anda.</AlertDescription>
      </Alert>
      <Alert v-if="submitError" variant="destructive" class="rounded-md">
        <Icon :icon="circleAlert" aria-hidden="true" />
        <AlertDescription>{{ submitError }}</AlertDescription>
      </Alert>

      <Field :data-invalid="!!errors.phoneNumber">
        <FieldLabel for="login-phone">Nomor Telepon</FieldLabel>
        <Input
          id="login-phone"
          v-model="form.phoneNumber"
          class="h-11 border-muted-foreground"
          type="tel"
          placeholder="Contoh: 08123456789"
          autocomplete="username"
          required
          :aria-invalid="!!errors.phoneNumber"
          :aria-describedby="errors.phoneNumber ? 'login-phone-error' : undefined"
        />
        <FieldError v-if="errors.phoneNumber" id="login-phone-error">{{ errors.phoneNumber }}</FieldError>
      </Field>

      <Field :data-invalid="!!errors.password">
        <FieldLabel for="login-password">Kata Sandi</FieldLabel>
        <PasswordInput
          id="login-password"
          v-model="form.password"
          placeholder="Masukkan kata sandi"
          autocomplete="current-password"
          required
          :aria-invalid="!!errors.password"
          :aria-describedby="errors.password ? 'login-password-error' : undefined"
        />
        <FieldError v-if="errors.password" id="login-password-error">{{ errors.password }}</FieldError>
      </Field>

      <Button type="submit" class="h-12 w-full text-base" :disabled="auth.isLoading" :aria-busy="auth.isLoading">
        <Icon v-if="auth.isLoading" :icon="loaderCircle" class="animate-spin" aria-hidden="true" />
        Masuk
      </Button>
    </form>

    <p class="mt-5 mb-0 text-center text-sm text-muted-foreground">
      Belum punya akun?
      <RouterLink to="/register">Daftar sekarang</RouterLink>
    </p>
  </div>
</template>
