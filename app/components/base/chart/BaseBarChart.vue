<script setup lang="ts">
import { CHART_DEFAULT_HEIGHT, CHART_FONT_FAMILY, CHART_FONT_SIZE } from '~/constants/common/chart'
import type { EChartsOption } from '~/lib/echarts'
import type { BaseBarChartProps, ChartTooltipEntry, ChartValueUnit } from '~/types/base'

const props = withDefaults(defineProps<BaseBarChartProps>(), {
  trend: null,
  trendUnit: 'number',
  height: CHART_DEFAULT_HEIGHT,
  loading: false,
})

const container = ref<HTMLElement | null>(null)
const { theme } = useChartTheme(container)
const { formatInteger, formatPercent } = useNumberFormat()
const { formatDateShort, formatWeekdayDate } = useDate()

const categories = computed(() => props.bars.points.map(([date]) => date))
const hasData = computed(() => props.bars.points.some(([, value]) => value !== null && value > 0))

function formatValue(value: number | null | undefined, unit: ChartValueUnit): string {
  const formatted = unit === 'percent' ? formatPercent(value) : formatInteger(value)
  return formatted ?? '—'
}

function formatTooltip(entries: ChartTooltipEntry | ChartTooltipEntry[]): string {
  const list = Array.isArray(entries) ? entries : [entries]
  const first = list[0]
  if (!first || !theme.value) {
    return ''
  }
  const rows = list.map((entry) => {
    const unit = entry.seriesIndex === 1 ? props.trendUnit : 'number'
    const value = formatValue(entry.value as number | null | undefined, unit)
    return `<div style="display:flex;align-items:center;gap:8px;min-width:0">`
      + `<span style="flex:none;width:8px;height:8px;border-radius:2px;background:${String(entry.color)}"></span>`
      + `<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(entry.seriesName ?? '')}</span>`
      + `<span style="flex:none;font-variant-numeric:tabular-nums;font-weight:600;color:${theme.value?.textStrong}">${escapeHtml(value)}</span>`
      + `</div>`
  })
  return `<div style="display:grid;gap:6px;min-width:180px;max-width:260px">`
    + `<div>${escapeHtml(formatWeekdayDate(String(first.axisValue)) ?? '')}</div>${rows.join('')}</div>`
}

const option = computed<EChartsOption | null>(() => {
  const palette = theme.value
  if (!palette) {
    return null
  }
  const textStyle = { color: palette.text, fontFamily: CHART_FONT_FAMILY, fontSize: CHART_FONT_SIZE }
  const withTrend = Boolean(props.trend)
  const legendSpace = withTrend ? 36 : 12
  const xAxisBase = {
    type: 'category' as const,
    data: categories.value,
    axisTick: { show: false },
    axisLine: { lineStyle: { color: palette.axis } },
    axisPointer: { type: 'shadow' as const, shadowStyle: { color: palette.grid } },
  }
  const yAxisBase = {
    type: 'value' as const,
    axisLine: { show: false },
    axisTick: { show: false },
    splitNumber: 3,
    splitLine: { lineStyle: { color: palette.grid } },
  }

  return {
    animation: !prefersReducedMotion(),
    color: [palette.series[0] ?? palette.textStrong, palette.series[1] ?? palette.text],
    textStyle,
    legend: {
      show: withTrend,
      top: 0,
      right: 0,
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 16,
      textStyle,
    },
    axisPointer: { link: [{ xAxisIndex: 'all' }] },
    tooltip: {
      trigger: 'axis',
      confine: true,
      backgroundColor: palette.tooltip,
      borderColor: palette.axis,
      borderWidth: 1,
      padding: [8, 10],
      textStyle,
      extraCssText: 'border-radius:8px;box-shadow:0 8px 24px -8px rgb(0 0 0 / 0.25);',
      formatter: params => formatTooltip(params as ChartTooltipEntry[]),
    },
    grid: withTrend
      ? [
          { left: 8, right: 8, top: legendSpace, bottom: '36%', containLabel: true },
          { left: 8, right: 8, top: '70%', bottom: 8, containLabel: true },
        ]
      : [{ left: 8, right: 8, top: legendSpace, bottom: 8, containLabel: true }],
    xAxis: withTrend
      ? [
          { ...xAxisBase, gridIndex: 0, axisLabel: { show: false } },
          { ...xAxisBase, gridIndex: 1, axisLabel: { ...textStyle, hideOverlap: true, formatter: (value: string) => formatDateShort(value) ?? '' } },
        ]
      : [{ ...xAxisBase, axisLabel: { ...textStyle, hideOverlap: true, formatter: (value: string) => formatDateShort(value) ?? '' } }],
    yAxis: withTrend
      ? [
          { ...yAxisBase, gridIndex: 0, axisLabel: { ...textStyle, formatter: (value: number) => formatInteger(value) ?? '' } },
          { ...yAxisBase, gridIndex: 1, splitNumber: 2, scale: true, axisLabel: { ...textStyle, formatter: (value: number) => formatValue(value, props.trendUnit) } },
        ]
      : [{ ...yAxisBase, axisLabel: { ...textStyle, formatter: (value: number) => formatInteger(value) ?? '' } }],
    series: [
      {
        name: props.bars.name,
        type: 'bar',
        xAxisIndex: 0,
        yAxisIndex: 0,
        data: props.bars.points.map(([, value]) => value),
        barMaxWidth: 24,
        barCategoryGap: '24%',
        itemStyle: { borderRadius: [4, 4, 0, 0], opacity: 0.85 },
        emphasis: { itemStyle: { opacity: 1 } },
      },
      ...(props.trend
        ? [{
            name: props.trend.name,
            type: 'line' as const,
            xAxisIndex: 1,
            yAxisIndex: 1,
            data: props.trend.points.map(([, value]) => value),
            connectNulls: false,
            showSymbol: false,
            symbol: 'circle',
            symbolSize: 8,
            lineStyle: { width: 2 },
            itemStyle: { borderColor: palette.surface, borderWidth: 2 },
          }]
        : []),
    ],
  }
})

useEChart(container, option)
</script>

<template>
  <div class="relative min-w-0" :style="{ height: `${height}px` }">
    <div
      ref="container"
      role="img"
      :aria-label="label"
      class="size-full"
      :class="(loading || !hasData) && 'invisible'"
    />
    <BaseSkeleton v-if="loading" class="absolute inset-0" />
    <div v-else-if="!hasData" class="absolute inset-0">
      <slot name="empty" />
    </div>
  </div>
</template>
