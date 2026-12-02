<script setup lang="ts">
import type { BaseButtonProps } from '~/types/base'

withDefaults(defineProps<BaseButtonProps>(), {
  type: 'button',
  color: 'primary',
  variant: 'solid',
  size: 'md',
})
</script>

<template>
  <UButton
    :label="label"
    :type="type"
    :icon="icon"
    :color="color"
    :variant="variant"
    :size="size"
    :square="square"
    :loading="loading"
    :disabled="disabled"
    :block="block"
    :aria-label="ariaLabel"
    :to="to"
    :target="target"
  >
    <slot />
  </UButton>
</template>
