import { AUTH_REDIRECT_QUERY, LOGIN_PATH } from '~/constants/common/auth'
import { HOME_PATH } from '~/constants/common/layout'

export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated } = useAuth()
  const { hasRole } = useRoleAccess()

  if (hasRole(to.meta.roles)) {
    return
  }
  if (!isAuthenticated.value) {
    return navigateTo({ path: LOGIN_PATH, query: { [AUTH_REDIRECT_QUERY]: to.fullPath } })
  }
  return navigateTo(HOME_PATH)
})
