<script setup lang="ts">
import { AUTH_REDIRECT_QUERY, LOGIN_PATH } from '~/constants/common/auth'
import { HOME_PATH } from '~/constants/common/layout'
import RegisterForm from '~/features/register/RegisterForm.vue'
import RegisterVerify from '~/features/register/RegisterVerify.vue'
import type { RegistrationResponse } from '~/types/auth'

definePageMeta({ layout: 'auth', middleware: 'guest' })

const { t } = useI18n()
const route = useRoute()

const registration = ref<RegistrationResponse | null>(null)
const lastEmail = ref('')

const redirect = computed(() => safeRedirectPath(route.query[AUTH_REDIRECT_QUERY], HOME_PATH))
const loginLink = computed(() => ({ path: LOGIN_PATH, query: route.query }))

const title = computed(() => (registration.value ? t('register.verifyTitle') : t('register.title')))
const description = computed(() => (registration.value ? t('register.verifyDescription') : t('register.description')))

function onSent(value: RegistrationResponse) {
  registration.value = value
  lastEmail.value = value.email
}

function onVerified() {
  navigateTo(redirect.value, { replace: true })
}

useHead({ title })
</script>

<template>
  <div>
    <CommonAuthCard :title="title" :description="description">
      <RegisterVerify
        v-if="registration"
        :registration="registration"
        @verified="onVerified"
        @resent="registration = $event"
        @back="registration = null"
      />
      <RegisterForm v-else :initial-email="lastEmail" @sent="onSent" />
      <template v-if="!registration" #footer>
        {{ t('register.hasAccount') }}
        <NuxtLink :to="loginLink" class="font-medium text-primary hover:underline">
          {{ t('register.toLogin') }}
        </NuxtLink>
      </template>
    </CommonAuthCard>
  </div>
</template>
