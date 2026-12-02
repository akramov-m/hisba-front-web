import type { BaseTableColumnDefinition } from '~/types/base'
import type { PromotionSort } from '~/types/promotion'
import type { PromotionDiscountFilter, PromotionDiscountOption, PromotionSortOption } from '~/types/promotions'

export const PROMOTIONS_PAGE_SIZE = 20

export const PROMOTIONS_SEARCH_DEBOUNCE_MS = 400

export const PROMOTIONS_ALL_SITES = 'all'

export const PROMOTIONS_DEFAULT_SORT: PromotionSort = 'DISCOUNT'

export const PROMOTIONS_DEFAULT_DISCOUNT: PromotionDiscountFilter = 'all'

export const PROMOTIONS_SKELETON_ROWS = 8

export const PROMOTIONS_EMPTY_VALUE = '—'

export const PROMOTIONS_DEFAULT_CURRENCY = 'UZS'

export const PROMOTIONS_SORT_OPTIONS: PromotionSortOption[] = [
  { value: 'DISCOUNT', labelKey: 'promotions.sort.discount' },
  { value: 'NEWEST', labelKey: 'promotions.sort.newest' },
  { value: 'PRICE_ASC', labelKey: 'promotions.sort.priceAsc' },
  { value: 'PRICE_DESC', labelKey: 'promotions.sort.priceDesc' },
]

export const PROMOTIONS_DISCOUNT_OPTIONS: PromotionDiscountOption[] = [
  { value: 'all', labelKey: 'promotions.discount.all' },
  { value: '10', labelKey: 'promotions.discount.from10' },
  { value: '30', labelKey: 'promotions.discount.from30' },
  { value: '50', labelKey: 'promotions.discount.from50' },
]

export const PROMOTIONS_AVAILABILITY: Record<string, { labelKey: string }> = {
  OUT_OF_STOCK: { labelKey: 'promotions.availability.outOfStock' },
  PRE_ORDER: { labelKey: 'promotions.availability.preOrder' },
}

export const PROMOTIONS_TABLE_COLUMNS: BaseTableColumnDefinition[] = [
  { key: 'product', labelKey: 'promotions.columns.product' },
  { key: 'site', labelKey: 'promotions.columns.site', class: 'w-44', visibleFrom: 'lg' },
  { key: 'price', labelKey: 'promotions.columns.price', align: 'right', class: 'w-32' },
  { key: 'discount', labelKey: 'promotions.columns.discount', align: 'right', class: 'w-28', visibleFrom: 'md' },
  { key: 'actions', labelKey: 'promotions.columns.actions', align: 'right', class: 'w-28 xl:w-48', hideLabel: true, visibleFrom: 'sm' },
]
