import { keepPreviousData, useQuery } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import type { MaybeRefOrGetter } from 'vue'
import { siteService } from '~/rest/service/site/site.service'
import type { ApiError } from '~/types/common'
import type { PromotionPage } from '~/types/promotion'
import type {
  DateRange,
  Site,
  SiteBrand,
  SiteBrandStatsResponse,
  SiteDashboard,
  SitePromotionListParams,
  SitesOverview,
} from '~/types/site'

export function useSiteQuery() {
  const useSiteListQuery = () => useQuery<Site[], AxiosError<ApiError>>({
    queryKey: ['site', 'list'],
    queryFn: siteService.getAll,
  })

  const useSiteDashboardQuery = (siteId: MaybeRefOrGetter<string | null>, range: MaybeRefOrGetter<DateRange>) => useQuery<SiteDashboard, AxiosError<ApiError>>({
    queryKey: computed(() => ['site', 'dashboard', toValue(siteId), toValue(range).from, toValue(range).to]),
    queryFn: () => siteService.getDashboard(toValue(siteId) ?? '', toValue(range)),
    enabled: computed(() => Boolean(toValue(siteId))),
    placeholderData: keepPreviousData,
  })

  const useSiteOverviewQuery = () => useQuery<SitesOverview, AxiosError<ApiError>>({
    queryKey: ['site', 'overview'],
    queryFn: siteService.getOverview,
  })

  const useSiteBrandListQuery = (siteId: MaybeRefOrGetter<string | null>) => useQuery<SiteBrand[], AxiosError<ApiError>>({
    queryKey: computed(() => ['site', 'brands', toValue(siteId)]),
    queryFn: () => siteService.getBrands(toValue(siteId) ?? ''),
    enabled: computed(() => Boolean(toValue(siteId))),
  })

  const useSiteBrandStatsQuery = (siteId: MaybeRefOrGetter<string | null>, range: MaybeRefOrGetter<DateRange>) => useQuery<SiteBrandStatsResponse, AxiosError<ApiError>>({
    queryKey: computed(() => ['site', 'brand-stats', toValue(siteId), toValue(range).from, toValue(range).to]),
    queryFn: () => siteService.getBrandStats(toValue(siteId) ?? '', toValue(range)),
    enabled: computed(() => Boolean(toValue(siteId))),
    placeholderData: keepPreviousData,
  })

  const useSitePromotionPageQuery = (siteId: MaybeRefOrGetter<string | null>, params: MaybeRefOrGetter<SitePromotionListParams>) => useQuery<PromotionPage, AxiosError<ApiError>>({
    queryKey: computed(() => ['site', 'promotions', toValue(siteId), toValue(params)]),
    queryFn: () => siteService.getPromotions(toValue(siteId) ?? '', toValue(params)),
    enabled: computed(() => Boolean(toValue(siteId))),
    placeholderData: keepPreviousData,
  })

  return {
    useSiteListQuery,
    useSiteDashboardQuery,
    useSiteOverviewQuery,
    useSiteBrandListQuery,
    useSiteBrandStatsQuery,
    useSitePromotionPageQuery,
  }
}
