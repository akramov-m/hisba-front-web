<script setup lang="ts">
import type { AuthCardProps } from '~/types/common'

defineProps<AuthCardProps>()
</script>

<template>
  <section class="panel-surface rounded-2xl p-6 sm:p-8">
    <div class="mb-6 space-y-1.5">
      <h1 class="text-h1 text-highlighted">
        {{ title }}
      </h1>
      <p v-if="description" class="text-body text-muted">
        {{ description }}
      </p>
    </div>
    <slot />
    <div v-if="$slots.footer" class="mt-6 border-t border-default pt-5 text-center text-body text-muted">
      <slot name="footer" />
    </div>
  </section>
</template>
