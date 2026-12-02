import { SIDEBAR_COLLAPSED_COOKIE } from '~/constants/common/layout'

export function useSidebar() {
  const collapsed = useCookie<boolean>(SIDEBAR_COLLAPSED_COOKIE, { default: () => false, maxAge: 60 * 60 * 24 * 365 })
  const mobileOpen = useState<boolean>('sidebar-mobile-open', () => false)

  function toggleCollapsed() {
    collapsed.value = !collapsed.value
  }

  return { collapsed, mobileOpen, toggleCollapsed }
}
