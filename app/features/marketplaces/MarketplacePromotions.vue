<script setup lang="ts">
import {
  MARKETPLACE_ALL_BRANDS,
  MARKETPLACE_DEFAULT_PROMOTION_STATUS,
  MARKETPLACE_PROMOTION_STATUS_OPTIONS,
  MARKETPLACE_PROMOTIONS_PAGE_SIZE,
} from '~/constants/marketplaces'
import {
  PROMOTIONS_DEFAULT_DISCOUNT,
  PROMOTIONS_DEFAULT_SORT,
  PROMOTIONS_DISCOUNT_OPTIONS,
  PROMOTIONS_SORT_OPTIONS,
} from '~/constants/promotions'
import MarketplacePromotionsTable from '~/features/marketplaces/MarketplacePromotionsTable.vue'
import MarketplacePromotionsToolbar from '~/features/marketplaces/MarketplacePromotionsToolbar.vue'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { MarketplaceBrandOption, MarketplacePromotionStatusFilter, MarketplacePromotionsProps } from '~/types/marketplaces'
import type { PromotionSort } from '~/types/promotion'
import type { PromotionDiscountFilter } from '~/types/promotions'
import type { SitePromotionListParams } from '~/types/site'

const props = defineProps<MarketplacePromotionsProps>()

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { apiErrorMessage } = useApiError()
const { formatInteger } = useNumberFormat()
const { useSiteBrandListQuery, useSitePromotionPageQuery } = useSiteQuery()
const brands = useSiteBrandListQuery(() => props.siteId)

function updateQuery(changes: Record<string, string | undefined>, resetPage = true) {
  router.replace({ query: { ...route.query, ...changes, ...(resetPage ? { page: undefined } : {}) } })
}

const q = computed({
  get: () => queryText(route.query.q),
  set: value => updateQuery({ q: value || undefined }),
})

const status = computed<MarketplacePromotionStatusFilter>({
  get: () => MARKETPLACE_PROMOTION_STATUS_OPTIONS.find(option => option.value === queryText(route.query.status))?.value ?? MARKETPLACE_DEFAULT_PROMOTION_STATUS,
  set: value => updateQuery({ status: value === MARKETPLACE_DEFAULT_PROMOTION_STATUS ? undefined : value }),
})

const brandId = computed({
  get: () => queryText(route.query.brand) || MARKETPLACE_ALL_BRANDS,
  set: value => updateQuery({ brand: value === MARKETPLACE_ALL_BRANDS ? undefined : value }),
})

const minDiscount = computed<PromotionDiscountFilter>({
  get: () => PROMOTIONS_DISCOUNT_OPTIONS.find(option => option.value === queryText(route.query.discount))?.value ?? PROMOTIONS_DEFAULT_DISCOUNT,
  set: value => updateQuery({ discount: value === PROMOTIONS_DEFAULT_DISCOUNT ? undefined : value }),
})

const sort = computed<PromotionSort>({
  get: () => PROMOTIONS_SORT_OPTIONS.find(option => option.value === queryText(route.query.sort))?.value ?? PROMOTIONS_DEFAULT_SORT,
  set: value => updateQuery({ sort: value === PROMOTIONS_DEFAULT_SORT ? undefined : value }),
})

const page = computed<number>({
  get: () => Math.max(1, Number.parseInt(queryText(route.query.page), 10) || 1),
  set: value => updateQuery({ page: value > 1 ? String(value) : undefined }, false),
})

const params = computed<SitePromotionListParams>(() => ({
  from: props.range.from,
  to: props.range.to,
  status: status.value === MARKETPLACE_DEFAULT_PROMOTION_STATUS ? undefined : status.value,
  brandId: brandId.value === MARKETPLACE_ALL_BRANDS ? undefined : brandId.value,
  q: q.value || undefined,
  minDiscount: minDiscount.value === PROMOTIONS_DEFAULT_DISCOUNT ? undefined : Number(minDiscount.value),
  sort: sort.value,
  page: page.value - 1,
  size: MARKETPLACE_PROMOTIONS_PAGE_SIZE,
}))

const promotions = useSitePromotionPageQuery(() => props.siteId, params)

const brandOptions = computed<MarketplaceBrandOption[]>(() => [
  { value: MARKETPLACE_ALL_BRANDS, label: t('marketplaces.promotions.filters.allBrands') },
  ...[...(brands.data.value ?? [])]
    .map(brand => ({ value: brand.id, label: brand.name ?? t('marketplaces.brands.unnamed') }))
    .sort((left, right) => left.label.localeCompare(right.label)),
])

const items = computed(() => promotions.data.value?.items ?? [])
const total = computed(() => promotions.data.value?.totalElements ?? 0)
const filtered = computed(() => Boolean(params.value.q || params.value.status || params.value.brandId || params.value.minDiscount || params.value.page > 0))
const errorMessage = computed(() => (promotions.isError.value && !promotions.data.value ? apiErrorMessage(promotions.error.value) : null))
const countLabel = computed(() => t('promotions.count', { count: formatInteger(total.value) ?? '0' }))
const rangeLabel = computed(() => {
  const first = (page.value - 1) * MARKETPLACE_PROMOTIONS_PAGE_SIZE + 1
  const last = Math.min(page.value * MARKETPLACE_PROMOTIONS_PAGE_SIZE, total.value)
  return t('promotions.range', { first: formatInteger(first) ?? '', last: formatInteger(last) ?? '', total: formatInteger(total.value) ?? '' })
})
</script>

<template>
  <BasePanel :title="t('marketplaces.promotions.title')" :description="t('marketplaces.promotions.description')">
    <template #actions>
      <BaseBadge v-if="promotions.data.value" :label="countLabel" color="neutral" size="lg" />
    </template>

    <div class="space-y-4">
      <MarketplacePromotionsToolbar
        v-model:q="q"
        v-model:status="status"
        v-model:brand-id="brandId"
        v-model:min-discount="minDiscount"
        v-model:sort="sort"
        :brand-options="brandOptions"
      />

      <MarketplacePromotionsTable
        :promotions="items"
        :loading="promotions.isPending.value"
        :dimmed="promotions.isPlaceholderData.value"
        :filtered="filtered"
        :error-message="errorMessage"
      />

      <div v-if="total > MARKETPLACE_PROMOTIONS_PAGE_SIZE" class="flex flex-col items-center justify-between gap-3 border-t border-default pt-4 sm:flex-row">
        <p class="text-caption text-muted tabular-nums">
          {{ rangeLabel }}
        </p>
        <BasePagination v-model:page="page" :total="total" :page-size="MARKETPLACE_PROMOTIONS_PAGE_SIZE" />
      </div>
    </div>
  </BasePanel>
</template>
