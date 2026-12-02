<script setup lang="ts">
import { AUTH_REDIRECT_QUERY, REGISTER_PATH } from '~/constants/common/auth'
import { HOME_PATH } from '~/constants/common/layout'
import LoginForm from '~/features/login/LoginForm.vue'

definePageMeta({ layout: 'auth', middleware: 'guest' })

const { t } = useI18n()
const route = useRoute()

const redirect = computed(() => safeRedirectPath(route.query[AUTH_REDIRECT_QUERY], HOME_PATH))
const registerLink = computed(() => ({ path: REGISTER_PATH, query: route.query }))

function onSuccess() {
  navigateTo(redirect.value, { replace: true })
}

useHead({ title: () => t('login.title') })
</script>

<template>
  <div>
    <CommonAuthCard :title="t('login.title')" :description="t('login.description')">
      <LoginForm @success="onSuccess" />
      <template #footer>
        {{ t('login.noAccount') }}
        <NuxtLink :to="registerLink" class="font-medium text-primary hover:underline">
          {{ t('login.toRegister') }}
        </NuxtLink>
      </template>
    </CommonAuthCard>
  </div>
</template>
