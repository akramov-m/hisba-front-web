import { promotionApi } from '~/api/promotion.api'
import type { PromotionListParams, PromotionPage } from '~/types/promotion'

export const promotionService = {
  async getPage(params: PromotionListParams): Promise<PromotionPage> {
    const { data } = await promotionApi.get<PromotionPage>('/promotions', { params })
    return data
  },
}
