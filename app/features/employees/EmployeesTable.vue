<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconEllipsisVertical from '~/components/icons/IconEllipsisVertical.vue'
import IconPencil from '~/components/icons/IconPencil.vue'
import IconUsers from '~/components/icons/IconUsers.vue'
import IconUserX from '~/components/icons/IconUserX.vue'
import { EMPLOYEE_TABLE_COLUMNS, EMPLOYEES_SKELETON_ROWS } from '~/constants/employees'
import type { BaseDropdownMenuItem } from '~/types/base'
import type { Employee } from '~/types/employee'
import type { EmployeesTableEmits, EmployeesTableProps } from '~/types/employees'

defineProps<EmployeesTableProps>()
const emit = defineEmits<EmployeesTableEmits>()

const { t } = useI18n()
const { formatDate, formatDateShort } = useDate()

const columns = useTableColumns(EMPLOYEE_TABLE_COLUMNS)

function actionItems(employee: Employee): BaseDropdownMenuItem[] {
  return [
    { label: t('employees.edit'), icon: IconPencil, onSelect: () => emit('edit', employee) },
    {
      label: t('employees.deactivate'),
      icon: IconUserX,
      color: 'error',
      disabled: !employee.enabled,
      onSelect: () => emit('deactivate', employee),
    },
  ]
}
</script>

<template>
  <BaseTable
    :data="employees"
    :columns="columns"
    :label="t('employees.title')"
    :loading="loading"
    :dimmed="dimmed"
    :skeleton-rows="EMPLOYEES_SKELETON_ROWS"
  >
    <template #fullName-cell="{ row }">
      <div class="flex min-w-0 items-center gap-3" :class="!row.original.enabled && 'opacity-60'">
        <BaseAvatar :alt="row.original.fullName" size="md" />
        <span class="truncate font-medium text-highlighted" :title="row.original.fullName">
          {{ row.original.fullName }}
        </span>
      </div>
    </template>

    <template #email-cell="{ row }">
      <span class="block truncate" :class="!row.original.enabled && 'opacity-60'" :title="row.original.email">
        {{ row.original.email }}
      </span>
    </template>

    <template #enabled-cell="{ row }">
      <BaseBadge
        :label="row.original.enabled ? t('employees.status.active') : t('employees.status.inactive')"
        :color="row.original.enabled ? 'success' : 'neutral'"
        size="sm"
      />
    </template>

    <template #createdAt-cell="{ row }">
      <span class="whitespace-nowrap tabular-nums" :title="formatDate(row.original.createdAt) ?? undefined">
        {{ formatDateShort(row.original.createdAt) ?? '—' }}
      </span>
    </template>

    <template #actions-cell="{ row }">
      <div class="flex justify-end">
        <BaseDropdownMenu :items="actionItems(row.original)">
          <BaseButton
            :icon="IconEllipsisVertical"
            :aria-label="t('employees.actionsFor', { name: row.original.fullName })"
            color="neutral"
            variant="ghost"
            square
            class="size-10 justify-center"
          />
        </BaseDropdownMenu>
      </div>
    </template>

    <template #empty>
      <BaseEmptyState
        v-if="errorMessage"
        plain
        :icon="IconCircleX"
        :title="t('employees.loadError')"
        :description="errorMessage"
      />
      <BaseEmptyState
        v-else
        plain
        :icon="IconUsers"
        :title="filtered ? t('employees.noResults') : t('employees.empty')"
        :description="filtered ? t('employees.noResultsHint') : t('employees.emptyHint')"
      />
    </template>
  </BaseTable>
</template>
