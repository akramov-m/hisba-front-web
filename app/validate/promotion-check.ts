import { z } from 'zod'
import { PROMOTION_CHECK_LINK_MAX_LENGTH } from '~/constants/promotion-check'
import type { Translate } from '~/types/common'

const AMOUNT_PATTERN = /^\d+(\.\d+)?$/

const AMOUNT_SPACES = /[\s  ]/g

function normalizeAmount(value: string): string {
  return value.replace(AMOUNT_SPACES, '').replace(',', '.')
}

function isPositiveAmount(value: string): boolean {
  return AMOUNT_PATTERN.test(value) && Number(value) > 0
}

export function createLinkSchema(t: Translate) {
  return z.object({
    text: z.string()
      .trim()
      .min(1, t('validation.required'))
      .max(PROMOTION_CHECK_LINK_MAX_LENGTH, t('validation.tooLong')),
  })
}

export function createClaimSchema(t: Translate) {
  const optionalAmount = z.string()
    .transform(normalizeAmount)
    .refine(value => value === '' || isPositiveAmount(value), t('validation.positiveNumber'))

  return z.object({
    oldPrice: optionalAmount,
    newPrice: z.string()
      .transform(normalizeAmount)
      .refine(value => value !== '', t('validation.required'))
      .refine(value => value === '' || isPositiveAmount(value), t('validation.positiveNumber')),
    discountPercent: optionalAmount
      .refine(value => value === '' || Number(value) < 100, t('validation.percent')),
  })
}
