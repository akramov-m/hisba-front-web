import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { authApi } from './auth.api'
import { HTTP_UNAUTHORIZED } from '~/constants/common/http'
import type { AuthTokenResponse } from '~/types/auth'

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  authRetried?: boolean
}

type AuthSession = ReturnType<typeof useAuth>

let pendingRefresh: Promise<string | null> | null = null

async function withAuth<T>(action: (auth: AuthSession) => T): Promise<T | null> {
  const nuxtApp = tryUseNuxtApp()
  return nuxtApp ? await nuxtApp.runWithContext(() => action(useAuth())) : null
}

async function requestNewAccessToken(): Promise<string | null> {
  const refreshToken = await withAuth(auth => auth.refreshToken())
  if (!refreshToken) {
    return null
  }
  try {
    const { data } = await authApi.post<AuthTokenResponse>('/auth/refresh', { refreshToken })
    await withAuth(auth => auth.setSession(data))
    return data.accessToken
  }
  catch {
    await withAuth(auth => auth.clearSession())
    return null
  }
}

function refreshAccessToken(): Promise<string | null> {
  pendingRefresh ??= requestNewAccessToken().finally(() => {
    pendingRefresh = null
  })
  return pendingRefresh
}

export function intercept(instance: AxiosInstance): AxiosInstance {
  instance.interceptors.request.use(async (config) => {
    let token = await withAuth(auth => auth.accessToken())
    if (!token && import.meta.client) {
      token = await refreshAccessToken()
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(undefined, async (error: AxiosError) => {
    const config = error.config as RetriableRequestConfig | undefined
    const canRetry = import.meta.client
      && config
      && !config.authRetried
      && config.headers.Authorization
      && error.response?.status === HTTP_UNAUTHORIZED
    if (!canRetry) {
      throw error
    }
    config.authRetried = true
    const token = await refreshAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    else {
      config.headers.delete('Authorization')
    }
    return instance(config)
  })

  return instance
}
