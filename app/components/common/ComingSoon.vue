<script setup lang="ts">
import type { ComingSoonProps } from '~/types/common'

defineProps<ComingSoonProps>()

const { t } = useI18n()
</script>

<template>
  <BaseEmptyState :icon="icon" :title="t('comingSoon.title')" :description="t('comingSoon.description')" />
</template>
