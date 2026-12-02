import { useMutation, useQueryClient } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import { authService } from '~/rest/service/auth/auth.service'
import type {
  AuthTokenResponse,
  LoginRequest,
  RefreshTokenRequest,
  RegisterRequest,
  RegistrationResponse,
  ResendCodeRequest,
  VerifyRegistrationRequest,
} from '~/types/auth'
import type { ApiError } from '~/types/common'

export function useAuthQuery() {
  const { setSession, clearSession } = useAuth()
  const queryClient = useQueryClient()

  function forgetPrivateData() {
    queryClient.removeQueries({ queryKey: ['employee'] })
    queryClient.removeQueries({ queryKey: ['fake-discount'] })
  }

  function startSession(response: AuthTokenResponse) {
    forgetPrivateData()
    setSession(response)
  }

  function endSession() {
    clearSession()
    forgetPrivateData()
  }

  const useLoginMutation = () => useMutation<AuthTokenResponse, AxiosError<ApiError>, LoginRequest>({
    mutationFn: authService.login,
    onSuccess: startSession,
  })

  const useRegisterMutation = () => useMutation<RegistrationResponse, AxiosError<ApiError>, RegisterRequest>({
    mutationFn: authService.register,
  })

  const useResendCodeMutation = () => useMutation<RegistrationResponse, AxiosError<ApiError>, ResendCodeRequest>({
    mutationFn: authService.resendCode,
  })

  const useVerifyRegistrationMutation = () => useMutation<AuthTokenResponse, AxiosError<ApiError>, VerifyRegistrationRequest>({
    mutationFn: authService.verifyRegistration,
    onSuccess: startSession,
  })

  const useLogoutMutation = () => useMutation<void, AxiosError<ApiError>, RefreshTokenRequest>({
    mutationFn: authService.logout,
    onSettled: endSession,
  })

  return {
    useLoginMutation,
    useRegisterMutation,
    useResendCodeMutation,
    useVerifyRegistrationMutation,
    useLogoutMutation,
  }
}
