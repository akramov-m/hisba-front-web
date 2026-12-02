import axios from 'axios'
import { intercept } from './intercept'

export const checkApi = intercept(
  axios.create({ baseURL: import.meta.env.VITE_AI_API_URL }),
)
