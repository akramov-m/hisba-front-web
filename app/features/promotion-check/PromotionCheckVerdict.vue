<script setup lang="ts">
import { PROMOTION_CHECK_SOURCES, PROMOTION_CHECK_TONE_TILE, PROMOTION_CHECK_VERDICTS } from '~/constants/promotion-check'
import type { PromotionCheckVerdictProps } from '~/types/promotion-check'

const props = defineProps<PromotionCheckVerdictProps>()

const { t } = useI18n()
const { formatDateTime, formatPercent } = useNumberFormat()

const appearance = computed(() => PROMOTION_CHECK_VERDICTS[props.report.verdict] ?? PROMOTION_CHECK_VERDICTS.insufficient_data)
const checkedAt = computed(() => formatDateTime(props.report.checkedAt))
const sourceLabel = computed(() => t((PROMOTION_CHECK_SOURCES[props.report.claim.source] ?? PROMOTION_CHECK_SOURCES.manual).labelKey))
const confidence = computed(() => {
  const value = props.report.extraction?.confidence
  return value === undefined ? null : formatPercent(value * 100)
})
</script>

<template>
  <BasePanel>
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start">
      <span class="flex size-12 shrink-0 items-center justify-center rounded-xl ring-1" :class="PROMOTION_CHECK_TONE_TILE[appearance.color]">
        <component :is="appearance.icon" class="size-6" />
      </span>
      <div class="min-w-0 flex-1 space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          <BaseBadge :label="t(appearance.labelKey)" :color="appearance.color" />
          <BaseBadge :label="sourceLabel" variant="outline" />
          <BaseBadge v-if="confidence" :label="t('promotionCheck.verdict.confidence', { value: confidence })" variant="outline" />
        </div>
        <h2 class="text-h2 text-highlighted">
          {{ report.title }}
        </h2>
        <p class="text-body text-toned">
          {{ report.summary }}
        </p>
        <p v-if="checkedAt" class="text-caption text-dimmed tabular-nums">
          {{ t('promotionCheck.verdict.checkedAt', { date: checkedAt }) }}
        </p>
      </div>
    </div>
  </BasePanel>
</template>
