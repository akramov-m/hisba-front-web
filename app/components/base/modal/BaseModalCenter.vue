<script setup lang="ts">
import type { BaseModalCenterProps } from '~/types/base'

const props = withDefaults(defineProps<BaseModalCenterProps>(), { size: 'md', dismissible: true, dirty: false })
const open = defineModel<boolean>('open', { default: false })

const WIDTH = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' } as const

const { confirmOpen, close, requestClose, onOpenChange } = useModalGuard(open, {
  dismissible: () => props.dismissible,
  dirty: () => props.dirty,
})
</script>

<template>
  <UModal
    :open="open"
    :title="title"
    :description="description"
    :dismissible="dismissible"
    :close="dismissible"
    :ui="{
      content: `${WIDTH[props.size]} rounded-xl shadow-xl`,
      title: 'text-h3 text-highlighted',
      description: 'text-caption text-muted',
      footer: 'justify-end gap-2',
    }"
    @update:open="onOpenChange"
  >
    <template v-if="$slots.default" #body>
      <slot :close="requestClose" :done="close" />
    </template>

    <template v-if="$slots.footer" #footer>
      <slot name="footer" :close="requestClose" :done="close" />
    </template>
  </UModal>

  <BaseModalCloseConfirm v-model:open="confirmOpen" @confirm="close" />
</template>
