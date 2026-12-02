import { DARK_SCHEME_QUERY, THEME_SWITCHING_CLASS, THEME_TRANSITION_CLASS, THEME_TRANSITION_MS } from '~/constants/common/theme'
import type { ThemePreference } from '~/types/common'

function resolveScheme(value: ThemePreference): 'light' | 'dark' {
  if (value === 'system') {
    return window.matchMedia(DARK_SCHEME_QUERY).matches ? 'dark' : 'light'
  }
  return value
}

function applySchemeClass(scheme: 'light' | 'dark') {
  const root = document.documentElement
  root.classList.toggle('dark', scheme === 'dark')
  root.classList.toggle('light', scheme === 'light')
}

export function useTheme() {
  const colorMode = useColorMode()
  let timer: ReturnType<typeof setTimeout> | undefined

  function crossFadeColors(value: ThemePreference) {
    const root = document.documentElement
    root.classList.add(THEME_TRANSITION_CLASS)
    clearTimeout(timer)
    timer = setTimeout(() => root.classList.remove(THEME_TRANSITION_CLASS), THEME_TRANSITION_MS)
    colorMode.preference = value
  }

  function setTheme(value: ThemePreference) {
    if (colorMode.preference === value) {
      return
    }
    if (!import.meta.client || prefersReducedMotion()) {
      colorMode.preference = value
      return
    }
    if (typeof document.startViewTransition !== 'function') {
      crossFadeColors(value)
      return
    }
    const root = document.documentElement
    const transition = document.startViewTransition(async () => {
      root.classList.add(THEME_SWITCHING_CLASS)
      colorMode.preference = value
      applySchemeClass(resolveScheme(value))
      await nextTick()
    })
    transition.finished.finally(() => root.classList.remove(THEME_SWITCHING_CLASS))
  }

  return { preference: computed(() => colorMode.preference as ThemePreference), setTheme }
}
