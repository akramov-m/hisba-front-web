import IconChartColumn from '~/components/icons/IconChartColumn.vue'
import IconChartLine from '~/components/icons/IconChartLine.vue'
import IconPackage from '~/components/icons/IconPackage.vue'
import IconStore from '~/components/icons/IconStore.vue'
import IconTag from '~/components/icons/IconTag.vue'
import IconTrendingUp from '~/components/icons/IconTrendingUp.vue'
import type { DashboardPanel, DashboardStat } from '~/types/dashboard'

export const DASHBOARD_STATS: DashboardStat[] = [
  { labelKey: 'dashboard.stats.products', hintKey: 'dashboard.stats.productsHint', icon: IconPackage },
  { labelKey: 'dashboard.stats.marketplaces', hintKey: 'dashboard.stats.marketplacesHint', icon: IconStore },
  { labelKey: 'dashboard.stats.brands', hintKey: 'dashboard.stats.brandsHint', icon: IconTag },
  { labelKey: 'dashboard.stats.priceChanges', hintKey: 'dashboard.stats.priceChangesHint', icon: IconTrendingUp },
]

export const DASHBOARD_PANELS: DashboardPanel[] = [
  { titleKey: 'dashboard.panels.priceTrend', descriptionKey: 'dashboard.panels.priceTrendHint', icon: IconChartLine, wide: true },
  { titleKey: 'dashboard.panels.marketplaceShare', descriptionKey: 'dashboard.panels.marketplaceShareHint', icon: IconChartColumn },
  { titleKey: 'dashboard.panels.latestChanges', descriptionKey: 'dashboard.panels.latestChangesHint', icon: IconTrendingUp, wide: true },
  { titleKey: 'dashboard.panels.topBrands', descriptionKey: 'dashboard.panels.topBrandsHint', icon: IconTag },
]

export const DASHBOARD_EMPTY_VALUE = '—'
