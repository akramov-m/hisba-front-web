<script setup lang="ts">
import type { BaseDrawerProps } from '~/types/base'

withDefaults(defineProps<BaseDrawerProps>(), {
  side: 'left',
})

const open = defineModel<boolean>('open', { default: false })
</script>

<template>
  <USlideover
    v-model:open="open"
    :side="side"
    :title="title"
    :close="false"
    :ui="{ content: 'glass max-w-72 ring-0 border-r border-default', header: 'sr-only', body: 'p-0 sm:p-0' }"
  >
    <template #body>
      <slot />
    </template>
  </USlideover>
</template>
