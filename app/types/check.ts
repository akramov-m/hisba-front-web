export type CheckVerdict =
  | 'compliant'
  | 'violation'
  | 'insufficient_data'
  | 'not_regulated'
  | 'no_promotion'
  | 'product_not_found'
  | 'ambiguous_product'

export type CheckTone = 'success' | 'danger' | 'warning' | 'neutral' | 'info'

export type CheckClaimSource = 'photo' | 'code' | 'manual'

export type CheckRuleStatus = 'passed' | 'failed' | 'warning' | 'inconclusive' | 'skipped' | 'exempt'

export type CheckErrorCode =
  | 'invalid_request'
  | 'image_rejected'
  | 'image_too_large'
  | 'not_a_promotion'
  | 'unsupported_code'
  | 'extraction_failed'
  | 'upstream_failed'

export interface CheckApiError {
  error: CheckErrorCode | string
  detail: string
}

export interface CheckClaim {
  source: CheckClaimSource
  siteCode: string | null
  storeName: string | null
  brand: string | null
  model: string | null
  productName: string | null
  category: string | null
  oldPrice: string | null
  newPrice: string | null
  discountPercent: string | null
  currency: string
}

export interface CheckProduct {
  id: string
  siteCode: string
  siteName: string | null
  name: string
  brand: string | null
  model: string | null
  category: string | null
  url: string | null
  imageUrl: string | null
}

export interface CheckCandidate {
  product: CheckProduct
  score: number
}

export interface CheckAnalysis {
  promoPrice: string | null
  shownOldPrice: string | null
  referencePrice: string | null
  referenceAt: string | null
  promotionStart: string | null
  promotionStartObserved: boolean
  windowStart: string | null
  windowEnd: string | null
  advertisedDiscountPercent: string | null
  realDiscountPercent: string | null
}

export interface CheckRule {
  code: string
  status: CheckRuleStatus
  critical: boolean
  message: string
}

export interface CheckPricePoint {
  at: string
  amount: string
  oldAmount: string | null
  currency: string
  availability: string
}

export interface CheckExtraction {
  model: string
  promptVersion: string
  confidence: number
}

export interface CheckReport {
  id: string
  checkedAt: string
  verdict: CheckVerdict
  title: string
  summary: string
  needsReview: boolean
  claim: CheckClaim
  product: CheckProduct | null
  candidates: CheckCandidate[]
  analysis: CheckAnalysis | null
  rules: CheckRule[]
  history: CheckPricePoint[]
  extraction: CheckExtraction | null
}

export interface CheckCodeRequest {
  text: string
}

export interface CheckManualRequest {
  productId?: string | null
  siteCode?: string | null
  brand?: string | null
  model?: string | null
  productName?: string | null
  oldPrice?: string | null
  newPrice?: string | null
  discountPercent?: string | null
  currency?: string
}

export interface CheckVerdictInfo {
  code: CheckVerdict
  title: string
  tone: CheckTone
}

export interface CheckMeta {
  verdicts: CheckVerdictInfo[]
  ruleCodes: string[]
  sites: string[]
  maxUploadMb: number
  acceptedImageTypes: string[]
  visionProvider: string
}
