import { employeeApi } from '~/api/employee.api'
import type { Employee, EmployeeCreateRequest, EmployeeListParams, EmployeePage, EmployeeUpdateVariables } from '~/types/employee'

export const employeeService = {
  async getPage(params: EmployeeListParams): Promise<EmployeePage> {
    const { data } = await employeeApi.get<EmployeePage>('/employees', { params })
    return data
  },

  async create(body: EmployeeCreateRequest): Promise<Employee> {
    const { data } = await employeeApi.post<Employee>('/employees', body)
    return data
  },

  async update({ id, body }: EmployeeUpdateVariables): Promise<Employee> {
    const { data } = await employeeApi.put<Employee>(`/employees/${id}`, body)
    return data
  },

  async deactivate(id: string): Promise<void> {
    await employeeApi.delete(`/employees/${id}`)
  },
}
