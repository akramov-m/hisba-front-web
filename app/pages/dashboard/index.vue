<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import DashboardPanels from '~/features/dashboard/DashboardPanels.vue'
import DashboardPromotionRanking from '~/features/dashboard/DashboardPromotionRanking.vue'
import DashboardStats from '~/features/dashboard/DashboardStats.vue'
import { useSiteQuery } from '~/rest/query/site/site.query'

const { t } = useI18n()
const { apiErrorMessage } = useApiError()
const { useSiteOverviewQuery } = useSiteQuery()
const overview = useSiteOverviewQuery()

useHead({ title: () => t('dashboard.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('dashboard.title')" :description="t('dashboard.description')" />
    <BaseAlert
      v-if="overview.isError.value && !overview.data.value"
      :icon="IconCircleX"
      color="error"
      :title="t('dashboard.loadError')"
      :description="apiErrorMessage(overview.error.value)"
    />
    <DashboardStats :overview="overview.data.value ?? null" :loading="overview.isPending.value" />
    <DashboardPromotionRanking :ranking="overview.data.value?.promotionRanking ?? []" :loading="overview.isPending.value" />
    <DashboardPanels />
  </div>
</template>
