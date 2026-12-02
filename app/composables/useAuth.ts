import { ACCESS_TOKEN_EXPIRY_MARGIN_MS, AUTH_SESSION_COOKIE, AUTH_SESSION_COOKIE_OPTIONS, AUTH_SESSION_STATE } from '~/constants/common/auth'
import type { AuthSession, AuthTokenResponse } from '~/types/auth'

export function useAuth() {
  const nuxtApp = useNuxtApp()
  const storedSession = useCookie<AuthSession | null>(AUTH_SESSION_COOKIE, AUTH_SESSION_COOKIE_OPTIONS)

  function persistSession(value: AuthSession | null, expires?: Date) {
    nuxtApp.runWithContext(() => {
      useCookie<AuthSession | null>(AUTH_SESSION_COOKIE, { ...AUTH_SESSION_COOKIE_OPTIONS, expires }).value = value
    })
  }

  const session = useState<AuthSession | null>(AUTH_SESSION_STATE, () => storedSession.value ?? null)

  const user = computed(() => session.value?.user ?? null)
  const isAuthenticated = computed(() => session.value !== null)

  function setSession(response: AuthTokenResponse) {
    const next: AuthSession = {
      accessToken: response.accessToken,
      accessTokenExpiresAt: response.accessTokenExpiresAt,
      refreshToken: response.refreshToken,
      user: response.user,
    }
    session.value = next
    persistSession(next, new Date(response.refreshTokenExpiresAt))
  }

  function clearSession() {
    session.value = null
    persistSession(null)
  }

  function accessToken(): string | null {
    const current = session.value
    if (!current) {
      return null
    }
    const expiresAt = new Date(current.accessTokenExpiresAt).getTime() - ACCESS_TOKEN_EXPIRY_MARGIN_MS
    return Date.now() < expiresAt ? current.accessToken : null
  }

  function refreshToken(): string | null {
    return session.value?.refreshToken ?? null
  }

  return { user, isAuthenticated, setSession, clearSession, accessToken, refreshToken }
}
