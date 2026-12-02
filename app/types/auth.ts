export type UserRole = 'CITIZEN' | 'EMPLOYEE' | 'ADMIN'

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: UserRole
}

export interface AuthTokenResponse {
  tokenType: string
  accessToken: string
  accessTokenExpiresAt: string
  refreshToken: string
  refreshTokenExpiresAt: string
  user: AuthUser
}

export interface AuthSession {
  accessToken: string
  accessTokenExpiresAt: string
  refreshToken: string
  user: AuthUser
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  fullName: string
}

export interface RegistrationResponse {
  email: string
  codeExpiresAt: string
  resendAvailableAt: string
}

export interface ResendCodeRequest {
  email: string
}

export interface VerifyRegistrationRequest {
  email: string
  code: string
}

export interface RefreshTokenRequest {
  refreshToken: string
}
