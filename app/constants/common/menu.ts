import IconLayoutDashboard from '~/components/icons/IconLayoutDashboard.vue'
import IconScanLine from '~/components/icons/IconScanLine.vue'
import IconStar from '~/components/icons/IconStar.vue'
import IconStore from '~/components/icons/IconStore.vue'
import IconTag from '~/components/icons/IconTag.vue'
import IconTarget from '~/components/icons/IconTarget.vue'
import IconTrendingUp from '~/components/icons/IconTrendingUp.vue'
import type { MenuGroup } from '~/types/common'

export const MARKETPLACES_PATH = '/marketplaces'

export const MENU: MenuGroup[] = [
  {
    labelKey: 'menu.groupRadar',
    items: [
      { labelKey: 'menu.dashboard', icon: IconLayoutDashboard, to: '/dashboard' },
      { labelKey: 'menu.promotions', icon: IconTag, to: '/promotions' },
      { labelKey: 'menu.promotionCheck', icon: IconScanLine, to: '/promotion-check' },
      { labelKey: 'menu.competitors', icon: IconTarget, to: '/competitors' },
    ],
  },
  {
    labelKey: 'menu.groupAnalysis',
    items: [
      { labelKey: 'menu.priceHistory', icon: IconTrendingUp, to: '/price-history' },
      { labelKey: 'menu.brands', icon: IconStar, to: '/brands' },
      { labelKey: 'menu.marketplaces', icon: IconStore, children: [], dynamicChildren: 'marketplaces' },
    ],
  },
]
