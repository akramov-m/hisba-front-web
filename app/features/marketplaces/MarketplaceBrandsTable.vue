<script setup lang="ts">
import IconArrowDown from '~/components/icons/IconArrowDown.vue'
import IconArrowUp from '~/components/icons/IconArrowUp.vue'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconStar from '~/components/icons/IconStar.vue'
import {
  MARKETPLACE_BRANDS_TABLE_COLUMNS,
  MARKETPLACE_EMPTY_VALUE,
  MARKETPLACE_SKELETON_ROWS,
  MARKETPLACE_TABLE_HEIGHT,
} from '~/constants/marketplaces'
import type { MarketplaceBrandsTableEmits, MarketplaceBrandsTableProps } from '~/types/marketplaces'
import type { SiteBrandStats } from '~/types/site'

defineProps<MarketplaceBrandsTableProps>()
const emit = defineEmits<MarketplaceBrandsTableEmits>()

const { t } = useI18n()
const { formatInteger, formatSignedInteger, formatPercent } = useNumberFormat()
const columns = useTableColumns(MARKETPLACE_BRANDS_TABLE_COLUMNS)

function orEmpty(value: string | null): string {
  return value ?? MARKETPLACE_EMPTY_VALUE
}

function brandName(stats: SiteBrandStats): string {
  return stats.brand.name ?? t('marketplaces.brands.unnamed')
}

function sharePercent(stats: SiteBrandStats): number {
  return Math.min(100, Math.max(0, stats.onSale?.sharePercent ?? 0))
}
</script>

<template>
  <BaseTable
    :data="brands"
    :columns="columns"
    :label="t('marketplaces.tabs.brands')"
    :loading="loading"
    :dimmed="dimmed"
    :height="MARKETPLACE_TABLE_HEIGHT"
    :skeleton-rows="MARKETPLACE_SKELETON_ROWS"
    selectable
    @select="row => emit('select', row.brand.id)"
  >
    <template #brand-cell="{ row }">
      <div class="flex min-w-0 items-center gap-3" :title="t('marketplaces.brands.openPromotions', { name: brandName(row.original) })">
        <BaseAvatar :src="row.original.brand.imageUrl" :alt="brandName(row.original)" size="lg" square />
        <div class="min-w-0">
          <p class="truncate font-medium text-highlighted">
            {{ brandName(row.original) }}
          </p>
          <p class="truncate text-caption text-muted sm:hidden tabular-nums">
            {{ t('marketplaces.brands.onSaleShort', { count: orEmpty(formatInteger(row.original.onSale?.count)), share: orEmpty(formatPercent(row.original.onSale?.sharePercent)) }) }}
          </p>
        </div>
      </div>
    </template>

    <template #products-cell="{ row }">
      <div class="tabular-nums">
        <p class="font-semibold text-highlighted">
          {{ orEmpty(formatInteger(row.original.products?.total)) }}
        </p>
        <p class="h-4 text-caption" :class="row.original.products?.added ? 'text-success' : 'text-dimmed'">
          {{ t('marketplaces.brands.added', { count: orEmpty(formatSignedInteger(row.original.products?.added)) }) }}
        </p>
      </div>
    </template>

    <template #onSale-cell="{ row }">
      <div class="flex flex-col items-end gap-1.5 tabular-nums">
        <p>
          <span class="font-semibold text-highlighted">{{ orEmpty(formatInteger(row.original.onSale?.count)) }}</span>
          <span class="ms-1 text-caption text-muted">{{ orEmpty(formatPercent(row.original.onSale?.sharePercent)) }}</span>
        </p>
        <div class="h-1 w-20 overflow-hidden rounded-full bg-accented" aria-hidden="true">
          <div class="h-full rounded-full bg-primary" :style="{ width: `${sharePercent(row.original)}%` }" />
        </div>
      </div>
    </template>

    <template #discount-cell="{ row }">
      <BaseBadge
        v-if="row.original.averageDiscountPercent"
        :label="orEmpty(formatPercent(row.original.averageDiscountPercent))"
        color="success"
        variant="subtle"
        class="tabular-nums"
      />
      <span v-else class="text-muted">{{ MARKETPLACE_EMPTY_VALUE }}</span>
    </template>

    <template #priceChanges-cell="{ row }">
      <div class="tabular-nums">
        <p class="font-semibold text-highlighted">
          {{ orEmpty(formatInteger(row.original.priceChanges?.total)) }}
        </p>
        <p class="flex items-center justify-end gap-2 text-caption text-muted">
          <span class="flex items-center gap-0.5">
            <IconArrowUp class="size-3.5" />
            <span class="sr-only">{{ t('marketplaces.stats.priceUp') }}</span>
            {{ orEmpty(formatInteger(row.original.priceChanges?.up)) }}
          </span>
          <span class="flex items-center gap-0.5">
            <IconArrowDown class="size-3.5" />
            <span class="sr-only">{{ t('marketplaces.stats.priceDown') }}</span>
            {{ orEmpty(formatInteger(row.original.priceChanges?.down)) }}
          </span>
        </p>
      </div>
    </template>

    <template #promotions-cell="{ row }">
      <span class="font-semibold text-highlighted tabular-nums">{{ orEmpty(formatInteger(row.original.promotionsStarted)) }}</span>
    </template>

    <template #outOfStock-cell="{ row }">
      <p class="tabular-nums">
        <span class="font-semibold text-highlighted">{{ orEmpty(formatInteger(row.original.outOfStock?.count)) }}</span>
        <span class="ms-1 text-caption" :class="row.original.outOfStock?.count ? 'text-error' : 'text-muted'">{{ orEmpty(formatPercent(row.original.outOfStock?.sharePercent)) }}</span>
      </p>
    </template>

    <template #empty>
      <BaseEmptyState
        v-if="errorMessage"
        plain
        :icon="IconCircleX"
        :title="t('marketplaces.brands.loadError')"
        :description="errorMessage"
      />
      <BaseEmptyState
        v-else
        plain
        :icon="IconStar"
        :title="filtered ? t('marketplaces.brands.noResults') : t('marketplaces.brands.empty')"
        :description="filtered ? t('marketplaces.brands.noResultsHint') : t('marketplaces.brands.emptyHint')"
      />
    </template>
  </BaseTable>
</template>
