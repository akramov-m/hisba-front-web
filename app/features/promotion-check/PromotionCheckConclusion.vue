<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconScanLine from '~/components/icons/IconScanLine.vue'
import { PROMOTION_CHECK_EMPTY_VALUE, PROMOTION_CHECK_SOURCES, PROMOTION_CHECK_TONE_TILE, PROMOTION_CHECK_VERDICTS } from '~/constants/promotion-check'
import type { PromotionCheckConclusionProps } from '~/types/promotion-check'

const props = defineProps<PromotionCheckConclusionProps>()

const { t } = useI18n()
const { formatPercent, formatMoney, formatDecimalPercent } = useNumberFormat()
const { formatDateTime } = useDate()

const appearance = computed(() => (props.report ? PROMOTION_CHECK_VERDICTS[props.report.verdict] ?? PROMOTION_CHECK_VERDICTS.insufficient_data : null))
const checkedAt = computed(() => formatDateTime(props.report?.checkedAt))
const sourceLabel = computed(() => {
  const source = props.report?.claim.source
  return source ? t((PROMOTION_CHECK_SOURCES[source] ?? PROMOTION_CHECK_SOURCES.manual).labelKey) : ''
})
const confidence = computed(() => {
  const value = props.report?.extraction?.confidence
  return value === undefined ? null : formatPercent(value * 100)
})

const claimProduct = computed(() => {
  const claim = props.report?.claim
  if (!claim) {
    return ''
  }
  return [claim.storeName, claim.brand, claim.model].filter(Boolean).join(' · ') || claim.productName || ''
})

const claimPrices = computed(() => {
  const claim = props.report?.claim
  if (!claim) {
    return []
  }
  return [
    { label: t('promotionCheck.claim.oldPrice'), value: formatMoney(claim.oldPrice, claim.currency), struck: true },
    { label: t('promotionCheck.claim.newPrice'), value: formatMoney(claim.newPrice, claim.currency), struck: false },
    { label: t('promotionCheck.claim.discountPercent'), value: formatDecimalPercent(claim.discountPercent), struck: false },
  ].map(item => ({ ...item, value: item.value ?? PROMOTION_CHECK_EMPTY_VALUE }))
})
</script>

<template>
  <BasePanel :title="t('promotionCheck.conclusion.title')" :description="t('promotionCheck.conclusion.description')">
    <div v-if="analyzing" class="flex h-full flex-col gap-5" aria-live="polite">
      <div class="flex items-center gap-3">
        <span class="flex size-11 shrink-0 animate-pulse items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
          <IconScanLine class="size-5" />
        </span>
        <div class="min-w-0">
          <p class="text-h3 text-highlighted">
            {{ t('promotionCheck.conclusion.analyzing') }}
          </p>
          <p class="text-caption text-muted">
            {{ t('promotionCheck.conclusion.analyzingHint') }}
          </p>
        </div>
      </div>
      <div class="space-y-2.5">
        <BaseSkeleton class="h-6 w-3/4" />
        <BaseSkeleton class="h-4 w-full" />
        <BaseSkeleton class="h-4 w-full" />
        <BaseSkeleton class="h-4 w-2/3" />
      </div>
      <div class="grid grid-cols-3 gap-3">
        <BaseSkeleton v-for="index in 3" :key="index" class="h-16" />
      </div>
    </div>

    <BaseAlert
      v-else-if="errorMessage"
      :icon="IconCircleX"
      color="error"
      :title="t('promotionCheck.errors.title')"
      :description="errorMessage"
    />

    <div
      v-else-if="report && appearance"
      class="flex h-full flex-col gap-5 transition-opacity ease-smooth"
      :class="refreshing && 'opacity-60'"
      aria-live="polite"
    >
      <div class="flex items-start gap-4">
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
        </div>
      </div>

      <p class="text-body leading-relaxed text-toned">
        {{ report.summary }}
      </p>

      <div class="space-y-3 rounded-xl bg-elevated/50 p-4 ring-1 ring-default">
        <div class="flex items-baseline justify-between gap-3">
          <p class="text-overline text-muted uppercase">
            {{ t('promotionCheck.conclusion.claimTitle') }}
          </p>
          <p v-if="claimProduct" class="truncate text-caption text-muted">
            {{ claimProduct }}
          </p>
        </div>
        <dl class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div v-for="item in claimPrices" :key="item.label" class="min-w-0">
            <dt class="truncate text-caption text-muted">
              {{ item.label }}
            </dt>
            <dd class="truncate text-h3 text-highlighted tabular-nums" :class="item.struck && 'text-muted line-through'">
              {{ item.value }}
            </dd>
          </div>
        </dl>
      </div>

      <p v-if="checkedAt" class="mt-auto text-caption text-dimmed tabular-nums">
        {{ t('promotionCheck.verdict.checkedAt', { date: checkedAt }) }}
      </p>
    </div>

    <BaseEmptyState
      v-else
      plain
      :icon="IconScanLine"
      :title="t('promotionCheck.empty.title')"
      :description="t('promotionCheck.empty.description')"
    />
  </BasePanel>
</template>
