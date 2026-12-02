import type { BaseColor } from '~/types/base'
import type { CheckAnalysis, CheckCandidate, CheckClaim, CheckManualRequest, CheckPricePoint, CheckProduct, CheckReport, CheckRule } from '~/types/check'
import type { IconComponent } from '~/types/common'

export type PromotionCheckMode = 'photo' | 'link'

export interface PromotionCheckModeDefinition {
  value: PromotionCheckMode
  labelKey: string
  icon: IconComponent
}

export interface PromotionCheckLabel {
  labelKey: string
}

export interface PromotionCheckErrorMessage {
  messageKey: string
}

export interface PromotionCheckAppearance {
  labelKey: string
  color: BaseColor
  icon: IconComponent
}

export interface PromotionCheckFormProps {
  mode: PromotionCheckMode
  loading: boolean
  accept: string[]
  maxUploadMb: number
}

export interface PromotionCheckFormEmits {
  photo: [image: File]
  link: [text: string]
}

export interface PromotionCheckLinkForm {
  text: string
}

export interface PromotionCheckClaimFormState {
  oldPrice: string
  newPrice: string
  discountPercent: string
}

export interface PromotionCheckReportProps {
  report: CheckReport
  loading: boolean
}

export interface PromotionCheckReportEmits {
  manual: [request: CheckManualRequest]
}

export interface PromotionCheckConclusionProps {
  report: CheckReport | null
  analyzing: boolean
  refreshing: boolean
  errorMessage: string | null
}

export interface PromotionCheckProductProps {
  product: CheckProduct
}

export interface PromotionCheckAnalysisProps {
  analysis: CheckAnalysis
  currency: string
}

export interface PromotionCheckRulesProps {
  rules: CheckRule[]
}

export interface PromotionCheckHistoryProps {
  history: CheckPricePoint[]
  analysis: CheckAnalysis | null
  currency: string
}

export interface PromotionCheckCandidatesProps {
  candidates: CheckCandidate[]
  loading: boolean
}

export interface PromotionCheckCandidatesEmits {
  select: [productId: string]
}

export interface PromotionCheckClaimFormProps {
  claim: CheckClaim
  loading: boolean
  cancelable: boolean
}

export interface PromotionCheckClaimFormEmits {
  submit: [prices: PromotionCheckClaimFormState]
  cancel: []
}
