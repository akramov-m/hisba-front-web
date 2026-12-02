<script setup lang="ts">
import type { BaseStatProps } from '~/types/base'

withDefaults(defineProps<BaseStatProps>(), {
  loading: false,
})
</script>

<template>
  <div class="panel-surface flex min-w-0 flex-col gap-4 rounded-xl p-5">
    <div class="flex items-center justify-between gap-3">
      <span class="truncate text-body font-medium text-muted">{{ label }}</span>
      <span v-if="icon" class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
        <component :is="icon" class="size-4" />
      </span>
    </div>
    <div v-if="loading" class="space-y-2">
      <BaseSkeleton class="h-9 w-28" />
      <BaseSkeleton class="h-4 w-36" />
    </div>
    <div v-else class="min-w-0">
      <p class="truncate text-display text-highlighted tabular-nums">
        {{ value }}
      </p>
      <div v-if="$slots.hint" class="mt-1 flex min-w-0 items-center gap-1.5 truncate text-caption text-dimmed tabular-nums">
        <slot name="hint" />
      </div>
      <p v-else-if="hint" class="mt-1 truncate text-caption text-dimmed">
        {{ hint }}
      </p>
    </div>
  </div>
</template>
