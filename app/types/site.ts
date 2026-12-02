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
