import IconLayoutDashboard from '~/components/icons/IconLayoutDashboard.vue'
import IconScanLine from '~/components/icons/IconScanLine.vue'
import IconShieldAlert from '~/components/icons/IconShieldAlert.vue'
import IconStore from '~/components/icons/IconStore.vue'
import IconTag from '~/components/icons/IconTag.vue'
import IconTarget from '~/components/icons/IconTarget.vue'
import IconUsers from '~/components/icons/IconUsers.vue'
import { EMPLOYEE_MANAGER_ROLES, FAKE_DISCOUNT_ROLES } from '~/constants/common/auth'
import type { MenuGroup } from '~/types/common'

export const MARKETPLACES_PATH = '/marketplaces'

export const PROMOTIONS_PATH = '/promotions'

export const FAKE_DISCOUNTS_PATH = '/fake-discounts'

export const EMPLOYEES_PATH = '/employees'

export const MENU: MenuGroup[] = [
  {
    labelKey: 'menu.groupRadar',
    items: [
      { labelKey: 'menu.dashboard', icon: IconLayoutDashboard, to: '/dashboard' },
      { labelKey: 'menu.promotions', icon: IconTag, to: PROMOTIONS_PATH },
      { labelKey: 'menu.marketplaces', icon: IconStore, children: [], dynamicChildren: 'marketplaces' },
      { labelKey: 'menu.promotionCheck', icon: IconScanLine, to: '/promotion-check' },
      { labelKey: 'menu.competitors', icon: IconTarget, to: '/competitors' },
    ],
  },
  {
    labelKey: 'menu.groupControl',
    items: [
      { labelKey: 'menu.fakeDiscounts', icon: IconShieldAlert, to: FAKE_DISCOUNTS_PATH, roles: FAKE_DISCOUNT_ROLES },
      { labelKey: 'menu.employees', icon: IconUsers, to: EMPLOYEES_PATH, roles: EMPLOYEE_MANAGER_ROLES },
    ],
  },
]
