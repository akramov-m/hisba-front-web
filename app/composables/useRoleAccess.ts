import type { UserRole } from '~/types/auth'

export function useRoleAccess() {
  const { user } = useAuth()

  function hasRole(roles: UserRole[] | undefined): boolean {
    if (!roles?.length) {
      return true
    }
    const role = user.value?.role
    return Boolean(role && roles.includes(role))
  }

  return { hasRole }
}
