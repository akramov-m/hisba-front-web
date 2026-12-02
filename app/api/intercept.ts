import type { AxiosInstance } from 'axios'

export const TOKEN_COOKIE = 'token'

export function intercept(instance: AxiosInstance): AxiosInstance {
  instance.interceptors.request.use((config) => {
    const nuxtApp = tryUseNuxtApp()
    const token = nuxtApp?.runWithContext(() => useCookie<string | null>(TOKEN_COOKIE).value)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  })

  return instance
}
