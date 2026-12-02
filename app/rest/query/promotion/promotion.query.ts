import { keepPreviousData, useQuery } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import type { MaybeRefOrGetter } from 'vue'
import { promotionService } from '~/rest/service/promotion/promotion.service'
import type { ApiError } from '~/types/common'
import type { PromotionListParams, PromotionPage } from '~/types/promotion'

export function usePromotionQuery() {
  const usePromotionPageQuery = (params: MaybeRefOrGetter<PromotionListParams>) => useQuery<PromotionPage, AxiosError<ApiError>>({
    queryKey: computed(() => ['promotion', 'page', toValue(params)]),
    queryFn: () => promotionService.getPage(toValue(params)),
    placeholderData: keepPreviousData,
  })

  return { usePromotionPageQuery }
}
