import IconPackage from '~/components/icons/IconPackage.vue'
import IconStore from '~/components/icons/IconStore.vue'
import IconTag from '~/components/icons/IconTag.vue'
import IconTrendingUp from '~/components/icons/IconTrendingUp.vue'
import type { DashboardStat } from '~/types/dashboard'

export const DASHBOARD_STATS: DashboardStat[] = [
  { id: 'products', labelKey: 'dashboard.stats.products', hintKey: 'dashboard.stats.productsHint', icon: IconPackage },
  { id: 'sites', labelKey: 'dashboard.stats.marketplaces', hintKey: 'dashboard.stats.marketplacesHint', icon: IconStore },
  { id: 'brands', labelKey: 'dashboard.stats.brands', hintKey: 'dashboard.stats.brandsHint', icon: IconTag },
  { id: 'priceChanges', labelKey: 'dashboard.stats.priceChanges', hintKey: 'dashboard.stats.priceChangesHint', icon: IconTrendingUp },
]

export const DASHBOARD_EMPTY_VALUE = '—'

export const DASHBOARD_RANKING_SKELETON_ROWS = 5
