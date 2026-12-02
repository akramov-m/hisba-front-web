<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconShieldCheck from '~/components/icons/IconShieldCheck.vue'
import {
  FAKE_DISCOUNT_STATUS_STYLES,
  FAKE_DISCOUNT_TYPE_STYLES,
  FAKE_DISCOUNTS_DEFAULT_CURRENCY,
  FAKE_DISCOUNTS_EMPTY_VALUE,
  FAKE_DISCOUNTS_SKELETON_ROWS,
  FAKE_DISCOUNTS_TABLE_COLUMNS,
} from '~/constants/fake-discounts'
import type { FakeDiscount } from '~/types/fake-discount'
import type { FakeDiscountsTableEmits, FakeDiscountsTableProps } from '~/types/fake-discounts'

defineProps<FakeDiscountsTableProps>()
const emit = defineEmits<FakeDiscountsTableEmits>()

const { t } = useI18n()
const { formatMoney, formatDiscount } = useNumberFormat()
const { formatDate, formatDateShort } = useDate()
const columns = useTableColumns(FAKE_DISCOUNTS_TABLE_COLUMNS)

function productName(item: FakeDiscount): string {
  return item.product?.name ?? t('fakeDiscounts.unnamed')
}

function siteName(item: FakeDiscount): string {
  return item.site?.name ?? item.product?.siteName ?? FAKE_DISCOUNTS_EMPTY_VALUE
}

function money(item: FakeDiscount, value: number | null | undefined): string | null {
  return formatMoney(value, item.evidence?.currency ?? FAKE_DISCOUNTS_DEFAULT_CURRENCY)
}

function types(item: FakeDiscount) {
  return item.types.map(type => FAKE_DISCOUNT_TYPE_STYLES[type]).filter(Boolean)
}

function realIsFake(item: FakeDiscount): boolean {
  const value = item.evidence?.realDiscountPercent
  return value !== null && value !== undefined && value <= 0
}
</script>

<template>
  <BaseTable
    :data="items"
    :columns="columns"
    :label="t('fakeDiscounts.title')"
    :loading="loading"
    :dimmed="dimmed"
    :skeleton-rows="FAKE_DISCOUNTS_SKELETON_ROWS"
    selectable
    @select="emit('open', $event.id)"
  >
    <template #product-cell="{ row }">
      <div class="flex min-w-0 items-center gap-3">
        <BaseAvatar :src="row.original.product?.imageUrl" :alt="productName(row.original)" size="2xl" square />
        <div class="min-w-0 space-y-1">
          <p class="truncate font-medium text-highlighted" :title="productName(row.original)">
            {{ productName(row.original) }}
          </p>
          <div class="flex min-w-0 flex-wrap items-center gap-1.5">
            <BaseBadge
              v-for="type in types(row.original)"
              :key="type.labelKey"
              :label="t(type.labelKey)"
              :color="type.color"
              size="sm"
            />
          </div>
        </div>
      </div>
    </template>

    <template #site-cell="{ row }">
      <div class="flex min-w-0 items-center gap-2">
        <BaseAvatar :src="row.original.site?.logoUrl" :alt="siteName(row.original)" size="xs" square />
        <span class="truncate">{{ siteName(row.original) }}</span>
      </div>
    </template>

    <template #price-cell="{ row }">
      <div class="tabular-nums">
        <p class="font-semibold text-highlighted">
          {{ money(row.original, row.original.evidence?.promotionAmount) ?? FAKE_DISCOUNTS_EMPTY_VALUE }}
        </p>
        <p class="h-4 text-caption text-muted line-through">
          {{ money(row.original, row.original.evidence?.claimedOldAmount) }}
        </p>
      </div>
    </template>

    <template #discount-cell="{ row }">
      <div class="flex flex-col items-end gap-0.5 tabular-nums">
        <BaseBadge :label="formatDiscount(row.original.evidence?.claimedDiscountPercent) ?? FAKE_DISCOUNTS_EMPTY_VALUE" color="neutral" />
        <span
          v-if="formatDiscount(row.original.evidence?.realDiscountPercent)"
          class="whitespace-nowrap text-caption"
          :class="realIsFake(row.original) ? 'text-error' : 'text-muted'"
        >{{ t('fakeDiscounts.realShort', { value: formatDiscount(row.original.evidence?.realDiscountPercent) }) }}</span>
      </div>
    </template>

    <template #status-cell="{ row }">
      <div class="flex flex-col items-end gap-0.5">
        <BaseBadge
          :label="t(FAKE_DISCOUNT_STATUS_STYLES[row.original.status].labelKey)"
          :color="FAKE_DISCOUNT_STATUS_STYLES[row.original.status].color"
          :icon="FAKE_DISCOUNT_STATUS_STYLES[row.original.status].icon"
          size="sm"
        />
        <span
          class="whitespace-nowrap text-caption text-dimmed tabular-nums"
          :title="formatDate(row.original.lastDetectedAt) ?? undefined"
        >{{ formatDateShort(row.original.lastDetectedAt) }}</span>
      </div>
    </template>

    <template #empty>
      <BaseEmptyState
        v-if="errorMessage"
        plain
        :icon="IconCircleX"
        :title="t('fakeDiscounts.loadError')"
        :description="errorMessage"
      />
      <BaseEmptyState
        v-else
        plain
        :icon="IconShieldCheck"
        :title="filtered ? t('fakeDiscounts.noResults') : t('fakeDiscounts.empty')"
        :description="filtered ? t('fakeDiscounts.noResultsHint') : t('fakeDiscounts.emptyHint')"
      />
    </template>
  </BaseTable>
</template>
