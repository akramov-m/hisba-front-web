import { siteApi } from '~/api/site.api'
import type { DateRange, Site, SiteDashboard, SitesOverview } from '~/types/site'

export const siteService = {
  async getAll(): Promise<Site[]> {
    const { data } = await siteApi.get<Site[]>('/sites')
    return data
  },

  async getDashboard(siteId: string, range: DateRange): Promise<SiteDashboard> {
    const { data } = await siteApi.get<SiteDashboard>(`/sites/${encodeURIComponent(siteId)}/dashboard`, { params: range })
    return data
  },

  async getOverview(): Promise<SitesOverview> {
    const { data } = await siteApi.get<SitesOverview>('/sites/overview')
    return data
  },
}
