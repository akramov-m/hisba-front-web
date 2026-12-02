<script setup lang="ts">
import IconSearch from '~/components/icons/IconSearch.vue'
import { EMPLOYEE_STATUS_OPTIONS, EMPLOYEES_SEARCH_DEBOUNCE_MS } from '~/constants/employees'
import type { BaseSelectItem } from '~/types/base'
import type { EmployeeStatusFilter } from '~/types/employees'

const query = defineModel<string>('q', { required: true })
const status = defineModel<EmployeeStatusFilter>('status', { required: true })

const { t } = useI18n()

const search = ref(query.value)
let searchTimer: ReturnType<typeof setTimeout> | undefined

watch(search, (value) => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    query.value = value.trim()
  }, EMPLOYEES_SEARCH_DEBOUNCE_MS)
})

watch(query, (value) => {
  if (value !== search.value.trim()) {
    search.value = value
  }
})

onBeforeUnmount(() => clearTimeout(searchTimer))

const statusItems = computed<BaseSelectItem<EmployeeStatusFilter>[]>(() => EMPLOYEE_STATUS_OPTIONS.map(option => ({
  value: option.value,
  label: t(option.labelKey),
})))
</script>

<template>
  <div class="flex flex-col gap-3 sm:flex-row">
    <BaseInput
      v-model="search"
      type="search"
      inputmode="search"
      autocomplete="off"
      :icon="IconSearch"
      :placeholder="t('employees.searchPlaceholder')"
      class="min-w-0 flex-1"
    />
    <BaseSelect v-model="status" :items="statusItems" :label="t('employees.filters.status')" class="sm:w-56" />
  </div>
</template>
