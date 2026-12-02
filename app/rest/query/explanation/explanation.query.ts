import { useMutation } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import { explanationService } from '~/rest/service/explanation/explanation.service'
import type { CheckApiError } from '~/types/check'
import type { ExplanationRequest, PromotionExplanation } from '~/types/explanation'

export function useExplanationQuery() {
  const useExplainPromotionMutation = () => useMutation<PromotionExplanation, AxiosError<CheckApiError>, ExplanationRequest>({
    mutationFn: explanationService.explainPromotion,
  })

  return { useExplainPromotionMutation }
}
