<script setup lang="ts">
import type { BaseDropdownMenuProps } from '~/types/base'

withDefaults(defineProps<BaseDropdownMenuProps>(), {
  side: 'bottom',
  align: 'end',
})
</script>

<template>
  <UDropdownMenu :items="items" :content="{ side, align, sideOffset: 8 }" :ui="{ content: 'min-w-44' }">
    <slot />
  </UDropdownMenu>
</template>
