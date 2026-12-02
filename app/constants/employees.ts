import type { BaseTableColumnDefinition } from '~/types/base'
import type { ApiErrorMessageKeys } from '~/types/common'
import type { EmployeeStatusFilter, EmployeeStatusOption } from '~/types/employees'

export const EMPLOYEES_PAGE_SIZE = 20

export const EMPLOYEES_SKELETON_ROWS = 6

export const EMPLOYEES_SEARCH_DEBOUNCE_MS = 400

export const EMPLOYEES_DEFAULT_STATUS: EmployeeStatusFilter = 'all'

export const EMPLOYEE_STATUS_OPTIONS: EmployeeStatusOption[] = [
  { value: 'all', labelKey: 'employees.status.all' },
  { value: 'active', labelKey: 'employees.status.active' },
  { value: 'inactive', labelKey: 'employees.status.inactive' },
]

export const EMPLOYEE_STATUS_ENABLED: Record<EmployeeStatusFilter, boolean | undefined> = {
  all: undefined,
  active: true,
  inactive: false,
}

export const EMPLOYEE_LOAD_ERROR_KEYS: ApiErrorMessageKeys = {
  403: { messageKey: 'errors.forbidden' },
}

export const EMPLOYEE_SAVE_ERROR_KEYS: ApiErrorMessageKeys = {
  400: { messageKey: 'employees.errors.invalid' },
  403: { messageKey: 'errors.forbidden' },
  404: { messageKey: 'employees.errors.notFound' },
  409: { messageKey: 'employees.errors.emailTaken' },
}

export const EMPLOYEE_TABLE_COLUMNS: BaseTableColumnDefinition[] = [
  { key: 'fullName', labelKey: 'employees.columns.employee' },
  { key: 'email', labelKey: 'employees.columns.email', visibleFrom: 'md' },
  { key: 'enabled', labelKey: 'employees.columns.status', class: 'w-28', visibleFrom: 'sm' },
  { key: 'createdAt', labelKey: 'employees.columns.createdAt', class: 'w-32', visibleFrom: 'lg' },
  { key: 'actions', labelKey: 'employees.columns.actions', align: 'right', class: 'w-20', hideLabel: true },
]
