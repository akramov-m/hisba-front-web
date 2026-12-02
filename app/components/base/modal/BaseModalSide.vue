<script setup lang="ts">
import type { BaseModalSideProps } from '~/types/base'

const props = withDefaults(defineProps<BaseModalSideProps>(), { size: 'md', dismissible: true, dirty: false })
const open = defineModel<boolean>('open', { default: false })

const WIDTH = { md: 'max-w-md', lg: 'max-w-xl', xl: 'max-w-3xl' } as const

const { confirmOpen, close, requestClose, onOpenChange } = useModalGuard(open, {
  dismissible: () => props.dismissible,
  dirty: () => props.dirty,
})
</script>

<template>
  <USlideover
    :open="open"
    side="right"
    :title="title"
    :description="description"
    :dismissible="dismissible"
    :close="dismissible"
    :ui="{
      content: `${WIDTH[props.size]} w-full shadow-xl`,
      title: 'text-h3 text-highlighted',
      description: 'text-caption text-muted',
      body: 'overflow-y-auto overscroll-contain',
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
  </USlideover>

  <BaseModalCloseConfirm v-model:open="confirmOpen" @confirm="close" />
</template>
