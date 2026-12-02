<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconLogIn from '~/components/icons/IconLogIn.vue'
import IconMail from '~/components/icons/IconMail.vue'
import { LOGIN_ERROR_KEYS } from '~/constants/login'
import { useAuthQuery } from '~/rest/query/auth/auth.query'
import type { LoginFormEmits, LoginFormState } from '~/types/login'
import { createLoginSchema } from '~/validate/login'

const emit = defineEmits<LoginFormEmits>()

const { t } = useI18n()
const { apiErrorMessageByStatus } = useApiError()
const { useLoginMutation } = useAuthQuery()
const login = useLoginMutation()

const state = reactive<LoginFormState>({ email: '', password: '' })
const schema = computed(() => createLoginSchema(t))

function submit(data: LoginFormState) {
  login.mutate(data, { onSuccess: () => emit('success') })
}
</script>

<template>
  <BaseForm :schema="schema" :state="state" :disabled="login.isPending.value" class="space-y-4" @submit="submit">
    <BaseAlert
      v-if="login.isError.value"
      :icon="IconCircleX"
      color="error"
      :title="apiErrorMessageByStatus(login.error.value, LOGIN_ERROR_KEYS)"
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
      required
    />
    <BasePasswordInput
      v-model="state.password"
      name="password"
      autocomplete="current-password"
      :label="t('auth.password')"
      required
    />
    <BaseButton
      type="submit"
      :icon="IconLogIn"
      :label="t('login.submit')"
      :loading="login.isPending.value"
      size="lg"
      block
    />
  </BaseForm>
</template>
