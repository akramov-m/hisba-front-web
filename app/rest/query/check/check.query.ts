import { useMutation, useQuery } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import { checkService } from '~/rest/service/check/check.service'
import type { CheckApiError, CheckCodeRequest, CheckManualRequest, CheckMeta, CheckReport } from '~/types/check'

export function useCheckQuery() {
  const useCheckMetaQuery = () => useQuery<CheckMeta, AxiosError<CheckApiError>>({
    queryKey: ['check', 'meta'],
    queryFn: checkService.getMeta,
    staleTime: Number.POSITIVE_INFINITY,
  })

  const useCheckPhotoMutation = () => useMutation<CheckReport, AxiosError<CheckApiError>, File>({
    mutationFn: checkService.checkPhoto,
  })

  const useCheckCodeMutation = () => useMutation<CheckReport, AxiosError<CheckApiError>, CheckCodeRequest>({
    mutationFn: checkService.checkCode,
  })

  const useCheckManualMutation = () => useMutation<CheckReport, AxiosError<CheckApiError>, CheckManualRequest>({
    mutationFn: checkService.checkManual,
  })

  return { useCheckMetaQuery, useCheckPhotoMutation, useCheckCodeMutation, useCheckManualMutation }
}
