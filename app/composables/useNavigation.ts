import { HOME_PATH } from '~/constants/common/layout'
import { MENU } from '~/constants/common/menu'
import type { MenuItem, MenuLink, MenuSection, NavGroup, NavItem, NavLink, NavSection } from '~/types/common'

function isSection(item: MenuItem): item is MenuSection {
  return 'children' in item
}

export function useNavigation() {
  const { t } = useI18n()
  const route = useRoute()
  const { children: dynamicChildren } = useMenuChildren()
  const { hasRole } = useRoleAccess()

  function isActive(to: string) {
    return route.path === to || route.path.startsWith(`${to}/`)
  }

  function toNavLink(link: MenuLink): NavLink {
    return { label: t(link.labelKey), to: link.to, icon: link.icon, active: isActive(link.to) }
  }

  function toNavSection(section: MenuSection): NavSection {
    const dynamic = section.dynamicChildren ? dynamicChildren.value[section.dynamicChildren] : undefined
    const children = [
      ...section.children.map(toNavLink),
      ...(dynamic?.links ?? []).map(link => ({ ...link, active: isActive(link.to) })),
    ]
    return {
      labelKey: section.labelKey,
      icon: section.icon,
      label: t(section.labelKey),
      active: children.some(child => child.active),
      status: dynamic?.status ?? 'ready',
      children,
    }
  }

  const groups = computed<NavGroup[]>(() => MENU
    .map(group => ({
      label: t(group.labelKey),
      items: group.items
        .filter(item => hasRole(item.roles))
        .map<NavItem>(item => (isSection(item) ? toNavSection(item) : toNavLink(item))),
    }))
    .filter(group => group.items.length > 0))

  const currentSection = computed<NavSection | undefined>(() => groups.value
    .flatMap(group => group.items)
    .find((item): item is NavSection => 'children' in item && item.active))

  const current = computed<NavLink | undefined>(() => {
    const items = groups.value.flatMap(group => group.items)
    return items
      .flatMap(item => ('children' in item ? item.children : [item]))
      .find(item => item.active)
  })

  return { groups, current, currentSection, home: HOME_PATH }
}
