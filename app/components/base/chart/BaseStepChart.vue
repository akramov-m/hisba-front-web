<script setup lang="ts">
import { CHART_DEFAULT_HEIGHT, CHART_FONT_FAMILY, CHART_FONT_SIZE } from '~/constants/common/chart'
import type { EChartsOption } from '~/lib/echarts'
import type { BaseStepChartProps, ChartTooltipEntry } from '~/types/base'

const props = withDefaults(defineProps<BaseStepChartProps>(), {
  step: 'end',
  currency: null,
  height: CHART_DEFAULT_HEIGHT,
  loading: false,
  zoom: false,
})

const { locale } = useI18n()
const container = ref<HTMLElement | null>(null)
const { theme } = useChartTheme(container)

const hasData = computed(() => props.series.some(item => item.points.length > 0))

const valueFormat = computed(() => {
  const plainFormat = new Intl.NumberFormat(locale.value, { maximumFractionDigits: 2 })
  if (!props.currency) {
    return plainFormat
  }
  try {
    return new Intl.NumberFormat(locale.value, { style: 'currency', currency: props.currency, maximumFractionDigits: 0 })
  }
  catch {
    return plainFormat
  }
})

const axisValueFormat = computed(() => new Intl.NumberFormat(locale.value, { notation: 'compact', maximumFractionDigits: 1 }))

const dateTimeFormat = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium', timeStyle: 'short' }))

function formatTooltip(entries: ChartTooltipEntry | ChartTooltipEntry[]): string {
  const list = Array.isArray(entries) ? entries : [entries]
  const first = list[0]
  if (!first || !theme.value) {
    return ''
  }
  const time = dateTimeFormat.value.format(new Date(first.axisValue as string | number))
  const rows = list.map((entry) => {
    const point = entry.value as [string, number | null] | undefined
    const amount = point?.[1]
    const value = amount === null || amount === undefined ? '—' : valueFormat.value.format(amount)
    return `<div style="display:flex;align-items:center;gap:8px;min-width:0">`
      + `<span style="flex:none;width:8px;height:8px;border-radius:9999px;background:${String(entry.color)}"></span>`
      + `<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(entry.seriesName ?? '')}</span>`
      + `<span style="flex:none;font-variant-numeric:tabular-nums;font-weight:600;color:${theme.value?.textStrong}">${escapeHtml(value)}</span>`
      + `</div>`
  })
  return `<div style="display:grid;gap:6px;max-width:260px">`
    + `<div style="font-variant-numeric:tabular-nums">${escapeHtml(time)}</div>${rows.join('')}</div>`
}

const option = computed<EChartsOption | null>(() => {
  const palette = theme.value
  if (!palette) {
    return null
  }
  const textStyle = { color: palette.text, fontFamily: CHART_FONT_FAMILY, fontSize: CHART_FONT_SIZE }
  const showLegend = props.series.length > 1

  return {
    animation: !prefersReducedMotion(),
    color: palette.series,
    textStyle,
    grid: {
      left: 8,
      right: 16,
      top: showLegend ? 40 : 12,
      bottom: props.zoom ? 48 : 8,
      containLabel: true,
    },
    legend: {
      show: showLegend,
      type: 'scroll',
      top: 0,
      left: 0,
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 16,
      textStyle,
      pageTextStyle: textStyle,
      pageIconColor: palette.text,
      pageIconInactiveColor: palette.axis,
    },
    tooltip: {
      trigger: 'axis',
      confine: true,
      backgroundColor: palette.tooltip,
      borderColor: palette.axis,
      borderWidth: 1,
      padding: [8, 10],
      textStyle: { ...textStyle, color: palette.text },
      extraCssText: 'border-radius:8px;box-shadow:0 8px 24px -8px rgb(0 0 0 / 0.25);',
      axisPointer: {
        type: 'line',
        lineStyle: { color: palette.crosshair, width: 1 },
      },
      formatter: params => formatTooltip(params as ChartTooltipEntry[]),
    },
    xAxis: {
      type: 'time',
      axisLine: { lineStyle: { color: palette.axis } },
      axisTick: { show: false },
      axisLabel: { ...textStyle, hideOverlap: true },
      splitLine: { show: false },
    },
    yAxis: {
      type: 'value',
      scale: true,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { ...textStyle, formatter: (value: number) => axisValueFormat.value.format(value) },
      splitLine: { lineStyle: { color: palette.grid } },
    },
    dataZoom: props.zoom
      ? [
          { type: 'inside', filterMode: 'none' },
          {
            type: 'slider',
            height: 20,
            bottom: 8,
            filterMode: 'none',
            borderColor: palette.axis,
            backgroundColor: 'transparent',
            fillerColor: 'transparent',
            dataBackground: { lineStyle: { color: palette.axis }, areaStyle: { color: palette.grid } },
            selectedDataBackground: { lineStyle: { color: palette.series[0] }, areaStyle: { color: palette.grid } },
            handleStyle: { color: palette.tooltip, borderColor: palette.crosshair },
            moveHandleStyle: { color: palette.axis },
            textStyle,
          },
        ]
      : [],
    series: props.series.map(item => ({
      name: item.name,
      type: 'line',
      step: props.step,
      data: item.points,
      connectNulls: false,
      showSymbol: false,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: { width: 2 },
      itemStyle: { borderColor: palette.surface, borderWidth: 2 },
      emphasis: { focus: 'series', lineStyle: { width: 2 } },
    })),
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
