<script setup lang="ts">
import IconArrowLeft from '~/components/icons/IconArrowLeft.vue'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconMailCheck from '~/components/icons/IconMailCheck.vue'
import { VERIFICATION_CODE_LENGTH } from '~/constants/common/auth'
import { RESEND_TICK_MS, SECONDS_PER_MINUTE, VERIFY_ERROR_KEYS } from '~/constants/register'
import { useAuthQuery } from '~/rest/query/auth/auth.query'
import type { RegisterVerifyEmits, RegisterVerifyProps, RegisterVerifyState } from '~/types/register'
import { createVerifySchema } from '~/validate/register'

const props = defineProps<RegisterVerifyProps>()
const emit = defineEmits<RegisterVerifyEmits>()

const { t } = useI18n()
const { apiErrorMessageByStatus } = useApiError()
const { formatTime } = useDate()
const { useVerifyRegistrationMutation, useResendCodeMutation } = useAuthQuery()
const verify = useVerifyRegistrationMutation()
const resend = useResendCodeMutation()

const state = reactive<RegisterVerifyState>({ code: '' })
const schema = computed(() => createVerifySchema(t))

const now = ref(Date.now())
let ticker: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  ticker = setInterval(() => {
    now.value = Date.now()
  }, RESEND_TICK_MS)
})

onBeforeUnmount(() => {
  if (ticker) {
    clearInterval(ticker)
  }
})

const resendSecondsLeft = computed(() => Math.max(0, Math.ceil((new Date(props.registration.resendAvailableAt).getTime() - now.value) / 1000)))
const resendCountdown = computed(() => {
  const minutes = Math.floor(resendSecondsLeft.value / SECONDS_PER_MINUTE)
  const seconds = String(resendSecondsLeft.value % SECONDS_PER_MINUTE).padStart(2, '0')
  return `${minutes}:${seconds}`
})
const codeExpiresAt = computed(() => formatTime(props.registration.codeExpiresAt))

const activeError = computed(() => verify.error.value ?? resend.error.value)
const busy = computed(() => verify.isPending.value || resend.isPending.value)

function submit(data: RegisterVerifyState) {
  resend.reset()
  verify.mutate({ email: props.registration.email, code: data.code }, { onSuccess: () => emit('verified') })
}

function submitCode(code: string) {
  if (!busy.value) {
    submit({ code })
  }
}

function resendCode() {
  verify.reset()
  state.code = ''
  resend.mutate({ email: props.registration.email }, { onSuccess: registration => emit('resent', registration) })
}
</script>

<template>
  <div class="space-y-5">
    <div class="flex items-start gap-3 rounded-xl bg-primary/5 p-4 ring-1 ring-primary/15">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <IconMailCheck class="size-5" />
      </span>
      <div class="min-w-0 space-y-0.5">
        <p class="text-body text-highlighted">
          {{ t('register.codeSent') }}
        </p>
        <p class="truncate text-body font-semibold text-highlighted">
          {{ registration.email }}
        </p>
        <p v-if="codeExpiresAt" class="text-caption text-muted tabular-nums">
          {{ t('register.codeExpires', { time: codeExpiresAt }) }}
        </p>
      </div>
    </div>

    <BaseForm :schema="schema" :state="state" :disabled="busy" class="space-y-4" @submit="submit">
      <BaseAlert
        v-if="activeError"
        :icon="IconCircleX"
        color="error"
        :title="apiErrorMessageByStatus(activeError, VERIFY_ERROR_KEYS)"
      />
      <BasePinInput
        v-model="state.code"
        name="code"
        :length="VERIFICATION_CODE_LENGTH"
        :label="t('register.code')"
        :disabled="busy"
        @complete="submitCode"
      />
      <BaseButton
        type="submit"
        :label="t('register.verify')"
        :loading="verify.isPending.value"
        size="lg"
        block
      />
    </BaseForm>

    <div class="flex flex-col-reverse items-center justify-between gap-2 sm:flex-row">
      <BaseButton
        :icon="IconArrowLeft"
        :label="t('register.changeEmail')"
        color="neutral"
        variant="ghost"
        :disabled="busy"
        @click="emit('back')"
      />
      <BaseButton
        :label="resendSecondsLeft > 0 ? t('register.resendIn', { time: resendCountdown }) : t('register.resend')"
        color="neutral"
        variant="ghost"
        class="tabular-nums"
        :loading="resend.isPending.value"
        :disabled="resendSecondsLeft > 0 || busy"
        @click="resendCode"
      />
    </div>
  </div>
</template>
