import { CHART_SERIES_TOKENS, CHART_TOKENS } from '~/constants/common/chart'
import type { ChartTheme } from '~/types/common'

function createColorResolver(element: HTMLElement) {
  const probe = document.createElement('span')
  probe.style.display = 'none'
  element.appendChild(probe)
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })

  function resolve(token: string): string {
    probe.style.color = `var(${token})`
    const color = getComputedStyle(probe).color
    if (!context) {
      return color
    }
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
    return `rgba(${red}, ${green}, ${blue}, ${((alpha ?? 255) / 255).toFixed(3)})`
  }

  return { resolve, dispose: () => probe.remove() }
}

function readChartTheme(element: HTMLElement): ChartTheme {
  const { resolve, dispose } = createColorResolver(element)
  const theme: ChartTheme = {
    series: CHART_SERIES_TOKENS.map(resolve),
    text: resolve(CHART_TOKENS.text),
    textStrong: resolve(CHART_TOKENS.textStrong),
    grid: resolve(CHART_TOKENS.grid),
    axis: resolve(CHART_TOKENS.axis),
    crosshair: resolve(CHART_TOKENS.crosshair),
    tooltip: resolve(CHART_TOKENS.tooltip),
    surface: resolve(CHART_TOKENS.surface),
  }
  dispose()
  return theme
}

export function useChartTheme(target: Readonly<Ref<HTMLElement | null>>) {
  const colorMode = useColorMode()
  const theme = shallowRef<ChartTheme | null>(null)

  function refresh() {
    if (target.value) {
      theme.value = readChartTheme(target.value)
    }
  }

  onMounted(refresh)
  watch(() => colorMode.value, () => nextTick(refresh))

  return { theme, refresh }
}
