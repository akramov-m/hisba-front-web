import type { Promotion, PromotionStatus } from '~/types/promotion'
import type { DateRange, SiteBrandStats, SiteDashboard, SitePromotionDay } from '~/types/site'

export interface MarketplaceHeaderProps {
  name: string
  logoUrl: string | null
}

export type MarketplacePeriod = 7 | 30 | 90

export type MarketplaceTab = 'overview' | 'promotions' | 'brands'

export interface MarketplaceTabDefinition {
  value: MarketplaceTab
  labelKey: string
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

export type MarketplacePromotionStatusFilter = 'all' | PromotionStatus

export interface MarketplacePromotionStatusOption {
  value: MarketplacePromotionStatusFilter
  labelKey: string
}

export interface MarketplacePromotionStatusStyle {
  labelKey: string
  color: 'success' | 'neutral'
}

export interface MarketplaceBrandOption {
  value: string
  label: string
}

export interface MarketplacePromotionsProps {
  siteId: string
  range: DateRange
}

export interface MarketplacePromotionsToolbarProps {
  brandOptions: MarketplaceBrandOption[]
}

export interface MarketplacePromotionsTableProps {
  promotions: Promotion[]
  loading: boolean
  dimmed: boolean
  filtered: boolean
  errorMessage: string | null
}

export type MarketplaceBrandSort = 'products' | 'onSale' | 'discount' | 'priceChanges' | 'promotions'

export interface MarketplaceBrandSortOption {
  value: MarketplaceBrandSort
  labelKey: string
}

export interface MarketplaceBrandsProps {
  siteId: string
  range: DateRange
}

export interface MarketplaceBrandsEmits {
  openBrand: [brandId: string]
}

export interface MarketplaceBrandsTableProps {
  brands: SiteBrandStats[]
  loading: boolean
  dimmed: boolean
  filtered: boolean
  errorMessage: string | null
}

export interface MarketplaceBrandsTableEmits {
  select: [brandId: string]
}
