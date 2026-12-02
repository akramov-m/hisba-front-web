<script setup lang="ts">
import IconStore from '~/components/icons/IconStore.vue'
import { FAKE_DISCOUNT_STATUS_OPTIONS, FAKE_DISCOUNT_TYPE_OPTIONS } from '~/constants/fake-discounts'
import type { BaseSelectItem, BaseTabItem } from '~/types/base'
import type { FakeDiscountStatusFilter, FakeDiscountsToolbarProps, FakeDiscountTypeFilter } from '~/types/fake-discounts'

defineProps<FakeDiscountsToolbarProps>()

const status = defineModel<FakeDiscountStatusFilter>('status', { required: true })
const siteId = defineModel<string>('siteId', { required: true })
const type = defineModel<FakeDiscountTypeFilter>('type', { required: true })

const { t } = useI18n()

const statusItems = computed<BaseTabItem<FakeDiscountStatusFilter>[]>(() => FAKE_DISCOUNT_STATUS_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))

const typeItems = computed<BaseSelectItem<FakeDiscountTypeFilter>[]>(() => FAKE_DISCOUNT_TYPE_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))
</script>

<template>
  <div class="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
    <BaseTabs v-model="status" :items="statusItems" :label="t('fakeDiscounts.filters.status')" />
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:w-[30rem]">
      <BaseSelect v-model="siteId" :items="siteOptions" :icon="IconStore" :label="t('fakeDiscounts.filters.site')" />
      <BaseSelect v-model="type" :items="typeItems" :label="t('fakeDiscounts.filters.type')" />
    </div>
  </div>
</template>
