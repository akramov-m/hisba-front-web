import IconLayers from '~/components/icons/IconLayers.vue'
import IconLayoutDashboard from '~/components/icons/IconLayoutDashboard.vue'
import IconPackage from '~/components/icons/IconPackage.vue'
import IconStar from '~/components/icons/IconStar.vue'
import IconTag from '~/components/icons/IconTag.vue'
import IconTrendingUp from '~/components/icons/IconTrendingUp.vue'
import type { MarketplacePeriod, MarketplaceTab, MarketplaceTabDefinition } from '~/types/marketplaces'

export const MARKETPLACE_PERIODS: MarketplacePeriod[] = [7, 30, 90]

export const MARKETPLACE_DEFAULT_PERIOD: MarketplacePeriod = 30

export const MARKETPLACE_TABS: MarketplaceTabDefinition[] = [
  { value: 'overview', labelKey: 'marketplaces.tabs.overview', icon: IconLayoutDashboard },
  { value: 'products', labelKey: 'marketplaces.tabs.products', icon: IconPackage },
  { value: 'promotions', labelKey: 'marketplaces.tabs.promotions', icon: IconTag },
  { value: 'priceChanges', labelKey: 'marketplaces.tabs.priceChanges', icon: IconTrendingUp },
  { value: 'categories', labelKey: 'marketplaces.tabs.categories', icon: IconLayers },
  { value: 'brands', labelKey: 'marketplaces.tabs.brands', icon: IconStar },
]

export const MARKETPLACE_DEFAULT_TAB: MarketplaceTab = 'overview'

export const MARKETPLACE_CHART_HEIGHT = 340

export const MARKETPLACE_EMPTY_VALUE = '—'
