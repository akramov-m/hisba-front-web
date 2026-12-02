import type { BaseTableColumnDefinition } from '~/types/base'
import type {
  MarketplaceBrandSort,
  MarketplaceBrandSortOption,
  MarketplacePeriod,
  MarketplacePromotionStatusFilter,
  MarketplacePromotionStatusOption,
  MarketplacePromotionStatusStyle,
  MarketplaceTab,
  MarketplaceTabDefinition,
} from '~/types/marketplaces'
import type { PromotionStatus } from '~/types/promotion'

export const MARKETPLACE_PERIODS: MarketplacePeriod[] = [7, 30, 90]

export const MARKETPLACE_DEFAULT_PERIOD: MarketplacePeriod = 30

export const MARKETPLACE_TABS: MarketplaceTabDefinition[] = [
  { value: 'overview', labelKey: 'marketplaces.tabs.overview' },
  { value: 'promotions', labelKey: 'marketplaces.tabs.promotions' },
  { value: 'brands', labelKey: 'marketplaces.tabs.brands' },
]

export const MARKETPLACE_DEFAULT_TAB: MarketplaceTab = 'overview'

export const MARKETPLACE_SHARED_QUERY_KEYS = ['period'] as const

export const MARKETPLACE_CHART_HEIGHT = 340

export const MARKETPLACE_EMPTY_VALUE = '—'

export const MARKETPLACE_TABLE_HEIGHT = '36rem'

export const MARKETPLACE_SKELETON_ROWS = 8

export const MARKETPLACE_ALL_BRANDS = 'all'

export const MARKETPLACE_PROMOTIONS_PAGE_SIZE = 20

export const MARKETPLACE_DEFAULT_PROMOTION_STATUS = 'all' satisfies MarketplacePromotionStatusFilter

export const MARKETPLACE_PROMOTION_STATUS_OPTIONS: MarketplacePromotionStatusOption[] = [
  { value: 'all', labelKey: 'marketplaces.promotions.status.all' },
  { value: 'ACTIVE', labelKey: 'marketplaces.promotions.status.active' },
  { value: 'ENDED', labelKey: 'marketplaces.promotions.status.ended' },
]

export const MARKETPLACE_PROMOTION_STATUS_STYLES: Record<PromotionStatus, MarketplacePromotionStatusStyle> = {
  ACTIVE: { labelKey: 'marketplaces.promotions.status.active', color: 'success' },
  ENDED: { labelKey: 'marketplaces.promotions.status.ended', color: 'neutral' },
}

export const MARKETPLACE_PROMOTIONS_TABLE_COLUMNS: BaseTableColumnDefinition[] = [
  { key: 'product', labelKey: 'marketplaces.promotions.columns.product' },
  { key: 'price', labelKey: 'marketplaces.promotions.columns.price', align: 'right', class: 'w-32' },
  { key: 'discount', labelKey: 'marketplaces.promotions.columns.discount', align: 'right', class: 'w-24', visibleFrom: 'md' },
  { key: 'status', labelKey: 'marketplaces.promotions.columns.status', class: 'w-44', visibleFrom: 'lg' },
  { key: 'actions', labelKey: 'marketplaces.promotions.columns.actions', align: 'right', class: 'w-28 xl:w-48', hideLabel: true, visibleFrom: 'sm' },
]

export const MARKETPLACE_DEFAULT_BRAND_SORT: MarketplaceBrandSort = 'products'

export const MARKETPLACE_BRAND_SORT_OPTIONS: MarketplaceBrandSortOption[] = [
  { value: 'products', labelKey: 'marketplaces.brands.sort.products' },
  { value: 'onSale', labelKey: 'marketplaces.brands.sort.onSale' },
  { value: 'discount', labelKey: 'marketplaces.brands.sort.discount' },
  { value: 'priceChanges', labelKey: 'marketplaces.brands.sort.priceChanges' },
  { value: 'promotions', labelKey: 'marketplaces.brands.sort.promotions' },
]

export const MARKETPLACE_BRANDS_TABLE_COLUMNS: BaseTableColumnDefinition[] = [
  { key: 'brand', labelKey: 'marketplaces.brands.columns.brand' },
  { key: 'products', labelKey: 'marketplaces.brands.columns.products', align: 'right', class: 'w-28' },
  { key: 'onSale', labelKey: 'marketplaces.brands.columns.onSale', align: 'right', class: 'w-32', visibleFrom: 'sm' },
  { key: 'discount', labelKey: 'marketplaces.brands.columns.discount', align: 'right', class: 'w-32', visibleFrom: 'md' },
  { key: 'priceChanges', labelKey: 'marketplaces.brands.columns.priceChanges', align: 'right', class: 'w-36', visibleFrom: 'lg' },
  { key: 'promotions', labelKey: 'marketplaces.brands.columns.promotions', align: 'right', class: 'w-28', visibleFrom: 'xl' },
  { key: 'outOfStock', labelKey: 'marketplaces.brands.columns.outOfStock', align: 'right', class: 'w-32', visibleFrom: 'xl' },
]
