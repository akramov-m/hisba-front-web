<script setup lang="ts">
import IconArrowDown from '~/components/icons/IconArrowDown.vue'
import IconArrowUp from '~/components/icons/IconArrowUp.vue'
import { DASHBOARD_EMPTY_VALUE, DASHBOARD_STATS } from '~/constants/dashboard'
import type { DashboardStatId, DashboardStatsProps } from '~/types/dashboard'

const props = defineProps<DashboardStatsProps>()

const { t } = useI18n()
const { formatInteger } = useNumberFormat()

function orEmpty(value: string | null): string {
  return value ?? DASHBOARD_EMPTY_VALUE
}

const values = computed<Record<DashboardStatId, number | null | undefined>>(() => ({
  products: props.overview?.products,
  sites: props.overview?.sites,
  brands: props.overview?.brands,
  priceChanges: props.overview?.priceChanges?.total,
}))

const priceChanges = computed(() => props.overview?.priceChanges ?? null)
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <BaseStat
      v-for="stat in DASHBOARD_STATS"
      :key="stat.id"
      :label="t(stat.labelKey)"
      :value="orEmpty(formatInteger(values[stat.id]))"
      :hint="t(stat.hintKey)"
      :icon="stat.icon"
      :loading="loading"
    >
      <template v-if="stat.id === 'priceChanges' && priceChanges" #hint>
        <span class="flex items-center gap-0.5 font-medium text-highlighted">
          <IconArrowUp class="size-3.5" />
          <span class="sr-only">{{ t('dashboard.stats.priceUp') }}</span>
          {{ orEmpty(formatInteger(priceChanges.up)) }}
        </span>
        <span class="flex items-center gap-0.5 font-medium text-highlighted">
          <IconArrowDown class="size-3.5" />
          <span class="sr-only">{{ t('dashboard.stats.priceDown') }}</span>
          {{ orEmpty(formatInteger(priceChanges.down)) }}
        </span>
        <span class="truncate">{{ t(stat.hintKey) }}</span>
      </template>
    </BaseStat>
  </div>
</template>
