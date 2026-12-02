import { z } from 'zod'
import { EMAIL_MAX_LENGTH } from '~/constants/common/auth'
import type { Translate } from '~/types/common'

export function createLoginSchema(t: Translate) {
  return z.object({
    email: z.string()
      .trim()
      .min(1, t('validation.required'))
      .max(EMAIL_MAX_LENGTH, t('validation.tooLong'))
      .pipe(z.email(t('validation.email'))),
    password: z.string().min(1, t('validation.required')),
  })
}
