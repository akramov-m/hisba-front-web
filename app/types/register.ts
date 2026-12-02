import type { RegistrationResponse } from '~/types/auth'

export interface RegisterFormState {
  fullName: string
  email: string
  password: string
}

export interface RegisterFormProps {
  initialEmail: string
}

export interface RegisterFormEmits {
  sent: [registration: RegistrationResponse]
}

export interface RegisterVerifyState {
  code: string
}

export interface RegisterVerifyProps {
  registration: RegistrationResponse
}

export interface RegisterVerifyEmits {
  verified: []
  back: []
  resent: [registration: RegistrationResponse]
}
