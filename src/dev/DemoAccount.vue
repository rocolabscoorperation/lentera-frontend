<script setup lang="ts">
import { Icon } from '@iconify/vue'
import info from '@iconify-icons/lucide/info'
import { Alert, AlertDescription } from '@/components/ui/alert'
</script>

<template>
  <Alert class="rounded-md">
    <Icon :icon="info" aria-hidden="true" />
    <AlertDescription>
      <p class="m-0">Akun simulasi: <strong>081234567890</strong> · Kata sandi: <strong>Lentera123</strong></p>
    </AlertDescription>
  </Alert>
</template>
