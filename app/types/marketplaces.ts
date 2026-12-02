import type { IconComponent } from '~/types/common'
import type { DateRange, SiteDashboard, SitePromotionDay } from '~/types/site'

export interface MarketplaceHeaderProps {
  name: string
  logoUrl: string | null
}

export type MarketplacePeriod = 7 | 30 | 90

export type MarketplaceTab = 'overview' | 'products' | 'promotions' | 'priceChanges' | 'categories' | 'brands'

export interface MarketplaceTabDefinition {
  value: MarketplaceTab
  labelKey: string
  icon: IconComponent
}

export interface MarketplaceOverviewProps {
  siteId: string
  range: DateRange
}

export interface MarketplaceStatsProps {
  dashboard: SiteDashboard | null
  loading: boolean
}

export interface MarketplacePromotionChartProps {
  promotions: SitePromotionDay[]
  loading: boolean
}

export type MarketplaceStatTone = 'success' | 'error' | 'neutral'
