<script setup lang="ts">
import { PROMOTION_CHECK_EMPTY_VALUE } from '~/constants/promotion-check'
import type { PromotionCheckAnalysisProps } from '~/types/promotion-check'

const props = defineProps<PromotionCheckAnalysisProps>()

const { t } = useI18n()
const { formatMoney, formatDecimalPercent, formatInstantDate } = useNumberFormat()

function orEmpty(value: string | null): string {
  return value ?? PROMOTION_CHECK_EMPTY_VALUE
}

const promotionStartHint = computed(() => {
  const date = formatInstantDate(props.analysis.promotionStart)
  if (!date) {
    return t('promotionCheck.analysis.promotionStartUnknown')
  }
  return props.analysis.promotionStartObserved
    ? t('promotionCheck.analysis.promotionStart', { date })
    : t('promotionCheck.analysis.promotionStartAssumed', { date })
})

const referenceHint = computed(() => {
  const start = formatInstantDate(props.analysis.windowStart)
  const end = formatInstantDate(props.analysis.windowEnd)
  if (!props.analysis.referencePrice || !start || !end) {
    return t('promotionCheck.analysis.referenceMissing')
  }
  return t('promotionCheck.analysis.referenceWindow', { start, end })
})

const realDiscountLower = computed(() => {
  const advertised = props.analysis.advertisedDiscountPercent
  const real = props.analysis.realDiscountPercent
  return advertised !== null && real !== null && Number(real) < Number(advertised)
})
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
    <BaseStat :label="t('promotionCheck.analysis.promoPrice')" :value="orEmpty(formatMoney(analysis.promoPrice, currency))" :hint="promotionStartHint" />

    <BaseStat :label="t('promotionCheck.analysis.shownOldPrice')" :value="orEmpty(formatMoney(analysis.shownOldPrice, currency))" :hint="t('promotionCheck.analysis.shownOldPriceHint')" />

    <BaseStat :label="t('promotionCheck.analysis.referencePrice')" :value="orEmpty(formatMoney(analysis.referencePrice, currency))" :hint="referenceHint" />

    <BaseStat :label="t('promotionCheck.analysis.advertisedDiscount')" :value="orEmpty(formatDecimalPercent(analysis.advertisedDiscountPercent))" :hint="t('promotionCheck.analysis.advertisedDiscountHint')" />

    <BaseStat :label="t('promotionCheck.analysis.realDiscount')" :value="orEmpty(formatDecimalPercent(analysis.realDiscountPercent))">
      <template #hint>
        <span class="truncate" :class="realDiscountLower && 'font-medium text-error'">
          {{ t('promotionCheck.analysis.realDiscountHint') }}
        </span>
      </template>
    </BaseStat>
  </div>
</template>
