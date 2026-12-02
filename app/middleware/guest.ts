import { HOME_PATH } from '~/constants/common/layout'

export default defineNuxtRouteMiddleware(() => {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated.value) {
    return navigateTo(HOME_PATH)
  }
})
