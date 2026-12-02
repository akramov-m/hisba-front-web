<script setup lang="ts">
import IconTag from '~/components/icons/IconTag.vue'
import { MARKETPLACES_PATH } from '~/constants/common/menu'
import { DASHBOARD_EMPTY_VALUE, DASHBOARD_RANKING_SKELETON_ROWS } from '~/constants/dashboard'
import type { DashboardPromotionRankingProps } from '~/types/dashboard'

const props = defineProps<DashboardPromotionRankingProps>()

const { t } = useI18n()
const { formatInteger, formatPercent } = useNumberFormat()

const rows = computed(() => [...props.ranking]
  .sort((left, right) => left.rank - right.rank)
  .map(item => ({
    ...item,
    to: `${MARKETPLACES_PATH}/${item.siteId}`,
    label: item.name ?? t('marketplaces.unnamed'),
    active: (item.onSaleProducts ?? 0) > 0,
    shareWidth: `${Math.min(Math.max(item.sharePercent ?? 0, 0), 100)}%`,
    share: formatPercent(item.sharePercent) ?? DASHBOARD_EMPTY_VALUE,
    discount: formatPercent(item.averageDiscountPercent) ?? DASHBOARD_EMPTY_VALUE,
    products: t('dashboard.ranking.products', {
      onSale: formatInteger(item.onSaleProducts) ?? DASHBOARD_EMPTY_VALUE,
      priced: formatInteger(item.pricedProducts) ?? DASHBOARD_EMPTY_VALUE,
    }),
  })))
</script>

<template>
  <BasePanel :title="t('dashboard.ranking.title')" :description="t('dashboard.ranking.description')">
    <div v-if="loading" class="space-y-4">
      <div v-for="index in DASHBOARD_RANKING_SKELETON_ROWS" :key="index" class="flex items-center gap-3">
        <BaseSkeleton class="size-8 shrink-0" />
        <BaseSkeleton class="h-4 w-40" />
        <BaseSkeleton class="hidden h-2 flex-1 md:block" />
        <BaseSkeleton class="h-4 w-14" />
      </div>
    </div>

    <BaseEmptyState
      v-else-if="!rows.length"
      :icon="IconTag"
      :title="t('dashboard.empty.title')"
      :description="t('dashboard.ranking.empty')"
    />

    <div v-else class="-mx-2">
      <div class="hidden grid-cols-[2rem_minmax(0,15rem)_minmax(0,1fr)_7rem] gap-x-4 px-2 pb-2 text-overline text-muted uppercase md:grid">
        <span>{{ t('dashboard.ranking.rank') }}</span>
        <span>{{ t('dashboard.ranking.marketplace') }}</span>
        <span>{{ t('dashboard.ranking.share') }}</span>
        <span class="text-right">{{ t('dashboard.ranking.discount') }}</span>
      </div>

      <ul class="divide-y divide-default">
        <li v-for="row in rows" :key="row.siteId">
          <NuxtLink
            :to="row.to"
            class="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-lg px-2 py-3 hover:bg-elevated/60 md:grid-cols-[2rem_minmax(0,15rem)_minmax(0,1fr)_7rem] md:gap-x-4"
            :class="!row.active && 'opacity-60'"
          >
            <span
              class="flex size-7 items-center justify-center rounded-md text-caption font-semibold tabular-nums ring-1"
              :class="row.rank === 1 && row.active ? 'bg-primary/10 text-primary ring-primary/20' : 'bg-elevated text-muted ring-default'"
            >
              {{ row.rank }}
            </span>

            <span class="flex min-w-0 items-center gap-2.5">
              <BaseAvatar :src="row.logoUrl" :alt="row.label" size="sm" square />
              <span class="truncate text-body font-medium text-highlighted">{{ row.label }}</span>
            </span>

            <span class="col-span-2 col-start-2 min-w-0 space-y-1.5 md:col-span-1 md:col-start-3 md:row-start-1">
              <span class="flex items-baseline justify-between gap-3 tabular-nums">
                <span class="text-body font-semibold text-highlighted">{{ row.share }}</span>
                <span class="truncate text-caption text-muted">{{ row.products }}</span>
              </span>
              <span
                class="block h-1.5 overflow-hidden rounded-full bg-elevated"
                role="meter"
                :aria-label="t('dashboard.ranking.share')"
                :aria-valuenow="row.sharePercent ?? 0"
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <span class="block h-full rounded-full bg-primary ease-smooth" :style="{ width: row.shareWidth }" />
              </span>
            </span>

            <span class="text-right tabular-nums md:col-start-4 md:row-start-1">
              <span class="block text-body font-semibold text-highlighted">{{ row.discount }}</span>
              <span class="block text-caption text-muted md:hidden">{{ t('dashboard.ranking.discountShort') }}</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </BasePanel>
</template>
