import type { UserRole } from '~/types/auth'

export interface Employee {
  id: string
  email: string
  fullName: string
  role: UserRole
  enabled: boolean
  createdAt: string | null
  updatedAt: string | null
}

export interface EmployeePage {
  items: Employee[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface EmployeeListParams {
  q?: string
  enabled?: boolean
  page: number
  size: number
}

export interface EmployeeCreateRequest {
  email: string
  fullName: string
  password: string
}

export interface EmployeeUpdateRequest {
  email: string
  fullName: string
  enabled: boolean
  password?: string
}

export interface EmployeeUpdateVariables {
  id: string
  body: EmployeeUpdateRequest
}
