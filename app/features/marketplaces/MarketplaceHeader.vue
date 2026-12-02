<script setup lang="ts">
import type { MarketplaceHeaderProps } from '~/types/marketplaces'

defineProps<MarketplaceHeaderProps>()

const { t } = useI18n()
</script>

<template>
  <div class="flex min-w-0 items-center gap-4">
    <BaseAvatar :src="logoUrl" :alt="name" size="xl" square />
    <BasePageTitle class="min-w-0 flex-1" :title="name" :description="t('marketplaces.description')" />
  </div>
</template>
