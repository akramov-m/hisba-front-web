import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import type { MaybeRefOrGetter } from 'vue'
import { employeeService } from '~/rest/service/employee/employee.service'
import type { ApiError } from '~/types/common'
import type { Employee, EmployeeCreateRequest, EmployeeListParams, EmployeePage, EmployeeUpdateVariables } from '~/types/employee'

export function useEmployeeQuery() {
  const queryClient = useQueryClient()

  function invalidateEmployees() {
    return queryClient.invalidateQueries({ queryKey: ['employee'] })
  }

  const useEmployeePageQuery = (params: MaybeRefOrGetter<EmployeeListParams>) => useQuery<EmployeePage, AxiosError<ApiError>>({
    queryKey: computed(() => ['employee', 'page', toValue(params)]),
    queryFn: () => employeeService.getPage(toValue(params)),
    placeholderData: keepPreviousData,
  })

  const useCreateEmployeeMutation = () => useMutation<Employee, AxiosError<ApiError>, EmployeeCreateRequest>({
    mutationFn: employeeService.create,
    onSuccess: invalidateEmployees,
  })

  const useUpdateEmployeeMutation = () => useMutation<Employee, AxiosError<ApiError>, EmployeeUpdateVariables>({
    mutationFn: employeeService.update,
    onSuccess: invalidateEmployees,
  })

  const useDeactivateEmployeeMutation = () => useMutation<void, AxiosError<ApiError>, string>({
    mutationFn: employeeService.deactivate,
    onSuccess: invalidateEmployees,
  })

  return { useEmployeePageQuery, useCreateEmployeeMutation, useUpdateEmployeeMutation, useDeactivateEmployeeMutation }
}
