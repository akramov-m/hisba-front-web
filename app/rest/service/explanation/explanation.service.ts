import { explanationApi } from '~/api/explanation.api'
import type { ExplanationRequest, PromotionExplanation } from '~/types/explanation'

export const explanationService = {
  async explainPromotion({ promotionId, question }: ExplanationRequest): Promise<PromotionExplanation> {
    const { data } = await explanationApi.post<PromotionExplanation>(
      `/v1/promotions/${encodeURIComponent(promotionId)}/explain`,
      question ? { question } : {},
    )
    return data
  },
}
