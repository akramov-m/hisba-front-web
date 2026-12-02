import IconCircleCheck from '~/components/icons/IconCircleCheck.vue'
import IconCircleDashed from '~/components/icons/IconCircleDashed.vue'
import IconCircleMinus from '~/components/icons/IconCircleMinus.vue'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconImageUp from '~/components/icons/IconImageUp.vue'
import IconInfo from '~/components/icons/IconInfo.vue'
import IconLink from '~/components/icons/IconLink.vue'
import IconPackageSearch from '~/components/icons/IconPackageSearch.vue'
import IconTriangleAlert from '~/components/icons/IconTriangleAlert.vue'
import type { BaseColor } from '~/types/base'
import type { CheckClaimSource, CheckErrorCode, CheckRuleStatus, CheckVerdict } from '~/types/check'
import type { PromotionCheckAppearance, PromotionCheckErrorMessage, PromotionCheckLabel, PromotionCheckMode, PromotionCheckModeDefinition } from '~/types/promotion-check'

export const PROMOTION_CHECK_MODES: PromotionCheckModeDefinition[] = [
  { value: 'photo', labelKey: 'promotionCheck.modes.photo', icon: IconImageUp },
  { value: 'link', labelKey: 'promotionCheck.modes.link', icon: IconLink },
]

export const PROMOTION_CHECK_DEFAULT_MODE: PromotionCheckMode = 'photo'

export const PROMOTION_CHECK_DEFAULT_ACCEPT = ['image/jpeg', 'image/png', 'image/webp']

export const PROMOTION_CHECK_DEFAULT_MAX_UPLOAD_MB = 10

export const PROMOTION_CHECK_LINK_MAX_LENGTH = 4096

export const PROMOTION_CHECK_CHART_HEIGHT = 300

export const PROMOTION_CHECK_EMPTY_VALUE = '—'

export const PROMOTION_CHECK_VERDICTS: Record<CheckVerdict, PromotionCheckAppearance> = {
  compliant: { labelKey: 'promotionCheck.verdicts.compliant', color: 'success', icon: IconCircleCheck },
  violation: { labelKey: 'promotionCheck.verdicts.violation', color: 'error', icon: IconCircleX },
  insufficient_data: { labelKey: 'promotionCheck.verdicts.insufficientData', color: 'warning', icon: IconTriangleAlert },
  not_regulated: { labelKey: 'promotionCheck.verdicts.notRegulated', color: 'neutral', icon: IconCircleMinus },
  no_promotion: { labelKey: 'promotionCheck.verdicts.noPromotion', color: 'neutral', icon: IconCircleMinus },
  product_not_found: { labelKey: 'promotionCheck.verdicts.productNotFound', color: 'warning', icon: IconPackageSearch },
  ambiguous_product: { labelKey: 'promotionCheck.verdicts.ambiguousProduct', color: 'info', icon: IconInfo },
}

export const PROMOTION_CHECK_RULE_STATUSES: Record<CheckRuleStatus, PromotionCheckAppearance> = {
  passed: { labelKey: 'promotionCheck.ruleStatus.passed', color: 'success', icon: IconCircleCheck },
  failed: { labelKey: 'promotionCheck.ruleStatus.failed', color: 'error', icon: IconCircleX },
  warning: { labelKey: 'promotionCheck.ruleStatus.warning', color: 'warning', icon: IconTriangleAlert },
  inconclusive: { labelKey: 'promotionCheck.ruleStatus.inconclusive', color: 'warning', icon: IconCircleDashed },
  skipped: { labelKey: 'promotionCheck.ruleStatus.skipped', color: 'neutral', icon: IconCircleMinus },
  exempt: { labelKey: 'promotionCheck.ruleStatus.exempt', color: 'neutral', icon: IconCircleMinus },
}

export const PROMOTION_CHECK_RULE_LABELS: Record<string, PromotionCheckLabel> = {
  category_exemption: { labelKey: 'promotionCheck.rules.categoryExemption' },
  lowest_price_30d: { labelKey: 'promotionCheck.rules.lowestPrice30d' },
  history_coverage: { labelKey: 'promotionCheck.rules.historyCoverage' },
  discount_percent_matches: { labelKey: 'promotionCheck.rules.discountPercentMatches' },
  current_price_matches: { labelKey: 'promotionCheck.rules.currentPriceMatches' },
}

export const PROMOTION_CHECK_SOURCES: Record<CheckClaimSource, PromotionCheckLabel> = {
  photo: { labelKey: 'promotionCheck.sources.photo' },
  code: { labelKey: 'promotionCheck.sources.code' },
  manual: { labelKey: 'promotionCheck.sources.manual' },
}

export const PROMOTION_CHECK_ERRORS: Record<CheckErrorCode, PromotionCheckErrorMessage> = {
  invalid_request: { messageKey: 'promotionCheck.errors.invalidRequest' },
  image_rejected: { messageKey: 'promotionCheck.errors.imageRejected' },
  image_too_large: { messageKey: 'promotionCheck.errors.imageTooLarge' },
  not_a_promotion: { messageKey: 'promotionCheck.errors.notAPromotion' },
  unsupported_code: { messageKey: 'promotionCheck.errors.unsupportedCode' },
  extraction_failed: { messageKey: 'promotionCheck.errors.extractionFailed' },
  upstream_failed: { messageKey: 'promotionCheck.errors.upstreamFailed' },
}

export const PROMOTION_CHECK_TONE_TILE: Record<BaseColor, string> = {
  success: 'bg-success/10 text-success ring-success/20',
  error: 'bg-error/10 text-error ring-error/20',
  warning: 'bg-warning/10 text-warning ring-warning/20',
  info: 'bg-info/10 text-info ring-info/20',
  neutral: 'bg-elevated text-muted ring-default',
  primary: 'bg-primary/10 text-primary ring-primary/20',
}

export const PROMOTION_CHECK_TONE_TEXT: Record<BaseColor, string> = {
  success: 'text-success',
  error: 'text-error',
  warning: 'text-warning',
  info: 'text-info',
  neutral: 'text-muted',
  primary: 'text-primary',
}
