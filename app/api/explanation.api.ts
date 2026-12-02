import axios from 'axios'

export const explanationApi = axios.create({ baseURL: import.meta.env.VITE_AI_API_URL })
