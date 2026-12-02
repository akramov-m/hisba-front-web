import type { Promotion, PromotionSort } from '~/types/promotion'

export type PromotionDiscountFilter = 'all' | '10' | '30' | '50'

export interface PromotionSortOption {
  value: PromotionSort
  labelKey: string
}

export interface PromotionDiscountOption {
  value: PromotionDiscountFilter
  labelKey: string
}

export interface PromotionFilters {
  q: string
  siteId: string
  minDiscount: PromotionDiscountFilter
  sort: PromotionSort
}

export interface PromotionSiteOption {
  value: string
  label: string
}

export interface PromotionsToolbarProps {
  siteOptions: PromotionSiteOption[]
}

export interface PromotionsTableProps {
  promotions: Promotion[]
  loading: boolean
  dimmed: boolean
  filtered: boolean
  errorMessage: string | null
}
