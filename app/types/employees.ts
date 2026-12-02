import type { Employee } from '~/types/employee'

export type EmployeeStatusFilter = 'all' | 'active' | 'inactive'

export interface EmployeeStatusOption {
  value: EmployeeStatusFilter
  labelKey: string
}

export interface EmployeesTableProps {
  employees: Employee[]
  loading: boolean
  dimmed: boolean
  filtered: boolean
  errorMessage: string | null
}

export interface EmployeesTableEmits {
  edit: [employee: Employee]
  deactivate: [employee: Employee]
}

export interface EmployeeFormProps {
  employee: Employee | null
}

export interface EmployeeFormEmits {
  success: [employee: Employee]
  cancel: []
}

export interface EmployeeFormState {
  fullName: string
  email: string
  password: string
  enabled: boolean
}

export interface EmployeeDeactivateProps {
  employee: Employee
}

export interface EmployeeDeactivateEmits {
  success: []
  cancel: []
}
