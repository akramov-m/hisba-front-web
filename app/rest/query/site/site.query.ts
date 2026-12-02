import { keepPreviousData, useQuery } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import type { MaybeRefOrGetter } from 'vue'
import { siteService } from '~/rest/service/site/site.service'
import type { ApiError } from '~/types/common'
import type { DateRange, Site, SiteDashboard, SitesOverview } from '~/types/site'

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

  return { useSiteListQuery, useSiteDashboardQuery, useSiteOverviewQuery }
}
