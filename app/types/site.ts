import type { PromotionSort, PromotionStatus } from '~/types/promotion'

export interface Site {
  id: string
  name: string | null
  logoUrl: string | null
}

export interface DateRange {
  from: string
  to: string
}

export interface SiteCountWithAdded {
  total: number | null
  added: number | null
}

export interface SiteCountWithShare {
  count: number | null
  sharePercent: number | null
}

export interface SiteAverageDiscount {
  percent: number | null
  changePp: number | null
}

export interface SitePriceChanges {
  total: number | null
  up: number | null
  down: number | null
}

export interface SitePromotionDay {
  date: string
  observedProducts: number | null
  onSaleProducts: number | null
  averageDiscountPercent: number | null
}

export interface SiteDashboard {
  siteId: string
  from: string
  to: string
  zone: string
  products: SiteCountWithAdded | null
  onSale: SiteCountWithShare | null
  averageDiscount: SiteAverageDiscount | null
  priceChanges: SitePriceChanges | null
  outOfStock: SiteCountWithShare | null
  brands: SiteCountWithAdded | null
  promotions: SitePromotionDay[] | null
}

export interface SitesOverviewPriceChanges {
  total: number | null
  up: number | null
  down: number | null
  from: string | null
  to: string | null
}

export interface SitePromotionRank {
  rank: number
  siteId: string
  name: string | null
  logoUrl: string | null
  onSaleProducts: number | null
  pricedProducts: number | null
  sharePercent: number | null
  averageDiscountPercent: number | null
}

export interface SitesOverview {
  products: number | null
  sites: number | null
  brands: number | null
  priceChanges: SitesOverviewPriceChanges | null
  promotionRanking: SitePromotionRank[] | null
}

export interface SiteBrand {
  id: string
  name: string | null
  imageUrl: string | null
}

export interface SiteBrandStats {
  brand: SiteBrand
  products: SiteCountWithAdded | null
  onSale: SiteCountWithShare | null
  averageDiscountPercent: number | null
  priceChanges: SitePriceChanges | null
  promotionsStarted: number | null
  outOfStock: SiteCountWithShare | null
}

export interface SiteBrandStatsResponse {
  siteId: string
  from: string
  to: string
  zone: string
  brands: SiteBrandStats[] | null
}

export interface SitePromotionListParams {
  from: string
  to: string
  status?: PromotionStatus
  brandId?: string
  q?: string
  minDiscount?: number
  sort: PromotionSort
  page: number
  size: number
}
