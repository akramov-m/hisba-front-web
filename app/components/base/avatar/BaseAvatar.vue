<script setup lang="ts">
import type { BaseAvatarProps } from '~/types/base'

withDefaults(defineProps<BaseAvatarProps>(), {
  src: null,
  size: 'md',
  square: false,
})
</script>

<template>
  <UAvatar
    :src="src ?? undefined"
    :alt="alt"
    :size="size"
    loading="lazy"
    :ui="{ root: square ? 'rounded-md' : 'rounded-full', image: 'object-contain' }"
    class="shrink-0 bg-elevated ring-1 ring-default"
  />
</template>
