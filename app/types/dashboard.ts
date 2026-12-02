import type { IconComponent } from '~/types/common'

export interface DashboardStat {
  labelKey: string
  hintKey: string
  icon: IconComponent
}

export interface DashboardPanel {
  titleKey: string
  descriptionKey: string
  icon: IconComponent
  wide?: boolean
}
