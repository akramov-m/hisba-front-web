import type { AxiosError } from 'axios'
import type { ApiError, ApiErrorMessageKeys } from '~/types/common'

export function useApiError() {
  const { t } = useI18n()

  function apiErrorMessage(error: AxiosError<ApiError> | null | undefined): string {
    const data = error?.response?.data
    return data?.detail ?? data?.message ?? t('errors.network')
  }

  function apiErrorMessageByStatus(error: AxiosError<ApiError> | null | undefined, messageKeys: ApiErrorMessageKeys): string {
    const status = error?.response?.status
    const key = status === undefined ? undefined : messageKeys[status]?.messageKey
    return key ? t(key) : apiErrorMessage(error)
  }

  return { apiErrorMessage, apiErrorMessageByStatus }
}
