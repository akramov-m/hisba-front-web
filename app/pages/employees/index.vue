<script setup lang="ts">
import type { LocationQueryValue } from 'vue-router'
import IconUserPlus from '~/components/icons/IconUserPlus.vue'
import { EMPLOYEE_MANAGER_ROLES } from '~/constants/common/auth'
import {
  EMPLOYEE_LOAD_ERROR_KEYS,
  EMPLOYEE_STATUS_ENABLED,
  EMPLOYEE_STATUS_OPTIONS,
  EMPLOYEES_DEFAULT_STATUS,
  EMPLOYEES_PAGE_SIZE,
} from '~/constants/employees'
import EmployeeCreateOrUpdate from '~/features/employees/CreateOrUpdate.vue'
import EmployeeDeactivate from '~/features/employees/EmployeeDeactivate.vue'
import EmployeesTable from '~/features/employees/EmployeesTable.vue'
import EmployeesToolbar from '~/features/employees/EmployeesToolbar.vue'
import { useEmployeeQuery } from '~/rest/query/employee/employee.query'
import type { Employee, EmployeeListParams } from '~/types/employee'
import type { EmployeeStatusFilter } from '~/types/employees'

definePageMeta({ roles: EMPLOYEE_MANAGER_ROLES })

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const notify = useNotify()
const { apiErrorMessageByStatus } = useApiError()
const { formatInteger } = useNumberFormat()
const { useEmployeePageQuery } = useEmployeeQuery()

function queryText(value: LocationQueryValue | LocationQueryValue[] | undefined): string {
  const first = Array.isArray(value) ? value[0] : value
  return typeof first === 'string' ? first : ''
}

function updateQuery(changes: Record<string, string | undefined>, resetPage = true) {
  router.replace({ query: { ...route.query, ...changes, ...(resetPage ? { page: undefined } : {}) } })
}

const q = computed({
  get: () => queryText(route.query.q),
  set: value => updateQuery({ q: value || undefined }),
})

const status = computed<EmployeeStatusFilter>({
  get: () => EMPLOYEE_STATUS_OPTIONS.find(option => option.value === queryText(route.query.status))?.value ?? EMPLOYEES_DEFAULT_STATUS,
  set: value => updateQuery({ status: value === EMPLOYEES_DEFAULT_STATUS ? undefined : value }),
})

const page = computed<number>({
  get: () => Math.max(1, Number.parseInt(queryText(route.query.page), 10) || 1),
  set: value => updateQuery({ page: value > 1 ? String(value) : undefined }, false),
})

const params = computed<EmployeeListParams>(() => ({
  q: q.value || undefined,
  enabled: EMPLOYEE_STATUS_ENABLED[status.value],
  page: page.value - 1,
  size: EMPLOYEES_PAGE_SIZE,
}))

const employees = useEmployeePageQuery(params)

const items = computed(() => employees.data.value?.items ?? [])
const total = computed(() => employees.data.value?.totalElements ?? 0)
const filtered = computed(() => Boolean(params.value.q || params.value.enabled !== undefined || params.value.page > 0))
const errorMessage = computed(() => (employees.isError.value && !employees.data.value
  ? apiErrorMessageByStatus(employees.error.value, EMPLOYEE_LOAD_ERROR_KEYS)
  : null))
const countLabel = computed(() => t('employees.count', { count: formatInteger(total.value) ?? '0' }))
const rangeLabel = computed(() => {
  const first = (page.value - 1) * EMPLOYEES_PAGE_SIZE + 1
  const last = Math.min(page.value * EMPLOYEES_PAGE_SIZE, total.value)
  return t('employees.range', { first: formatInteger(first) ?? '', last: formatInteger(last) ?? '', total: formatInteger(total.value) ?? '' })
})

const formOpen = ref(false)
const formPending = ref(false)
const formDirty = ref(false)
const editing = ref<Employee | null>(null)

const deactivateOpen = ref(false)
const deactivatePending = ref(false)
const deactivating = ref<Employee | null>(null)

function openCreate() {
  editing.value = null
  formOpen.value = true
}

function openEdit(employee: Employee) {
  editing.value = employee
  formOpen.value = true
}

function openDeactivate(employee: Employee) {
  deactivating.value = employee
  deactivateOpen.value = true
}

function onSaved(employee: Employee, done: () => void) {
  notify.success(editing.value ? t('employees.updated') : t('employees.created'), employee.email)
  done()
}

function onDeactivated(done: () => void) {
  notify.success(t('employees.deactivated'), deactivating.value?.email)
  done()
}

useHead({ title: () => t('employees.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('employees.title')" :description="t('employees.description')">
      <template #actions>
        <BaseBadge v-if="employees.data.value" :label="countLabel" color="neutral" size="lg" class="hidden sm:inline-flex" />
        <BaseButton :icon="IconUserPlus" :label="t('employees.add')" class="h-10" @click="openCreate" />
      </template>
    </BasePageTitle>

    <BasePanel>
      <div class="space-y-4">
        <EmployeesToolbar v-model:q="q" v-model:status="status" />

        <EmployeesTable
          :employees="items"
          :loading="employees.isPending.value"
          :dimmed="employees.isPlaceholderData.value"
          :filtered="filtered"
          :error-message="errorMessage"
          @edit="openEdit"
          @deactivate="openDeactivate"
        />

        <div v-if="total > EMPLOYEES_PAGE_SIZE" class="flex flex-col items-center justify-between gap-3 border-t border-default pt-4 sm:flex-row">
          <p class="text-caption text-muted tabular-nums">
            {{ rangeLabel }}
          </p>
          <BasePagination v-model:page="page" :total="total" :page-size="EMPLOYEES_PAGE_SIZE" />
        </div>
      </div>
    </BasePanel>

    <BaseModalSide
      v-model:open="formOpen"
      :title="editing ? t('employees.form.editTitle') : t('employees.form.createTitle')"
      :description="editing ? editing.email : t('employees.form.createDescription')"
      :dismissible="!formPending"
      :dirty="formDirty"
    >
      <template #default="{ close, done }">
        <EmployeeCreateOrUpdate
          v-if="formOpen"
          :key="editing?.id ?? 'new'"
          v-model:pending="formPending"
          v-model:dirty="formDirty"
          :employee="editing"
          @success="onSaved($event, done)"
          @cancel="close"
        />
      </template>
    </BaseModalSide>

    <BaseModalCenter
      v-model:open="deactivateOpen"
      :title="t('employees.deactivateTitle')"
      size="sm"
      :dismissible="!deactivatePending"
    >
      <template #default="{ close, done }">
        <EmployeeDeactivate
          v-if="deactivating"
          v-model:pending="deactivatePending"
          :employee="deactivating"
          @success="onDeactivated(done)"
          @cancel="close"
        />
      </template>
    </BaseModalCenter>
  </div>
</template>
