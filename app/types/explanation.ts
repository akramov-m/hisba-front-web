import type { CheckAnalysis, CheckPricePoint, CheckProduct, CheckRule, CheckVerdict } from '~/types/check'

export type ExplanationAnswerSource = 'ai' | 'template'

export type ExplanationErrorCode =
  | 'promotion_not_found'
  | 'invalid_request'
  | 'upstream_failed'
  | 'extraction_failed'

export interface ExplanationRequest {
  promotionId: string
  question?: string
}

export type ExplanationPromotionStatus = 'active' | 'ended'

export interface ExplanationPriceWindow {
  start: string
  end: string
  observations: number
  inStockObservations: number
  minAmount: string | null
  maxAmount: string | null
  averageAmount: string | null
}

export interface ExplanationPromotion {
  id: string
  status: ExplanationPromotionStatus
  product: CheckProduct
  startedAt: string
  endedAt: string | null
  firstPrice: CheckPricePoint
  lastPrice: CheckPricePoint
  before30Days: ExplanationPriceWindow
  before120Days: ExplanationPriceWindow
}

export interface ExplanationCheck {
  summary: string
  analysis: CheckAnalysis | null
  rules: CheckRule[]
}

export interface PromotionExplanation {
  promotionId: string
  question: string | null
  answer: string
  answerSource: ExplanationAnswerSource
  model: string | null
  promptVersion: string | null
  verdict: CheckVerdict
  title: string
  promotion: ExplanationPromotion | null
  check: ExplanationCheck | null
}
