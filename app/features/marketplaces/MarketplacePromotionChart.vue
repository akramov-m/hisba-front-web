<script setup lang="ts">
import IconTag from '~/components/icons/IconTag.vue'
import { MARKETPLACE_CHART_HEIGHT } from '~/constants/marketplaces'
import type { ChartSeries } from '~/types/base'
import type { MarketplacePromotionChartProps } from '~/types/marketplaces'

const props = defineProps<MarketplacePromotionChartProps>()

const { t } = useI18n()

const onSaleSeries = computed<ChartSeries>(() => ({
  name: t('marketplaces.chart.onSale'),
  points: props.promotions.map(day => [day.date, day.onSaleProducts]),
}))

const discountSeries = computed<ChartSeries>(() => ({
  name: t('marketplaces.chart.discount'),
  points: props.promotions.map(day => [day.date, day.averageDiscountPercent]),
}))
</script>

<template>
  <BasePanel :title="t('marketplaces.chart.title')" :description="t('marketplaces.chart.description')">
    <BaseBarChart
      :bars="onSaleSeries"
      :trend="discountSeries"
      trend-unit="percent"
      :label="t('marketplaces.chart.title')"
      :height="MARKETPLACE_CHART_HEIGHT"
      :loading="loading"
    >
      <template #empty>
        <BaseEmptyState :icon="IconTag" :title="t('marketplaces.chart.empty')" :description="t('marketplaces.chart.emptyHint')" />
      </template>
    </BaseBarChart>
  </BasePanel>
</template>
