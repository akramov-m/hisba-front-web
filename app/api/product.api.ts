import axios from 'axios'
import { intercept } from './intercept'

export const productApi = intercept(
  axios.create({ baseURL: import.meta.env.VITE_BASE_API_URL }),
)
