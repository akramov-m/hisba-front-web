<script setup lang="ts">
import type { BaseDropdownMenuProps } from '~/types/base'

const props = withDefaults(defineProps<BaseDropdownMenuProps>(), {
  side: 'bottom',
  align: 'end',
  wide: false,
})

const content = computed(() => ({ side: props.side, align: props.align, sideOffset: 8 }))
const ui = computed(() => ({ content: props.wide ? 'w-64' : 'min-w-44' }))
</script>

<template>
  <UDropdownMenu :items="items" :content="content" :ui="ui">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </UDropdownMenu>
</template>
