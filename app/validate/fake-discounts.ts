import { z } from 'zod'
import { FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH } from '~/constants/fake-discounts'
import type { Translate } from '~/types/common'

export function createFakeDiscountReviewSchema(t: Translate) {
  return z.object({
    note: z.string().trim().max(FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH, t('validation.tooLong')),
  })
}
