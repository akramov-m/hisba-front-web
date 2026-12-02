import IconCircleCheck from '~/components/icons/IconCircleCheck.vue'
import IconCircleDashed from '~/components/icons/IconCircleDashed.vue'
import IconCircleMinus from '~/components/icons/IconCircleMinus.vue'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconTriangleAlert from '~/components/icons/IconTriangleAlert.vue'
import type { AiChatRuleStyles, AiChatSuggestion, AiChatVerdictStyle } from '~/types/ai-chat'
import type { CheckVerdict } from '~/types/check'
import type { ExplanationErrorCode } from '~/types/explanation'

export const AI_CHAT_STATE = 'ai-chat'

export const AI_QUESTION_MAX_LENGTH = 500

export const AI_CHAT_SUGGESTIONS: AiChatSuggestion[] = [
  { labelKey: 'aiChat.suggestions.isReal' },
  { labelKey: 'aiChat.suggestions.priceBefore' },
  { labelKey: 'aiChat.suggestions.worthBuying' },
]

export const AI_CHAT_ERROR_KEYS: Record<ExplanationErrorCode, { messageKey: string }> = {
  promotion_not_found: { messageKey: 'aiChat.errors.notFound' },
  invalid_request: { messageKey: 'aiChat.errors.invalid' },
  upstream_failed: { messageKey: 'aiChat.errors.upstream' },
  extraction_failed: { messageKey: 'aiChat.errors.upstream' },
}

export const AI_CHAT_VERDICT_STYLES: Record<CheckVerdict, AiChatVerdictStyle> = {
  compliant: { color: 'success' },
  violation: { color: 'error' },
  insufficient_data: { color: 'warning' },
  not_regulated: { color: 'neutral' },
  no_promotion: { color: 'neutral' },
  product_not_found: { color: 'warning' },
  ambiguous_product: { color: 'info' },
}

export const AI_CHAT_RULE_STYLES: AiChatRuleStyles = {
  passed: { icon: IconCircleCheck, textClass: 'text-success' },
  failed: { icon: IconCircleX, textClass: 'text-error' },
  warning: { icon: IconTriangleAlert, textClass: 'text-warning' },
  inconclusive: { icon: IconCircleDashed, textClass: 'text-warning' },
  exempt: { icon: IconCircleMinus, textClass: 'text-muted' },
}

export const AI_TYPEWRITER_MIN_CHARS_PER_SECOND = 90

export const AI_TYPEWRITER_MAX_DURATION_MS = 6000

export const AI_CHAT_STICK_TO_BOTTOM_PX = 96
