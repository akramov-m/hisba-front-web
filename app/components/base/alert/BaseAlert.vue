<script setup lang="ts">
import type { BaseAlertProps } from '~/types/base'

withDefaults(defineProps<BaseAlertProps>(), {
  color: 'neutral',
  variant: 'subtle',
})
</script>

<template>
  <UAlert :title="title" :description="description" :icon="icon" :color="color" :variant="variant">
    <template v-if="$slots.actions" #actions>
      <slot name="actions" />
    </template>
  </UAlert>
</template>
