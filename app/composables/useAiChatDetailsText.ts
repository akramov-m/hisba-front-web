import type { MaybeRefOrGetter } from 'vue'
import { AI_CHAT_RULE_STYLES } from '~/constants/common/ai-chat'
import type { AiChatDetails, AiChatRuleLine } from '~/types/ai-chat'

export function useAiChatDetailsText(details: MaybeRefOrGetter<AiChatDetails | undefined>, includeRules: MaybeRefOrGetter<boolean>) {
  const { t } = useI18n()
  const { formatMoney, formatDecimalPercent, formatInteger } = useNumberFormat()
  const { formatDate, formatDateRange } = useDate()

  const paragraphs = computed<string[]>(() => {
    const value = toValue(details)
    if (!value) {
      return []
    }
    const { product, startedAt, firstPrice, lastPrice, before30Days, before120Days } = value.promotion
    const analysis = value.analysis
    const currency = firstPrice.currency || lastPrice.currency
    const money = (amount: string | null | undefined) => formatMoney(amount, currency)
    const lines: string[] = []
    const date = formatDate(startedAt) ?? ''

    lines.push(product.siteName
      ? t('aiChat.details.intro', { site: product.siteName, product: product.name, date })
      : t('aiChat.details.introNoSite', { product: product.name, date }))

    const startPrice = money(firstPrice.amount)
    const startOldPrice = money(firstPrice.oldAmount)
    const advertised = formatDecimalPercent(analysis?.advertisedDiscountPercent)
    if (startPrice && startOldPrice && advertised) {
      lines.push(t('aiChat.details.start', { price: startPrice, oldPrice: startOldPrice, percent: advertised }))
    }
    else if (startPrice) {
      lines.push(t('aiChat.details.startNoOld', { price: startPrice }))
    }

    const currentPrice = money(lastPrice.amount)
    const currentOldPrice = money(lastPrice.oldAmount)
    const currentDate = formatDate(lastPrice.at) ?? ''
    if (currentPrice) {
      lines.push(currentOldPrice
        ? t('aiChat.details.currentWithOld', { date: currentDate, price: currentPrice, oldPrice: currentOldPrice })
        : t('aiChat.details.current', { date: currentDate, price: currentPrice }))
    }

    const min30 = money(before30Days.minAmount)
    const max30 = money(before30Days.maxAmount)
    const average30 = money(before30Days.averageAmount)
    lines.push(min30 && max30 && average30
      ? t('aiChat.details.window30', {
          range: formatDateRange(before30Days.start, before30Days.end) ?? '',
          min: min30,
          max: max30,
          average: average30,
          observations: formatInteger(before30Days.observations) ?? '0',
          inStock: formatInteger(before30Days.inStockObservations) ?? '0',
        })
      : t('aiChat.details.window30Empty'))

    const min120 = money(before120Days.minAmount)
    const max120 = money(before120Days.maxAmount)
    if (min120 && max120) {
      lines.push(t('aiChat.details.window120', { min: min120, max: max120 }))
    }

    const reference = money(analysis?.referencePrice)
    const real = formatDecimalPercent(analysis?.realDiscountPercent)
    if (reference && real) {
      lines.push(t('aiChat.details.rule', { reference, real }))
    }

    return lines
  })

  const rules = computed<AiChatRuleLine[]>(() => {
    const value = toValue(details)
    if (!value || !toValue(includeRules)) {
      return []
    }
    return value.rules.flatMap((rule) => {
      const style = AI_CHAT_RULE_STYLES[rule.status]
      return style ? [{ code: rule.code, message: rule.message, icon: style.icon, textClass: style.textClass }] : []
    })
  })

  const length = computed(() => [...paragraphs.value, ...rules.value.map(rule => rule.message)]
    .reduce((sum, text) => sum + text.length, 0))

  return { paragraphs, rules, length }
}
