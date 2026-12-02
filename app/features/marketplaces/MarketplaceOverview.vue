<script setup lang="ts">
import IconLayoutDashboard from '~/components/icons/IconLayoutDashboard.vue'
import MarketplacePromotionChart from '~/features/marketplaces/MarketplacePromotionChart.vue'
import MarketplaceStats from '~/features/marketplaces/MarketplaceStats.vue'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { MarketplaceOverviewProps } from '~/types/marketplaces'

const props = defineProps<MarketplaceOverviewProps>()

const { t } = useI18n()
const { apiErrorMessage } = useApiError()
const { useSiteDashboardQuery } = useSiteQuery()
const dashboard = useSiteDashboardQuery(() => props.siteId, () => props.range)

const loading = computed(() => dashboard.isPending.value)
const promotions = computed(() => dashboard.data.value?.promotions ?? [])
</script>

<template>
  <BaseEmptyState
    v-if="dashboard.isError.value && !dashboard.data.value"
    :icon="IconLayoutDashboard"
    :title="t('marketplaces.loadDashboardError')"
    :description="apiErrorMessage(dashboard.error.value)"
  />
  <div v-else class="space-y-4 transition-opacity ease-smooth" :class="dashboard.isPlaceholderData.value && 'opacity-60'">
    <MarketplaceStats :dashboard="dashboard.data.value ?? null" :loading="loading" />
    <MarketplacePromotionChart :promotions="promotions" :loading="loading" />
  </div>
</template>
