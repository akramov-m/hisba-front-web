import axios from 'axios'
import { intercept } from './intercept'

export const promotionApi = intercept(
  axios.create({ baseURL: import.meta.env.VITE_BASE_API_URL }),
)
