<script setup lang="ts">
import type { BaseSwitchProps } from '~/types/base'

defineProps<BaseSwitchProps>()

const model = defineModel<boolean>({ default: false })
</script>

<template>
  <UFormField :name="name">
    <USwitch v-model="model" :label="label" :description="description" :disabled="disabled" size="lg" />
  </UFormField>
</template>
