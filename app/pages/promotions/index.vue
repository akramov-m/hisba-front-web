<script setup lang="ts">
import type { LocationQueryValue } from 'vue-router'
import {
  PROMOTIONS_ALL_SITES,
  PROMOTIONS_DEFAULT_DISCOUNT,
  PROMOTIONS_DEFAULT_SORT,
  PROMOTIONS_DISCOUNT_OPTIONS,
  PROMOTIONS_PAGE_SIZE,
  PROMOTIONS_SORT_OPTIONS,
} from '~/constants/promotions'
import PromotionsTable from '~/features/promotions/PromotionsTable.vue'
import PromotionsToolbar from '~/features/promotions/PromotionsToolbar.vue'
import { usePromotionQuery } from '~/rest/query/promotion/promotion.query'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { PromotionListParams, PromotionSort } from '~/types/promotion'
import type { PromotionDiscountFilter, PromotionSiteOption } from '~/types/promotions'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { apiErrorMessage } = useApiError()
const { formatInteger } = useNumberFormat()
const { useSiteListQuery } = useSiteQuery()
const { usePromotionPageQuery } = usePromotionQuery()
const sites = useSiteListQuery()

function queryText(value: LocationQueryValue | LocationQueryValue[] | undefined): string {
  const first = Array.isArray(value) ? value[0] : value
  return typeof first === 'string' ? first : ''
}

function updateQuery(changes: Record<string, string | undefined>, resetPage = true) {
  router.replace({ query: { ...route.query, ...changes, ...(resetPage ? { page: undefined } : {}) } })
}

const q = computed({
  get: () => queryText(route.query.q),
  set: value => updateQuery({ q: value || undefined }),
})

const siteId = computed({
  get: () => queryText(route.query.site) || PROMOTIONS_ALL_SITES,
  set: value => updateQuery({ site: value === PROMOTIONS_ALL_SITES ? undefined : value }),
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

const params = computed<PromotionListParams>(() => ({
  siteId: siteId.value === PROMOTIONS_ALL_SITES ? undefined : siteId.value,
  q: q.value || undefined,
  minDiscount: minDiscount.value === PROMOTIONS_DEFAULT_DISCOUNT ? undefined : Number(minDiscount.value),
  sort: sort.value,
  page: page.value - 1,
  size: PROMOTIONS_PAGE_SIZE,
}))

const promotions = usePromotionPageQuery(params)

const siteOptions = computed<PromotionSiteOption[]>(() => [
  { value: PROMOTIONS_ALL_SITES, label: t('promotions.filters.allSites') },
  ...[...(sites.data.value ?? [])]
    .sort((left, right) => left.id.localeCompare(right.id))
    .map(site => ({ value: site.id, label: site.name ?? t('marketplaces.unnamed') })),
])

const items = computed(() => promotions.data.value?.items ?? [])
const total = computed(() => promotions.data.value?.totalElements ?? 0)
const filtered = computed(() => Boolean(params.value.q || params.value.siteId || params.value.minDiscount || params.value.page > 0))
const errorMessage = computed(() => (promotions.isError.value && !promotions.data.value ? apiErrorMessage(promotions.error.value) : null))
const countLabel = computed(() => t('promotions.count', { count: formatInteger(total.value) ?? '0' }))
const rangeLabel = computed(() => {
  const first = (page.value - 1) * PROMOTIONS_PAGE_SIZE + 1
  const last = Math.min(page.value * PROMOTIONS_PAGE_SIZE, total.value)
  return t('promotions.range', { first: formatInteger(first) ?? '', last: formatInteger(last) ?? '', total: formatInteger(total.value) ?? '' })
})

useHead({ title: () => t('promotions.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('promotions.title')" :description="t('promotions.description')">
      <template #actions>
        <BaseBadge v-if="promotions.data.value" :label="countLabel" color="neutral" size="lg" />
      </template>
    </BasePageTitle>

    <BasePanel>
      <div class="space-y-4">
        <PromotionsToolbar
          v-model:q="q"
          v-model:site-id="siteId"
          v-model:min-discount="minDiscount"
          v-model:sort="sort"
          :site-options="siteOptions"
        />

        <PromotionsTable
          :promotions="items"
          :loading="promotions.isPending.value"
          :dimmed="promotions.isPlaceholderData.value"
          :filtered="filtered"
          :error-message="errorMessage"
        />

        <div v-if="total > PROMOTIONS_PAGE_SIZE" class="flex flex-col items-center justify-between gap-3 border-t border-default pt-4 sm:flex-row">
          <p class="text-caption text-muted tabular-nums">
            {{ rangeLabel }}
          </p>
          <BasePagination v-model:page="page" :total="total" :page-size="PROMOTIONS_PAGE_SIZE" />
        </div>
      </div>
    </BasePanel>
  </div>
</template>
