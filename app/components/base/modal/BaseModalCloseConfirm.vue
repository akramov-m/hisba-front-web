<script setup lang="ts">
import type { BaseModalCloseConfirmEmits } from '~/types/base'

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<BaseModalCloseConfirmEmits>()

const { t } = useI18n()
</script>

<template>
  <UModal
    v-model:open="open"
    :title="t('base.closeConfirmTitle')"
    :description="t('base.closeConfirmDescription')"
    :ui="{ content: 'max-w-sm rounded-xl shadow-xl', title: 'text-h3 text-highlighted', description: 'text-body text-muted', footer: 'justify-end gap-2' }"
  >
    <template #footer>
      <UButton :label="t('base.closeConfirmStay')" color="neutral" variant="outline" @click="open = false" />
      <UButton :label="t('base.closeConfirmLeave')" color="error" @click="emit('confirm')" />
    </template>
  </UModal>
</template>
