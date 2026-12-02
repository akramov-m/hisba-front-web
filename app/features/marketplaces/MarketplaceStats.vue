<script setup lang="ts">
import IconArrowDown from '~/components/icons/IconArrowDown.vue'
import IconArrowUp from '~/components/icons/IconArrowUp.vue'
import { MARKETPLACE_EMPTY_VALUE } from '~/constants/marketplaces'
import type { MarketplaceStatsProps } from '~/types/marketplaces'

const props = defineProps<MarketplaceStatsProps>()

const { t } = useI18n()
const { formatInteger, formatSignedInteger, formatPercent, formatSignedDecimal } = useNumberFormat()

function orEmpty(value: string | null): string {
  return value ?? MARKETPLACE_EMPTY_VALUE
}

const products = computed(() => props.dashboard?.products ?? null)
const onSale = computed(() => props.dashboard?.onSale ?? null)
const averageDiscount = computed(() => props.dashboard?.averageDiscount ?? null)
const priceChanges = computed(() => props.dashboard?.priceChanges ?? null)
const outOfStock = computed(() => props.dashboard?.outOfStock ?? null)
const brands = computed(() => props.dashboard?.brands ?? null)

const discountChange = computed(() => formatSignedDecimal(averageDiscount.value?.changePp))
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <BaseStat :label="t('marketplaces.stats.products')" :value="orEmpty(formatInteger(products?.total))" :loading="loading">
      <template #hint>
        <span class="font-medium text-success">{{ orEmpty(formatSignedInteger(products?.added)) }}</span>
        <span class="truncate">{{ t('marketplaces.stats.productsAdded') }}</span>
      </template>
    </BaseStat>

    <BaseStat :label="t('marketplaces.stats.onSale')" :value="orEmpty(formatInteger(onSale?.count))" :loading="loading">
      <template #hint>
        <span class="font-medium text-highlighted">{{ orEmpty(formatPercent(onSale?.sharePercent)) }}</span>
        <span class="truncate">{{ t('marketplaces.stats.onSaleShare') }}</span>
      </template>
    </BaseStat>

    <BaseStat :label="t('marketplaces.stats.averageDiscount')" :value="orEmpty(formatPercent(averageDiscount?.percent))" :loading="loading">
      <template #hint>
        <template v-if="discountChange">
          <span class="font-medium text-highlighted">{{ t('marketplaces.stats.pp', { value: discountChange }) }}</span>
          <span class="truncate">{{ t('marketplaces.stats.averageDiscountChange') }}</span>
        </template>
        <span v-else class="truncate">{{ t('marketplaces.stats.averageDiscountNoChange') }}</span>
      </template>
    </BaseStat>

    <BaseStat :label="t('marketplaces.stats.priceChanges')" :value="orEmpty(formatInteger(priceChanges?.total))" :loading="loading">
      <template #hint>
        <span class="flex items-center gap-0.5">
          <IconArrowUp class="size-3.5" />
          <span class="sr-only">{{ t('marketplaces.stats.priceUp') }}</span>
          {{ orEmpty(formatInteger(priceChanges?.up)) }}
        </span>
        <span class="flex items-center gap-0.5">
          <IconArrowDown class="size-3.5" />
          <span class="sr-only">{{ t('marketplaces.stats.priceDown') }}</span>
          {{ orEmpty(formatInteger(priceChanges?.down)) }}
        </span>
      </template>
    </BaseStat>

    <BaseStat :label="t('marketplaces.stats.outOfStock')" :value="orEmpty(formatInteger(outOfStock?.count))" :loading="loading">
      <template #hint>
        <span class="font-medium text-error">{{ orEmpty(formatPercent(outOfStock?.sharePercent)) }}</span>
        <span class="truncate">{{ t('marketplaces.stats.outOfStockShare') }}</span>
      </template>
    </BaseStat>

    <BaseStat :label="t('marketplaces.stats.brands')" :value="orEmpty(formatInteger(brands?.total))" :loading="loading">
      <template #hint>
        <span class="font-medium text-success">{{ orEmpty(formatSignedInteger(brands?.added)) }}</span>
        <span class="truncate">{{ t('marketplaces.stats.brandsAdded') }}</span>
      </template>
    </BaseStat>
  </div>
</template>
