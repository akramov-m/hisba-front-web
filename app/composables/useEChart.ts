import type { EChartsOption, EChartsType } from '~/lib/echarts'

export function useEChart(container: Readonly<Ref<HTMLElement | null>>, option: Readonly<Ref<EChartsOption | null>>) {
  let chart: EChartsType | null = null
  let resizeObserver: ResizeObserver | null = null

  function render() {
    if (chart && option.value) {
      chart.setOption(option.value, { notMerge: true })
    }
  }

  onMounted(async () => {
    const { init } = await import('~/lib/echarts')
    if (!container.value) {
      return
    }
    chart = init(container.value, null, { renderer: 'canvas' })
    render()
    resizeObserver = new ResizeObserver(() => chart?.resize())
    resizeObserver.observe(container.value)
  })

  watch(option, render)

  onBeforeUnmount(() => {
    resizeObserver?.disconnect()
    chart?.dispose()
    chart = null
  })
}
