<script setup lang="ts">
import type { BasePanelProps } from '~/types/base'

defineProps<BasePanelProps>()
</script>

<template>
  <section class="panel-surface flex min-w-0 flex-col rounded-xl">
    <div v-if="title || $slots.actions" class="flex items-start justify-between gap-3 border-b border-default px-5 py-4">
      <div class="min-w-0">
        <h2 v-if="title" class="truncate text-h3 text-highlighted">
          {{ title }}
        </h2>
        <p v-if="description" class="mt-0.5 truncate text-caption text-muted">
          {{ description }}
        </p>
      </div>
      <div v-if="$slots.actions" class="flex shrink-0 items-center gap-2">
        <slot name="actions" />
      </div>
    </div>
    <div class="flex-1 p-5">
      <slot />
    </div>
  </section>
</template>
