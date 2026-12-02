import { authApi } from '~/api/auth.api'
import type {
  AuthTokenResponse,
  LoginRequest,
  RefreshTokenRequest,
  RegisterRequest,
  RegistrationResponse,
  ResendCodeRequest,
  VerifyRegistrationRequest,
} from '~/types/auth'

export const authService = {
  async login(body: LoginRequest): Promise<AuthTokenResponse> {
    const { data } = await authApi.post<AuthTokenResponse>('/auth/login', body)
    return data
  },

  async register(body: RegisterRequest): Promise<RegistrationResponse> {
    const { data } = await authApi.post<RegistrationResponse>('/auth/register', body)
    return data
  },

  async resendCode(body: ResendCodeRequest): Promise<RegistrationResponse> {
    const { data } = await authApi.post<RegistrationResponse>('/auth/register/resend', body)
    return data
  },

  async verifyRegistration(body: VerifyRegistrationRequest): Promise<AuthTokenResponse> {
    const { data } = await authApi.post<AuthTokenResponse>('/auth/register/verify', body)
    return data
  },

  async logout(body: RefreshTokenRequest): Promise<void> {
    await authApi.post('/auth/logout', body)
  },
}
