<script setup lang="ts">
import type { BaseBadgeProps } from '~/types/base'

withDefaults(defineProps<BaseBadgeProps>(), {
  color: 'neutral',
  variant: 'subtle',
  size: 'md',
})
</script>

<template>
  <UBadge :label="label" :color="color" :variant="variant" :size="size" :icon="icon" class="tabular-nums" />
</template>
