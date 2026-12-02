import { checkApi } from '~/api/check.api'
import type { CheckCodeRequest, CheckManualRequest, CheckMeta, CheckReport } from '~/types/check'

export const checkService = {
  async checkPhoto(image: File): Promise<CheckReport> {
    const body = new FormData()
    body.append('image', image)
    const { data } = await checkApi.post<CheckReport>('/v1/checks/photo', body)
    return data
  },

  async checkCode(body: CheckCodeRequest): Promise<CheckReport> {
    const { data } = await checkApi.post<CheckReport>('/v1/checks/code', body)
    return data
  },

  async checkManual(body: CheckManualRequest): Promise<CheckReport> {
    const { data } = await checkApi.post<CheckReport>('/v1/checks/manual', body)
    return data
  },

  async getMeta(): Promise<CheckMeta> {
    const { data } = await checkApi.get<CheckMeta>('/v1/meta')
    return data
  },
}
