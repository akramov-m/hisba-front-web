<script setup lang="ts">
import type { BaseTooltipProps } from '~/types/base'

withDefaults(defineProps<BaseTooltipProps>(), {
  side: 'bottom',
})
</script>

<template>
  <UTooltip :text="text" :disabled="disabled" :content="{ side, sideOffset: 8 }" :delay-duration="150">
    <slot />
  </UTooltip>
</template>
