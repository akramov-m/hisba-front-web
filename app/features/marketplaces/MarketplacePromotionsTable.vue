<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconExternalLink from '~/components/icons/IconExternalLink.vue'
import IconSparkles from '~/components/icons/IconSparkles.vue'
import IconTag from '~/components/icons/IconTag.vue'
import {
  MARKETPLACE_EMPTY_VALUE,
  MARKETPLACE_PROMOTION_STATUS_STYLES,
  MARKETPLACE_PROMOTIONS_TABLE_COLUMNS,
  MARKETPLACE_SKELETON_ROWS,
  MARKETPLACE_TABLE_HEIGHT,
} from '~/constants/marketplaces'
import { PROMOTIONS_AVAILABILITY, PROMOTIONS_DEFAULT_CURRENCY } from '~/constants/promotions'
import type { MarketplacePromotionsTableProps } from '~/types/marketplaces'
import type { Promotion } from '~/types/promotion'

defineProps<MarketplacePromotionsTableProps>()

const { t } = useI18n()
const { formatMoney, formatDiscount } = useNumberFormat()
const { formatDate, formatDateShort } = useDate()
const { askAboutPromotion } = useAiChat()
const columns = useTableColumns(MARKETPLACE_PROMOTIONS_TABLE_COLUMNS)

function productName(promotion: Promotion): string {
  return promotion.product?.name ?? t('promotions.unnamed')
}

function productMeta(promotion: Promotion): string {
  return [promotion.product?.brand, promotion.product?.category].filter(Boolean).join(' · ') || MARKETPLACE_EMPTY_VALUE
}

function currency(promotion: Promotion): string {
  return promotion.price?.currency ?? PROMOTIONS_DEFAULT_CURRENCY
}

function availability(promotion: Promotion) {
  const value = promotion.price?.availability
  return value ? PROMOTIONS_AVAILABILITY[value] ?? null : null
}

function statusStyle(promotion: Promotion) {
  return MARKETPLACE_PROMOTION_STATUS_STYLES[promotion.endedAt ? 'ENDED' : promotion.status ?? 'ACTIVE']
}

function period(promotion: Promotion): string | null {
  const start = formatDateShort(promotion.startedAt)
  if (!start) {
    return null
  }
  const end = formatDateShort(promotion.endedAt)
  return end
    ? t('marketplaces.promotions.periodRange', { from: start, to: end })
    : t('promotions.since', { date: start })
}

function periodTitle(promotion: Promotion): string | undefined {
  const start = formatDate(promotion.startedAt)
  const end = formatDate(promotion.endedAt)
  return [start, end].filter(Boolean).join(' – ') || undefined
}

function askAi(promotion: Promotion) {
  askAboutPromotion({
    id: promotion.id,
    name: productName(promotion),
    siteName: promotion.site?.name ?? promotion.product?.siteName ?? null,
    imageUrl: promotion.product?.imageUrl ?? null,
    amount: promotion.price?.amount ?? null,
    oldAmount: promotion.price?.oldAmount ?? null,
    discountPercent: promotion.price?.discountPercent ?? null,
    currency: currency(promotion),
  })
}
</script>

<template>
  <BaseTable
    :data="promotions"
    :columns="columns"
    :label="t('marketplaces.tabs.promotions')"
    :loading="loading"
    :dimmed="dimmed"
    :height="MARKETPLACE_TABLE_HEIGHT"
    :skeleton-rows="MARKETPLACE_SKELETON_ROWS"
  >
    <template #product-cell="{ row }">
      <div class="flex min-w-0 items-center gap-3">
        <BaseAvatar :src="row.original.product?.imageUrl" :alt="productName(row.original)" size="2xl" square />
        <div class="min-w-0">
          <p class="truncate font-medium text-highlighted" :title="productName(row.original)">
            {{ productName(row.original) }}
          </p>
          <p class="flex min-w-0 items-center gap-2 text-caption text-muted">
            <span class="truncate">{{ productMeta(row.original) }}</span>
            <BaseBadge
              v-if="availability(row.original)"
              :label="t(availability(row.original)!.labelKey)"
              color="warning"
              size="sm"
              class="shrink-0"
            />
          </p>
        </div>
      </div>
    </template>

    <template #price-cell="{ row }">
      <div class="tabular-nums">
        <p class="font-semibold text-highlighted">
          {{ formatMoney(row.original.price?.amount, currency(row.original)) ?? MARKETPLACE_EMPTY_VALUE }}
        </p>
        <p class="h-4 text-caption text-muted line-through">
          {{ formatMoney(row.original.price?.oldAmount, currency(row.original)) }}
        </p>
      </div>
    </template>

    <template #discount-cell="{ row }">
      <BaseBadge v-if="row.original.price?.discountPercent" :label="formatDiscount(row.original.price.discountPercent)!" color="success" />
      <span v-else class="text-muted">{{ MARKETPLACE_EMPTY_VALUE }}</span>
    </template>

    <template #status-cell="{ row }">
      <div class="flex flex-col items-start gap-0.5">
        <BaseBadge :label="t(statusStyle(row.original).labelKey)" :color="statusStyle(row.original).color" variant="subtle" />
        <span
          v-if="period(row.original)"
          class="whitespace-nowrap text-caption text-dimmed tabular-nums"
          :title="periodTitle(row.original)"
        >{{ period(row.original) }}</span>
      </div>
    </template>

    <template #actions-cell="{ row }">
      <div class="flex items-center justify-end gap-1">
        <BaseButton
          :icon="IconSparkles"
          :aria-label="t('promotions.aiDetailsFor', { name: productName(row.original) })"
          color="primary"
          variant="soft"
          class="h-10 min-w-10 justify-center"
          @click="askAi(row.original)"
        >
          <span class="hidden xl:inline">{{ t('promotions.aiDetails') }}</span>
        </BaseButton>
        <BaseButton
          v-if="row.original.product?.url"
          :icon="IconExternalLink"
          :to="row.original.product.url"
          target="_blank"
          :aria-label="t('promotions.openOnSite', { name: productName(row.original) })"
          color="neutral"
          variant="ghost"
          square
          class="size-10 justify-center"
        />
      </div>
    </template>

    <template #empty>
      <BaseEmptyState
        v-if="errorMessage"
        plain
        :icon="IconCircleX"
        :title="t('promotions.loadError')"
        :description="errorMessage"
      />
      <BaseEmptyState
        v-else
        plain
        :icon="IconTag"
        :title="filtered ? t('promotions.noResults') : t('marketplaces.promotions.empty')"
        :description="filtered ? t('promotions.noResultsHint') : t('marketplaces.promotions.emptyHint')"
      />
    </template>
  </BaseTable>
</template>
