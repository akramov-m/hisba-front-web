<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconMail from '~/components/icons/IconMail.vue'
import IconUser from '~/components/icons/IconUser.vue'
import IconUserPlus from '~/components/icons/IconUserPlus.vue'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '~/constants/common/auth'
import { REGISTER_ERROR_KEYS } from '~/constants/register'
import { useAuthQuery } from '~/rest/query/auth/auth.query'
import type { RegisterFormEmits, RegisterFormProps, RegisterFormState } from '~/types/register'
import { createRegisterSchema } from '~/validate/register'

const props = defineProps<RegisterFormProps>()
const emit = defineEmits<RegisterFormEmits>()

const { t } = useI18n()
const { apiErrorMessageByStatus } = useApiError()
const { useRegisterMutation } = useAuthQuery()
const register = useRegisterMutation()

const state = reactive<RegisterFormState>({ fullName: '', email: props.initialEmail, password: '' })
const schema = computed(() => createRegisterSchema(t))

function submit(data: RegisterFormState) {
  register.mutate(data, { onSuccess: registration => emit('sent', registration) })
}
</script>

<template>
  <BaseForm :schema="schema" :state="state" :disabled="register.isPending.value" class="space-y-4" @submit="submit">
    <BaseAlert
      v-if="register.isError.value"
      :icon="IconCircleX"
      color="error"
      :title="apiErrorMessageByStatus(register.error.value, REGISTER_ERROR_KEYS)"
    />
    <BaseInput
      v-model="state.fullName"
      name="fullName"
      autocomplete="name"
      :icon="IconUser"
      :label="t('auth.fullName')"
      :placeholder="t('auth.fullNamePlaceholder')"
      required
    />
    <BaseInput
      v-model="state.email"
      name="email"
      type="email"
      inputmode="email"
      autocomplete="email"
      :icon="IconMail"
      :label="t('auth.email')"
      :placeholder="t('auth.emailPlaceholder')"
      :help="t('register.emailHint')"
      required
    />
    <BasePasswordInput
      v-model="state.password"
      name="password"
      autocomplete="new-password"
      :label="t('auth.password')"
      :help="t('register.passwordHint', { min: PASSWORD_MIN_LENGTH, max: PASSWORD_MAX_LENGTH })"
      required
    />
    <BaseButton
      type="submit"
      :icon="IconUserPlus"
      :label="t('register.submit')"
      :loading="register.isPending.value"
      size="lg"
      block
    />
  </BaseForm>
</template>
