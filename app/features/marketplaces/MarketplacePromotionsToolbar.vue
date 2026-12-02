<script setup lang="ts">
import IconStar from '~/components/icons/IconStar.vue'
import { MARKETPLACE_PROMOTION_STATUS_OPTIONS } from '~/constants/marketplaces'
import { PROMOTIONS_DISCOUNT_OPTIONS, PROMOTIONS_SEARCH_DEBOUNCE_MS, PROMOTIONS_SORT_OPTIONS } from '~/constants/promotions'
import type { BaseSelectItem } from '~/types/base'
import type { MarketplacePromotionStatusFilter, MarketplacePromotionsToolbarProps } from '~/types/marketplaces'
import type { PromotionSort } from '~/types/promotion'
import type { PromotionDiscountFilter } from '~/types/promotions'

defineProps<MarketplacePromotionsToolbarProps>()

const query = defineModel<string>('q', { required: true })
const status = defineModel<MarketplacePromotionStatusFilter>('status', { required: true })
const brandId = defineModel<string>('brandId', { required: true })
const minDiscount = defineModel<PromotionDiscountFilter>('minDiscount', { required: true })
const sort = defineModel<PromotionSort>('sort', { required: true })

const { t } = useI18n()

const search = ref(query.value)
let searchTimer: ReturnType<typeof setTimeout> | undefined

watch(search, (value) => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    query.value = value.trim()
  }, PROMOTIONS_SEARCH_DEBOUNCE_MS)
})

watch(query, (value) => {
  if (value !== search.value.trim()) {
    search.value = value
  }
})

onBeforeUnmount(() => clearTimeout(searchTimer))

const statusItems = computed<BaseSelectItem<MarketplacePromotionStatusFilter>[]>(() => MARKETPLACE_PROMOTION_STATUS_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))

const discountItems = computed<BaseSelectItem<PromotionDiscountFilter>[]>(() => PROMOTIONS_DISCOUNT_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))

const sortItems = computed<BaseSelectItem<PromotionSort>[]>(() => PROMOTIONS_SORT_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))
</script>

<template>
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_10rem_13rem_12rem_13rem]">
    <BaseInput
      v-model="search"
      type="search"
      inputmode="search"
      autocomplete="off"
      :placeholder="t('promotions.searchPlaceholder')"
      class="sm:col-span-2 xl:col-span-1"
    />
    <BaseSelect v-model="status" :items="statusItems" :label="t('marketplaces.promotions.filters.status')" />
    <BaseSelect v-model="brandId" :items="brandOptions" :icon="IconStar" :label="t('marketplaces.promotions.filters.brand')" />
    <BaseSelect v-model="minDiscount" :items="discountItems" :label="t('promotions.filters.discount')" />
    <BaseSelect v-model="sort" :items="sortItems" :label="t('promotions.filters.sort')" />
  </div>
</template>
