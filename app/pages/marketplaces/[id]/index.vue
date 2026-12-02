<script setup lang="ts">
import IconStore from '~/components/icons/IconStore.vue'
import {
  MARKETPLACE_DEFAULT_PERIOD,
  MARKETPLACE_DEFAULT_TAB,
  MARKETPLACE_PERIODS,
  MARKETPLACE_SHARED_QUERY_KEYS,
  MARKETPLACE_TABS,
} from '~/constants/marketplaces'
import MarketplaceBrands from '~/features/marketplaces/MarketplaceBrands.vue'
import MarketplaceHeader from '~/features/marketplaces/MarketplaceHeader.vue'
import MarketplaceOverview from '~/features/marketplaces/MarketplaceOverview.vue'
import MarketplacePromotions from '~/features/marketplaces/MarketplacePromotions.vue'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { BaseTabItem } from '~/types/base'
import type { MarketplacePeriod, MarketplaceTab } from '~/types/marketplaces'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { apiErrorMessage } = useApiError()
const { useSiteListQuery } = useSiteQuery()
const sites = useSiteListQuery()

const siteId = computed(() => String(route.params.id ?? ''))
const site = computed(() => sites.data.value?.find(item => item.id === siteId.value))
const siteName = computed(() => site.value?.name ?? t('marketplaces.unnamed'))

const period = computed<MarketplacePeriod>({
  get: () => MARKETPLACE_PERIODS.find(value => String(value) === route.query.period) ?? MARKETPLACE_DEFAULT_PERIOD,
  set: value => router.replace({ query: { ...route.query, period: value === MARKETPLACE_DEFAULT_PERIOD ? undefined : String(value) } }),
})

const tab = computed<MarketplaceTab>({
  get: () => MARKETPLACE_TABS.find(item => item.value === route.query.tab)?.value ?? MARKETPLACE_DEFAULT_TAB,
  set: value => openTab(value),
})

function openTab(value: MarketplaceTab, changes: Record<string, string> = {}) {
  const shared = Object.fromEntries(MARKETPLACE_SHARED_QUERY_KEYS.map(key => [key, route.query[key]]))
  router.replace({ query: { ...shared, tab: value === MARKETPLACE_DEFAULT_TAB ? undefined : value, ...changes } })
}

function openBrandPromotions(brandId: string) {
  openTab('promotions', { brand: brandId })
}

const range = computed(() => lastDaysRange(period.value))

const periodItems = computed<BaseTabItem<MarketplacePeriod>[]>(() => MARKETPLACE_PERIODS.map(value => ({
  value,
  label: t('marketplaces.periodDays', { count: value }),
})))

const tabItems = computed<BaseTabItem<MarketplaceTab>[]>(() => MARKETPLACE_TABS.map(item => ({
  value: item.value,
  label: t(item.labelKey),
})))

useHead({ title: () => (site.value ? siteName.value : t('marketplaces.title')) })
</script>

<template>
  <div class="space-y-6">
    <div v-if="sites.isPending.value" class="flex items-center gap-4">
      <BaseSkeleton class="size-12 shrink-0" />
      <div class="space-y-2">
        <BaseSkeleton class="h-8 w-48" />
        <BaseSkeleton class="h-4 w-72 max-w-full" />
      </div>
    </div>

    <BaseEmptyState
      v-else-if="sites.isError.value"
      :icon="IconStore"
      :title="t('marketplaces.loadError')"
      :description="apiErrorMessage(sites.error.value)"
    />

    <BaseEmptyState
      v-else-if="!site"
      :icon="IconStore"
      :title="t('marketplaces.notFound')"
      :description="t('marketplaces.notFoundHint')"
    />

    <template v-else>
      <MarketplaceHeader :name="siteName" :logo-url="site.logoUrl" />

      <div class="space-y-4">
        <BaseTabs v-model="tab" :items="tabItems" variant="link" :label="t('marketplaces.sections')" />
        <BaseTabs v-model="period" :items="periodItems" :label="t('marketplaces.period')" />
      </div>

      <MarketplaceOverview v-if="tab === 'overview'" :site-id="site.id" :range="range" />
      <MarketplacePromotions v-else-if="tab === 'promotions'" :site-id="site.id" :range="range" />
      <MarketplaceBrands v-else :site-id="site.id" :range="range" @open-brand="openBrandPromotions" />
    </template>
  </div>
</template>
