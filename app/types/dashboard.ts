import type { IconComponent } from '~/types/common'
import type { SitePromotionRank, SitesOverview } from '~/types/site'

export type DashboardStatId = 'products' | 'sites' | 'brands' | 'priceChanges'

export interface DashboardStat {
  id: DashboardStatId
  labelKey: string
  hintKey: string
  icon: IconComponent
}

export interface DashboardPanel {
  titleKey: string
  descriptionKey: string
  icon: IconComponent
  wide?: boolean
}

export interface DashboardStatsProps {
  overview: SitesOverview | null
  loading: boolean
}

export interface DashboardPromotionRankingProps {
  ranking: SitePromotionRank[]
  loading: boolean
}
