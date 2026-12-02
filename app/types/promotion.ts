export type PromotionSort = 'DISCOUNT' | 'NEWEST' | 'PRICE_ASC' | 'PRICE_DESC'

export type PromotionStatus = 'ACTIVE' | 'ENDED'

export type PriceAvailability = 'IN_STOCK' | 'OUT_OF_STOCK' | 'PRE_ORDER' | 'UNKNOWN'

export interface PromotionProduct {
  id: string
  siteCode: string | null
  siteName: string | null
  name: string | null
  brand: string | null
  model: string | null
  category: string | null
  url: string | null
  imageUrl: string | null
}

export interface PromotionSite {
  id: string
  name: string | null
  logoUrl: string | null
}

export interface PromotionPrice {
  scrapedAt: string | null
  amount: number | null
  oldAmount: number | null
  discountPercent: number | null
  currency: string | null
  availability: PriceAvailability | null
}

export interface Promotion {
  id: string
  product: PromotionProduct | null
  site: PromotionSite | null
  price: PromotionPrice | null
  startedAt: string | null
  status: PromotionStatus | null
  endedAt: string | null
}

export interface PromotionPage {
  items: Promotion[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface PromotionListParams {
  siteId?: string
  q?: string
  minDiscount?: number
  sort: PromotionSort
  page: number
  size: number
}
