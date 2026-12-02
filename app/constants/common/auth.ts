import type { UserRole } from '~/types/auth'

export const AUTH_SESSION_COOKIE = 'authSession'

export const AUTH_SESSION_STATE = 'auth-session'

export const AUTH_SESSION_COOKIE_OPTIONS = { sameSite: 'lax' as const, path: '/' }

export const ACCESS_TOKEN_EXPIRY_MARGIN_MS = 30_000

export const LOGIN_PATH = '/login'

export const REGISTER_PATH = '/register'

export const AUTH_REDIRECT_QUERY = 'redirect'

export const PASSWORD_MIN_LENGTH = 8

export const PASSWORD_MAX_LENGTH = 72

export const EMAIL_MAX_LENGTH = 254

export const FULL_NAME_MAX_LENGTH = 255

export const VERIFICATION_CODE_LENGTH = 6

export const USER_ROLES: Record<UserRole, { labelKey: string }> = {
  CITIZEN: { labelKey: 'roles.citizen' },
  EMPLOYEE: { labelKey: 'roles.employee' },
  ADMIN: { labelKey: 'roles.admin' },
}

export const FAKE_DISCOUNT_ROLES: UserRole[] = ['EMPLOYEE', 'ADMIN']

export const EMPLOYEE_MANAGER_ROLES: UserRole[] = ['ADMIN']
