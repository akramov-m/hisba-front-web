<script setup lang="ts">
import type { BasePageTitleProps } from '~/types/base'

defineProps<BasePageTitleProps>()
</script>

<template>
  <header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div class="min-w-0">
      <h1 class="text-h1 text-highlighted">
        {{ title }}
      </h1>
      <p v-if="description" class="mt-1 text-body text-muted">
        {{ description }}
      </p>
    </div>
    <div v-if="$slots.actions" class="flex shrink-0 flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </header>
</template>
