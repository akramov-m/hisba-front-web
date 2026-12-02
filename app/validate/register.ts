import { z } from 'zod'
import {
  EMAIL_MAX_LENGTH,
  FULL_NAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  VERIFICATION_CODE_LENGTH,
} from '~/constants/common/auth'
import type { Translate } from '~/types/common'
import { fitsPasswordBytes } from '~/utils/password'

export function createRegisterSchema(t: Translate) {
  return z.object({
    fullName: z.string()
      .trim()
      .min(1, t('validation.required'))
      .max(FULL_NAME_MAX_LENGTH, t('validation.tooLong')),
    email: z.string()
      .trim()
      .min(1, t('validation.required'))
      .max(EMAIL_MAX_LENGTH, t('validation.tooLong'))
      .pipe(z.email(t('validation.email'))),
    password: z.string()
      .min(PASSWORD_MIN_LENGTH, t('validation.passwordLength'))
      .max(PASSWORD_MAX_LENGTH, t('validation.passwordLength'))
      .refine(fitsPasswordBytes, t('validation.passwordLength')),
  })
}

export function createVerifySchema(t: Translate) {
  return z.object({
    code: z.string().regex(new RegExp(`^\d{${VERIFICATION_CODE_LENGTH}}$`), t('validation.code')),
  })
}
