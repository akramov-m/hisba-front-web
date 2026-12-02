<script setup lang="ts">
import IconStore from '~/components/icons/IconStore.vue'
import { PROMOTIONS_DISCOUNT_OPTIONS, PROMOTIONS_SEARCH_DEBOUNCE_MS, PROMOTIONS_SORT_OPTIONS } from '~/constants/promotions'
import type { BaseSelectItem } from '~/types/base'
import type { PromotionSort } from '~/types/promotion'
import type { PromotionDiscountFilter, PromotionsToolbarProps } from '~/types/promotions'

defineProps<PromotionsToolbarProps>()

const query = defineModel<string>('q', { required: true })
const siteId = defineModel<string>('siteId', { required: true })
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

const sortItems = computed<BaseSelectItem<PromotionSort>[]>(() => PROMOTIONS_SORT_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))

const discountItems = computed<BaseSelectItem<PromotionDiscountFilter>[]>(() => PROMOTIONS_DISCOUNT_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))
</script>

<template>
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_14rem_12rem_14rem]">
    <BaseInput
      v-model="search"
      type="search"
      inputmode="search"
      autocomplete="off"
      :placeholder="t('promotions.searchPlaceholder')"
      class="sm:col-span-2 xl:col-span-1"
    />
    <BaseSelect v-model="siteId" :items="siteOptions" :icon="IconStore" :label="t('promotions.filters.site')" />
    <BaseSelect v-model="minDiscount" :items="discountItems" :label="t('promotions.filters.discount')" />
    <BaseSelect v-model="sort" :items="sortItems" :label="t('promotions.filters.sort')" class="sm:col-span-2 xl:col-span-1" />
  </div>
</template>
