import type { BaseColor, BaseSelectItem } from '~/types/base'
import type { IconComponent } from '~/types/common'
import type { FakeDiscount, FakeDiscountStatus, FakeDiscountType, FakeDiscountWarningResponse } from '~/types/fake-discount'

export type FakeDiscountStatusFilter = FakeDiscountStatus | 'all'

export type FakeDiscountTypeFilter = FakeDiscountType | 'all'

export interface FakeDiscountStatusOption {
  value: FakeDiscountStatusFilter
  labelKey: string
}

export interface FakeDiscountTypeOption {
  value: FakeDiscountTypeFilter
  labelKey: string
}

export interface FakeDiscountTypeStyle {
  labelKey: string
  color: BaseColor
}

export interface FakeDiscountStatusStyle {
  labelKey: string
  color: BaseColor
  icon: IconComponent
}

export interface FakeDiscountsToolbarProps {
  siteOptions: BaseSelectItem<string>[]
}

export interface FakeDiscountDetailsProps {
  item: FakeDiscount
}

export interface FakeDiscountFact {
  labelKey: string
  value: string
  tone?: 'default' | 'error' | 'success'
}

export interface FakeDiscountReviewFormProps {
  id: string
}

export interface FakeDiscountReviewFormEmits {
  success: []
  cancel: []
  warned: [response: FakeDiscountWarningResponse]
}

export interface FakeDiscountReviewFormState {
  note: string
}

export interface FakeDiscountsTableProps {
  items: FakeDiscount[]
  loading: boolean
  dimmed: boolean
  filtered: boolean
  errorMessage: string | null
}

export interface FakeDiscountsTableEmits {
  open: [id: string]
}
