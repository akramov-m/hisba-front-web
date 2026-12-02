import IconShieldAlert from '~/components/icons/IconShieldAlert.vue'
import IconShieldCheck from '~/components/icons/IconShieldCheck.vue'
import type { BaseTableColumnDefinition } from '~/types/base'
import type { ApiErrorMessageKeys } from '~/types/common'
import type { FakeDiscountStatus, FakeDiscountType } from '~/types/fake-discount'
import type {
  FakeDiscountStatusFilter,
  FakeDiscountStatusOption,
  FakeDiscountStatusStyle,
  FakeDiscountTypeFilter,
  FakeDiscountTypeOption,
  FakeDiscountTypeStyle,
} from '~/types/fake-discounts'

export const FAKE_DISCOUNTS_PAGE_SIZE = 20

export const FAKE_DISCOUNTS_SKELETON_ROWS = 8

export const FAKE_DISCOUNTS_ALL_SITES = 'all'

export const FAKE_DISCOUNTS_CASE_QUERY = 'case'

export const FAKE_DISCOUNTS_DEFAULT_STATUS: FakeDiscountStatusFilter = 'NEW'

export const FAKE_DISCOUNTS_DEFAULT_TYPE: FakeDiscountTypeFilter = 'all'

export const FAKE_DISCOUNTS_DEFAULT_CURRENCY = 'UZS'

export const FAKE_DISCOUNTS_EMPTY_VALUE = '—'

export const FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH = 2000

export const FAKE_DISCOUNT_STATUS_OPTIONS: FakeDiscountStatusOption[] = [
  { value: 'NEW', labelKey: 'fakeDiscounts.status.new' },
  { value: 'REVIEWED', labelKey: 'fakeDiscounts.status.reviewed' },
  { value: 'all', labelKey: 'fakeDiscounts.status.all' },
]

export const FAKE_DISCOUNT_TYPE_OPTIONS: FakeDiscountTypeOption[] = [
  { value: 'all', labelKey: 'fakeDiscounts.filters.allTypes' },
  { value: 'PRICE_RAISED_BEFORE_DISCOUNT', labelKey: 'fakeDiscounts.types.priceRaised' },
  { value: 'INFLATED_OLD_PRICE', labelKey: 'fakeDiscounts.types.inflatedOldPrice' },
]

export const FAKE_DISCOUNT_TYPE_STYLES: Record<FakeDiscountType, FakeDiscountTypeStyle> = {
  PRICE_RAISED_BEFORE_DISCOUNT: { labelKey: 'fakeDiscounts.types.priceRaised', color: 'error' },
  INFLATED_OLD_PRICE: { labelKey: 'fakeDiscounts.types.inflatedOldPrice', color: 'warning' },
}

export const FAKE_DISCOUNT_STATUS_STYLES: Record<FakeDiscountStatus, FakeDiscountStatusStyle> = {
  NEW: { labelKey: 'fakeDiscounts.status.new', color: 'error', icon: IconShieldAlert },
  REVIEWED: { labelKey: 'fakeDiscounts.status.reviewed', color: 'success', icon: IconShieldCheck },
}

export const FAKE_DISCOUNT_LOAD_ERROR_KEYS: ApiErrorMessageKeys = {
  403: { messageKey: 'errors.forbidden' },
  404: { messageKey: 'fakeDiscounts.errors.notFound' },
}

export const FAKE_DISCOUNT_REVIEW_ERROR_KEYS: ApiErrorMessageKeys = {
  403: { messageKey: 'errors.forbidden' },
  404: { messageKey: 'fakeDiscounts.errors.notFound' },
  409: { messageKey: 'fakeDiscounts.errors.alreadyReviewed' },
}

export const FAKE_DISCOUNT_WARNING_ERROR_KEYS: ApiErrorMessageKeys = {
  403: { messageKey: 'errors.forbidden' },
  404: { messageKey: 'fakeDiscounts.errors.notFound' },
  503: { messageKey: 'fakeDiscounts.warning.unavailable' },
}

export const FAKE_DISCOUNTS_TABLE_COLUMNS: BaseTableColumnDefinition[] = [
  { key: 'product', labelKey: 'fakeDiscounts.columns.product' },
  { key: 'site', labelKey: 'fakeDiscounts.columns.site', class: 'w-44', visibleFrom: 'lg' },
  { key: 'price', labelKey: 'fakeDiscounts.columns.price', align: 'right', class: 'w-32', visibleFrom: 'sm' },
  { key: 'discount', labelKey: 'fakeDiscounts.columns.discount', align: 'right', class: 'w-32', visibleFrom: 'md' },
  { key: 'status', labelKey: 'fakeDiscounts.columns.status', align: 'right', class: 'w-36' },
]
