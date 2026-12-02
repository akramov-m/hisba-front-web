<script setup lang="ts">
import type { BaseEmptyStateProps } from '~/types/base'

withDefaults(defineProps<BaseEmptyStateProps>(), {
  plain: false,
})
</script>

<template>
  <div
    class="flex h-full min-h-56 flex-col items-center justify-center gap-3 rounded-lg px-6 py-10 text-center"
    :class="!plain && 'border border-dashed border-default'"
  >
    <span class="flex size-11 items-center justify-center rounded-full bg-elevated text-muted ring-1 ring-default">
      <component :is="icon" class="size-5" />
    </span>
    <div class="max-w-sm">
      <p class="text-h3 text-highlighted">
        {{ title }}
      </p>
      <p v-if="description" class="mt-1 text-body text-muted">
        {{ description }}
      </p>
    </div>
    <slot />
  </div>
</template>
