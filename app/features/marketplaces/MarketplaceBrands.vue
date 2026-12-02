<script setup lang="ts">
import IconSearch from '~/components/icons/IconSearch.vue'
import { MARKETPLACE_BRAND_SORT_OPTIONS, MARKETPLACE_DEFAULT_BRAND_SORT } from '~/constants/marketplaces'
import MarketplaceBrandsTable from '~/features/marketplaces/MarketplaceBrandsTable.vue'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { BaseSelectItem } from '~/types/base'
import type { MarketplaceBrandSort, MarketplaceBrandsEmits, MarketplaceBrandsProps } from '~/types/marketplaces'
import type { SiteBrandStats } from '~/types/site'

const props = defineProps<MarketplaceBrandsProps>()
const emit = defineEmits<MarketplaceBrandsEmits>()

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const { apiErrorMessage } = useApiError()
const { formatInteger } = useNumberFormat()
const { useSiteBrandStatsQuery } = useSiteQuery()
const stats = useSiteBrandStatsQuery(() => props.siteId, () => props.range)

const search = ref('')

const sort = computed<MarketplaceBrandSort>({
  get: () => MARKETPLACE_BRAND_SORT_OPTIONS.find(option => option.value === queryText(route.query.sort))?.value ?? MARKETPLACE_DEFAULT_BRAND_SORT,
  set: value => router.replace({ query: { ...route.query, sort: value === MARKETPLACE_DEFAULT_BRAND_SORT ? undefined : value } }),
})

const sortItems = computed<BaseSelectItem<MarketplaceBrandSort>[]>(() => MARKETPLACE_BRAND_SORT_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))

const SORT_VALUE: Record<MarketplaceBrandSort, (stats: SiteBrandStats) => number | null> = {
  products: item => item.products?.total ?? null,
  onSale: item => item.onSale?.count ?? null,
  discount: item => item.averageDiscountPercent,
  priceChanges: item => item.priceChanges?.total ?? null,
  promotions: item => item.promotionsStarted,
}

const allBrands = computed(() => stats.data.value?.brands ?? [])

const brands = computed(() => {
  const needle = search.value.trim().toLocaleLowerCase(locale.value)
  const valueOf = SORT_VALUE[sort.value]
  return allBrands.value
    .filter(item => !needle || (item.brand.name ?? '').toLocaleLowerCase(locale.value).includes(needle))
    .toSorted((left, right) => (valueOf(right) ?? -1) - (valueOf(left) ?? -1)
      || (left.brand.name ?? '').localeCompare(right.brand.name ?? '', locale.value))
})

const filtered = computed(() => Boolean(search.value.trim()))
const errorMessage = computed(() => (stats.isError.value && !stats.data.value ? apiErrorMessage(stats.error.value) : null))
const countLabel = computed(() => t('marketplaces.brands.count', { count: formatInteger(allBrands.value.length) ?? '0' }))
</script>

<template>
  <BasePanel :title="t('marketplaces.brands.title')" :description="t('marketplaces.brands.description')">
    <template #actions>
      <BaseBadge v-if="stats.data.value" :label="countLabel" color="neutral" size="lg" />
    </template>

    <div class="space-y-4">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_16rem]">
        <BaseInput
          v-model="search"
          type="search"
          inputmode="search"
          autocomplete="off"
          :icon="IconSearch"
          :placeholder="t('marketplaces.brands.searchPlaceholder')"
        />
        <BaseSelect v-model="sort" :items="sortItems" :label="t('marketplaces.brands.sortLabel')" />
      </div>

      <MarketplaceBrandsTable
        :brands="brands"
        :loading="stats.isPending.value"
        :dimmed="stats.isPlaceholderData.value"
        :filtered="filtered"
        :error-message="errorMessage"
        @select="brandId => emit('openBrand', brandId)"
      />
    </div>
  </BasePanel>
</template>
