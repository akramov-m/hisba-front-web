import type { BaseColor } from '~/types/base'
import type { CheckVerdict } from '~/types/check'
import type { CheckAnalysis, CheckRule, CheckRuleStatus } from '~/types/check'
import type { ExplanationAnswerSource, ExplanationPromotion } from '~/types/explanation'
import type { IconComponent } from '~/types/common'

export type AiChatRole = 'user' | 'assistant'

export type AiChatMessageStatus = 'pending' | 'done' | 'error'

export interface AiChatPromotion {
  id: string
  name: string
  siteName: string | null
  imageUrl: string | null
  amount: number | null
  oldAmount: number | null
  discountPercent: number | null
  currency: string
}

export interface AiChatMessage {
  id: string
  role: AiChatRole
  text: string
  status: AiChatMessageStatus
  title?: string
  verdict?: CheckVerdict
  source?: ExplanationAnswerSource
  question?: string
  details?: AiChatDetails
  typed?: boolean
}

export interface AiChatDetails {
  promotion: ExplanationPromotion
  analysis: CheckAnalysis | null
  rules: CheckRule[]
}

export interface AiChatRuleLine {
  code: string
  message: string
  icon: IconComponent
  textClass: string
}

export interface AiChatDetailsProps {
  paragraphs: string[]
  rules: AiChatRuleLine[]
  budget: number
  typing: boolean
}

export interface AiChatRuleStyle {
  icon: IconComponent
  textClass: string
}

export type AiChatRuleStyles = Partial<Record<CheckRuleStatus, AiChatRuleStyle>>

export interface AiChatState {
  open: boolean
  promotion: AiChatPromotion | null
  messages: AiChatMessage[]
  request: AiChatRequest | null
  sequence: number
}

export interface AiChatRequest {
  messageId: string
  promotionId: string
  question?: string
}

export interface AiChatVerdictStyle {
  color: BaseColor
}

export interface AiChatSuggestion {
  labelKey: string
}

export interface AiChatPanelProps {
  messages: AiChatMessage[]
  promotion: AiChatPromotion | null
  busy: boolean
}

export interface AiChatPanelEmits {
  send: [question: string]
  retry: [messageId: string]
  reset: []
  close: []
}

export interface AiChatMessageProps {
  message: AiChatMessage
}

export interface AiChatMessageEmits {
  retry: [messageId: string]
}
