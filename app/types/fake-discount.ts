import type { AuthUser } from '~/types/auth'
import type { PromotionProduct, PromotionSite } from '~/types/promotion'

export type FakeDiscountStatus = 'NEW' | 'REVIEWED'

export type FakeDiscountType = 'PRICE_RAISED_BEFORE_DISCOUNT' | 'INFLATED_OLD_PRICE'

export interface FakeDiscountEvidence {
  promotionId: string
  promotionStartedAt: string | null
  promotionAmount: number | null
  claimedOldAmount: number | null
  claimedDiscountPercent: number | null
  realDiscountPercent: number | null
  lowestPriceBefore: number | null
  highestPriceBefore: number | null
  priceBeforeRaise: number | null
  raisedPrice: number | null
  raisePercent: number | null
  raisedAt: string | null
  observationsBefore: number | null
  currency: string | null
}

export interface FakeDiscountReview {
  reviewedAt: string | null
  reviewedBy: AuthUser | null
  note: string | null
}

export interface FakeDiscount {
  id: string
  status: FakeDiscountStatus
  types: FakeDiscountType[]
  product: PromotionProduct | null
  site: PromotionSite | null
  evidence: FakeDiscountEvidence | null
  detectionsCount: number
  firstPromotionStartedAt: string | null
  detectedAt: string | null
  lastDetectedAt: string | null
  review: FakeDiscountReview | null
}

export interface FakeDiscountPage {
  items: FakeDiscount[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface FakeDiscountListParams {
  status?: FakeDiscountStatus
  siteId?: string
  type?: FakeDiscountType
  page: number
  size: number
}

export interface FakeDiscountReviewRequest {
  note?: string
}

export interface FakeDiscountReviewVariables {
  id: string
  body: FakeDiscountReviewRequest
}

export interface FakeDiscountWarningResponse {
  messageId: string
  fakeDiscountId: string
  topic: string
  sentAt: string
}
