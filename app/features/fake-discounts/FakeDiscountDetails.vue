<script setup lang="ts">
import IconExternalLink from '~/components/icons/IconExternalLink.vue'
import IconShieldCheck from '~/components/icons/IconShieldCheck.vue'
import IconTriangleAlert from '~/components/icons/IconTriangleAlert.vue'
import {
  FAKE_DISCOUNT_STATUS_STYLES,
  FAKE_DISCOUNT_TYPE_STYLES,
  FAKE_DISCOUNTS_DEFAULT_CURRENCY,
  FAKE_DISCOUNTS_EMPTY_VALUE,
} from '~/constants/fake-discounts'
import type { FakeDiscountDetailsProps, FakeDiscountFact } from '~/types/fake-discounts'

const props = defineProps<FakeDiscountDetailsProps>()

const { t } = useI18n()
const { formatMoney, formatDiscount, formatPercent, formatInteger } = useNumberFormat()
const { formatDate, formatDateTime } = useDate()

const product = computed(() => props.item.product)
const site = computed(() => props.item.site)
const evidence = computed(() => props.item.evidence)
const review = computed(() => props.item.review)

const name = computed(() => product.value?.name ?? t('fakeDiscounts.unnamed'))
const meta = computed(() => [product.value?.brand, product.value?.category].filter(Boolean).join(' · '))
const siteName = computed(() => site.value?.name ?? product.value?.siteName ?? FAKE_DISCOUNTS_EMPTY_VALUE)
const status = computed(() => FAKE_DISCOUNT_STATUS_STYLES[props.item.status])
const types = computed(() => props.item.types.map(type => FAKE_DISCOUNT_TYPE_STYLES[type]).filter(Boolean))

const currency = computed(() => evidence.value?.currency ?? FAKE_DISCOUNTS_DEFAULT_CURRENCY)
const money = (value: number | null | undefined) => formatMoney(value, currency.value) ?? FAKE_DISCOUNTS_EMPTY_VALUE

const realValue = computed(() => evidence.value?.realDiscountPercent ?? null)
const realIsFake = computed(() => realValue.value !== null && realValue.value <= 0)

const priceRange = computed(() => {
  const low = evidence.value?.lowestPriceBefore
  const high = evidence.value?.highestPriceBefore
  return low === null || low === undefined || high === null || high === undefined
    ? FAKE_DISCOUNTS_EMPTY_VALUE
    : t('fakeDiscounts.details.range', { min: money(low), max: money(high) })
})

const priceRaisedText = computed(() => {
  const value = evidence.value
  if (!value || !props.item.types.includes('PRICE_RAISED_BEFORE_DISCOUNT')) {
    return null
  }
  const params = {
    from: money(value.priceBeforeRaise),
    to: money(value.raisedPrice),
    percent: formatPercent(value.raisePercent) ?? FAKE_DISCOUNTS_EMPTY_VALUE,
    price: money(value.promotionAmount),
  }
  const date = formatDate(value.raisedAt)
  return date
    ? t('fakeDiscounts.findings.priceRaised', { ...params, date })
    : t('fakeDiscounts.findings.priceRaisedNoDate', params)
})

const inflatedText = computed(() => {
  const value = evidence.value
  if (!value || !props.item.types.includes('INFLATED_OLD_PRICE')) {
    return null
  }
  const old = value.claimedOldAmount
  const highest = value.highestPriceBefore
  const excess = old && highest ? ((old - highest) / highest) * 100 : null
  return t('fakeDiscounts.findings.inflatedOldPrice', {
    oldPrice: money(old),
    highest: money(highest),
    percent: formatPercent(excess) ?? FAKE_DISCOUNTS_EMPTY_VALUE,
  })
})

const timeline = computed<FakeDiscountFact[]>(() => {
  const facts: FakeDiscountFact[] = [
    { labelKey: 'fakeDiscounts.details.promotionStartedAt', value: formatDateTime(evidence.value?.promotionStartedAt) ?? FAKE_DISCOUNTS_EMPTY_VALUE },
    { labelKey: 'fakeDiscounts.details.detectedAt', value: formatDateTime(props.item.detectedAt) ?? FAKE_DISCOUNTS_EMPTY_VALUE },
    { labelKey: 'fakeDiscounts.details.lastDetectedAt', value: formatDateTime(props.item.lastDetectedAt) ?? FAKE_DISCOUNTS_EMPTY_VALUE },
    { labelKey: 'fakeDiscounts.details.detectionsCount', value: t('fakeDiscounts.details.times', { count: formatInteger(props.item.detectionsCount) ?? '0' }) },
    { labelKey: 'fakeDiscounts.details.observations', value: t('fakeDiscounts.details.observationsValue', { count: formatInteger(evidence.value?.observationsBefore) ?? '0' }) },
  ]
  if (props.item.detectionsCount > 1) {
    facts.splice(1, 0, {
      labelKey: 'fakeDiscounts.details.firstPromotionStartedAt',
      value: formatDateTime(props.item.firstPromotionStartedAt) ?? FAKE_DISCOUNTS_EMPTY_VALUE,
    })
  }
  return facts
})

const reviewedBy = computed(() => review.value?.reviewedBy?.fullName ?? review.value?.reviewedBy?.email ?? FAKE_DISCOUNTS_EMPTY_VALUE)
const reviewedAt = computed(() => formatDateTime(review.value?.reviewedAt) ?? FAKE_DISCOUNTS_EMPTY_VALUE)
</script>

<template>
  <div class="space-y-6">
    <section class="flex min-w-0 items-start gap-3">
      <BaseAvatar :src="product?.imageUrl" :alt="name" size="3xl" square />
      <div class="min-w-0 flex-1 space-y-1.5">
        <p class="text-body font-semibold text-highlighted">
          {{ name }}
        </p>
        <p v-if="meta" class="truncate text-caption text-muted">
          {{ meta }}
        </p>
        <p class="flex min-w-0 items-center gap-1.5 text-caption text-muted">
          <BaseAvatar :src="site?.logoUrl" :alt="siteName" size="3xs" square />
          <span class="truncate">{{ siteName }}</span>
        </p>
        <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
          <BaseBadge :label="t(status.labelKey)" :color="status.color" :icon="status.icon" size="sm" />
          <BaseBadge v-for="type in types" :key="type.labelKey" :label="t(type.labelKey)" :color="type.color" size="sm" />
        </div>
      </div>
      <BaseTooltip v-if="product?.url" :text="t('fakeDiscounts.openOnSite')">
        <BaseButton
          :icon="IconExternalLink"
          :aria-label="t('fakeDiscounts.openOnSite')"
          :to="product.url"
          target="_blank"
          color="neutral"
          variant="ghost"
          square
          class="size-10 shrink-0 justify-center"
        />
      </BaseTooltip>
    </section>

    <section class="grid grid-cols-2 gap-3">
      <div class="card-surface space-y-1 rounded-lg p-3">
        <p class="text-caption text-muted">
          {{ t('fakeDiscounts.details.promotionPrice') }}
        </p>
        <p class="text-body font-semibold text-highlighted tabular-nums">
          {{ money(evidence?.promotionAmount) }}
        </p>
        <p class="h-4 text-caption text-muted line-through tabular-nums">
          {{ evidence?.claimedOldAmount ? money(evidence.claimedOldAmount) : '' }}
        </p>
      </div>
      <div class="card-surface space-y-1 rounded-lg p-3">
        <p class="text-caption text-muted">
          {{ t('fakeDiscounts.details.claimedDiscount') }}
        </p>
        <p class="text-body font-semibold text-highlighted tabular-nums">
          {{ formatDiscount(evidence?.claimedDiscountPercent) ?? FAKE_DISCOUNTS_EMPTY_VALUE }}
        </p>
        <p class="h-4 truncate text-caption text-muted">
          {{ t('fakeDiscounts.details.claimedHint') }}
        </p>
      </div>
      <div class="card-surface space-y-1 rounded-lg p-3">
        <p class="text-caption text-muted">
          {{ t('fakeDiscounts.details.realDiscount') }}
        </p>
        <p class="text-body font-semibold tabular-nums" :class="realIsFake ? 'text-error' : 'text-highlighted'">
          {{ formatDiscount(realValue) ?? FAKE_DISCOUNTS_EMPTY_VALUE }}
        </p>
        <p class="h-4 truncate text-caption text-muted">
          {{ t('fakeDiscounts.details.realHint') }}
        </p>
      </div>
      <div class="card-surface space-y-1 rounded-lg p-3">
        <p class="text-caption text-muted">
          {{ t('fakeDiscounts.details.priceRange') }}
        </p>
        <p class="text-body font-semibold text-highlighted tabular-nums">
          {{ priceRange }}
        </p>
        <p class="h-4 truncate text-caption text-muted">
          {{ t('fakeDiscounts.details.priceRangeHint') }}
        </p>
      </div>
    </section>

    <section class="space-y-3">
      <h3 class="text-overline text-muted uppercase">
        {{ t('fakeDiscounts.details.findingsTitle') }}
      </h3>
      <BaseAlert
        v-if="priceRaisedText"
        :icon="IconTriangleAlert"
        color="error"
        :title="t('fakeDiscounts.types.priceRaised')"
        :description="priceRaisedText"
      />
      <BaseAlert
        v-if="inflatedText"
        :icon="IconTriangleAlert"
        color="warning"
        :title="t('fakeDiscounts.types.inflatedOldPrice')"
        :description="inflatedText"
      />
    </section>

    <section class="space-y-3">
      <h3 class="text-overline text-muted uppercase">
        {{ t('fakeDiscounts.details.timelineTitle') }}
      </h3>
      <dl class="divide-y divide-default rounded-lg border border-default">
        <div v-for="fact in timeline" :key="fact.labelKey" class="flex items-center justify-between gap-4 px-3 py-2.5">
          <dt class="text-caption text-muted">
            {{ t(fact.labelKey) }}
          </dt>
          <dd class="text-right text-body text-highlighted tabular-nums">
            {{ fact.value }}
          </dd>
        </div>
      </dl>
    </section>

    <section v-if="item.status === 'REVIEWED'" class="space-y-3">
      <h3 class="text-overline text-muted uppercase">
        {{ t('fakeDiscounts.review.title') }}
      </h3>
      <BaseAlert
        :icon="IconShieldCheck"
        color="success"
        :title="t('fakeDiscounts.review.reviewedBy', { name: reviewedBy, date: reviewedAt })"
        :description="review?.note ?? t('fakeDiscounts.review.noNote')"
      />
    </section>
  </div>
</template>
