import type { ApiErrorMessageKeys } from '~/types/common'

export const REGISTER_ERROR_KEYS: ApiErrorMessageKeys = {
  400: { messageKey: 'register.errors.invalid' },
  409: { messageKey: 'register.errors.emailTaken' },
  429: { messageKey: 'register.errors.tooSoon' },
  503: { messageKey: 'register.errors.mailFailed' },
}

export const VERIFY_ERROR_KEYS: ApiErrorMessageKeys = {
  400: { messageKey: 'register.errors.invalidCode' },
  404: { messageKey: 'register.errors.noPending' },
  409: { messageKey: 'register.errors.emailTaken' },
  429: { messageKey: 'register.errors.tooSoon' },
  503: { messageKey: 'register.errors.mailFailed' },
}

export const RESEND_TICK_MS = 1000

export const SECONDS_PER_MINUTE = 60
