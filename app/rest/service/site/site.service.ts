import { siteApi } from '~/api/site.api'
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

function sitePath(siteId: string, path: string): string {
  return `/sites/${encodeURIComponent(siteId)}${path}`
}

export const siteService = {
  async getAll(): Promise<Site[]> {
    const { data } = await siteApi.get<Site[]>('/sites')
    return data
  },

  async getDashboard(siteId: string, range: DateRange): Promise<SiteDashboard> {
    const { data } = await siteApi.get<SiteDashboard>(sitePath(siteId, '/dashboard'), { params: range })
    return data
  },

  async getOverview(): Promise<SitesOverview> {
    const { data } = await siteApi.get<SitesOverview>('/sites/overview')
    return data
  },

  async getBrands(siteId: string): Promise<SiteBrand[]> {
    const { data } = await siteApi.get<SiteBrand[]>(sitePath(siteId, '/brands'))
    return data
  },

  async getBrandStats(siteId: string, range: DateRange): Promise<SiteBrandStatsResponse> {
    const { data } = await siteApi.get<SiteBrandStatsResponse>(sitePath(siteId, '/brands/stats'), { params: range })
    return data
  },

  async getPromotions(siteId: string, params: SitePromotionListParams): Promise<PromotionPage> {
    const { data } = await siteApi.get<PromotionPage>(sitePath(siteId, '/promotions'), { params })
    return data
  },
}
