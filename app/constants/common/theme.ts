import IconMonitor from '~/components/icons/IconMonitor.vue'
import IconMoon from '~/components/icons/IconMoon.vue'
import IconSun from '~/components/icons/IconSun.vue'
import type { ThemeOption } from '~/types/common'

export const THEME_TRANSITION_CLASS = 'theme-transition'

export const THEME_SWITCHING_CLASS = 'theme-switching'

export const THEME_TRANSITION_MS = 320

export const THEME_OPTIONS: ThemeOption[] = [
  { value: 'system', labelKey: 'theme.system', icon: IconMonitor },
  { value: 'light', labelKey: 'theme.light', icon: IconSun },
  { value: 'dark', labelKey: 'theme.dark', icon: IconMoon },
]

export const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)'
