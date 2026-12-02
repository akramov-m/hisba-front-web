import type { AxiosError } from 'axios'
import type { ApiError } from '~/types/common'

export function useApiError() {
  const { t } = useI18n()

  function apiErrorMessage(error: AxiosError<ApiError> | null | undefined): string {
    return error?.response?.data?.message ?? t('errors.network')
  }

  return { apiErrorMessage }
}
