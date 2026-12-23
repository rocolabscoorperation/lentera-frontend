<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import eye from '@iconify-icons/lucide/eye'
import eyeOff from '@iconify-icons/lucide/eye-off'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'

// id, placeholder, autocomplete, and the aria attributes go to the input, not the wrapper.
defineOptions({ inheritAttrs: false })
const password = defineModel<string>({ required: true })
const visible = ref(false)
</script>

<template>
  <InputGroup class="h-11 border-muted-foreground">
    <InputGroupInput v-model="password" v-bind="$attrs" :type="visible ? 'text' : 'password'" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton
        type="button"
        size="icon-sm"
        :aria-label="visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
        :aria-pressed="visible"
        @click="visible = !visible"
      >
        <Icon :icon="visible ? eyeOff : eye" aria-hidden="true" />
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
