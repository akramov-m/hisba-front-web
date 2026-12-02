<script setup lang="ts">
import IconTrendingUp from '~/components/icons/IconTrendingUp.vue'
import { PROMOTION_CHECK_CHART_HEIGHT } from '~/constants/promotion-check'
import type { ChartSeries } from '~/types/base'
import type { PromotionCheckHistoryProps } from '~/types/promotion-check'

const props = defineProps<PromotionCheckHistoryProps>()

const { t } = useI18n()

function toAmount(value: string | null): number | null {
  return value === null || value === '' ? null : Number(value)
}

const series = computed<ChartSeries[]>(() => {
  const price: ChartSeries = {
    name: t('promotionCheck.history.price'),
    points: props.history.map(point => [point.at, toAmount(point.amount)]),
  }
  const result = [price]

  if (props.history.some(point => point.oldAmount !== null)) {
    result.push({
      name: t('promotionCheck.history.oldPrice'),
      points: props.history.map(point => [point.at, toAmount(point.oldAmount)]),
    })
  }

  const reference = toAmount(props.analysis?.referencePrice ?? null)
  const windowStart = props.analysis?.windowStart
  const windowEnd = props.analysis?.windowEnd
  if (reference !== null && windowStart && windowEnd) {
    result.push({
      name: t('promotionCheck.history.reference'),
      points: [[windowStart, reference], [windowEnd, reference]],
    })
  }

  return result
})
</script>

<template>
  <BasePanel :title="t('promotionCheck.history.title')" :description="t('promotionCheck.history.description')">
    <BaseStepChart
      :series="series"
      :label="t('promotionCheck.history.title')"
      :currency="currency"
      :height="PROMOTION_CHECK_CHART_HEIGHT"
      zoom
    >
      <template #empty>
        <BaseEmptyState plain :icon="IconTrendingUp" :title="t('promotionCheck.history.empty')" />
      </template>
    </BaseStepChart>
  </BasePanel>
</template>
