import { fakeDiscountApi } from '~/api/fake-discount.api'
import type {
  FakeDiscount,
  FakeDiscountListParams,
  FakeDiscountPage,
  FakeDiscountReviewVariables,
  FakeDiscountWarningResponse,
} from '~/types/fake-discount'

export const fakeDiscountService = {
  async getPage(params: FakeDiscountListParams): Promise<FakeDiscountPage> {
    const { data } = await fakeDiscountApi.get<FakeDiscountPage>('/fake-discounts', { params })
    return data
  },

  async getById(id: string): Promise<FakeDiscount> {
    const { data } = await fakeDiscountApi.get<FakeDiscount>(`/fake-discounts/${id}`)
    return data
  },

  async review({ id, body }: FakeDiscountReviewVariables): Promise<FakeDiscount> {
    const { data } = await fakeDiscountApi.post<FakeDiscount>(`/fake-discounts/${id}/review`, body)
    return data
  },

  async sendWarning(id: string): Promise<FakeDiscountWarningResponse> {
    const { data } = await fakeDiscountApi.post<FakeDiscountWarningResponse>(`/fake-discounts/${id}/warning`)
    return data
  },
}
