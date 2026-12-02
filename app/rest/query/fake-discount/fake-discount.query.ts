import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import type { MaybeRefOrGetter } from 'vue'
import { fakeDiscountService } from '~/rest/service/fake-discount/fake-discount.service'
import type { ApiError } from '~/types/common'
import type {
  FakeDiscount,
  FakeDiscountListParams,
  FakeDiscountPage,
  FakeDiscountReviewVariables,
  FakeDiscountWarningResponse,
} from '~/types/fake-discount'

export function useFakeDiscountQuery() {
  const queryClient = useQueryClient()

  function findInPages(id: string): FakeDiscount | undefined {
    return queryClient.getQueriesData<FakeDiscountPage>({ queryKey: ['fake-discount', 'page'] })
      .flatMap(([, page]) => page?.items ?? [])
      .find(item => item.id === id)
  }

  const useFakeDiscountPageQuery = (params: MaybeRefOrGetter<FakeDiscountListParams>) => useQuery<FakeDiscountPage, AxiosError<ApiError>>({
    queryKey: computed(() => ['fake-discount', 'page', toValue(params)]),
    queryFn: () => fakeDiscountService.getPage(toValue(params)),
    placeholderData: keepPreviousData,
  })

  const useFakeDiscountDetailQuery = (id: MaybeRefOrGetter<string | null>) => useQuery<FakeDiscount, AxiosError<ApiError>>({
    queryKey: computed(() => ['fake-discount', 'detail', toValue(id)]),
    queryFn: () => fakeDiscountService.getById(toValue(id) ?? ''),
    enabled: computed(() => Boolean(toValue(id))),
    placeholderData: () => {
      const current = toValue(id)
      return current ? findInPages(current) : undefined
    },
  })

  const useReviewFakeDiscountMutation = () => useMutation<FakeDiscount, AxiosError<ApiError>, FakeDiscountReviewVariables>({
    mutationFn: fakeDiscountService.review,
    onSuccess: (reviewed) => {
      queryClient.setQueryData(['fake-discount', 'detail', reviewed.id], reviewed)
      return queryClient.invalidateQueries({ queryKey: ['fake-discount', 'page'] })
    },
  })

  const useSendFakeDiscountWarningMutation = () => useMutation<FakeDiscountWarningResponse, AxiosError<ApiError>, string>({
    mutationFn: fakeDiscountService.sendWarning,
  })

  return { useFakeDiscountPageQuery, useFakeDiscountDetailQuery, useReviewFakeDiscountMutation, useSendFakeDiscountWarningMutation }
}
