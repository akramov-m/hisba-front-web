<script setup lang="ts">
import { AI_CHAT_ERROR_KEYS } from '~/constants/common/ai-chat'
import { HOME_PATH } from '~/constants/common/layout'
import { MARKETPLACES_PATH } from '~/constants/common/menu'
import { useAuthQuery } from '~/rest/query/auth/auth.query'
import { useExplanationQuery } from '~/rest/query/explanation/explanation.query'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { CheckApiError } from '~/types/check'
import type { ExplanationErrorCode } from '~/types/explanation'
import type { AxiosError } from 'axios'

const { t } = useI18n()
const { useSiteListQuery } = useSiteQuery()
const sites = useSiteListQuery()
const { setMenuChildren } = useMenuChildren()

watchEffect(() => {
  setMenuChildren('marketplaces', {
    status: sites.isPending.value ? 'loading' : sites.isError.value ? 'error' : 'ready',
    links: (sites.data.value ?? []).map(site => ({
      label: site.name ?? t('marketplaces.unnamed'),
      to: `${MARKETPLACES_PATH}/${site.id}`,
      imageUrl: site.logoUrl,
    })),
  })
})
const { useLogoutMutation } = useAuthQuery()
const logout = useLogoutMutation()
const { refreshToken, clearSession } = useAuth()

function signOut() {
  const token = refreshToken()
  if (token) {
    logout.mutate({ refreshToken: token })
  }
  else {
    clearSession()
  }
}

const aiChat = useAiChat()
const { useExplainPromotionMutation } = useExplanationQuery()
const explain = useExplainPromotionMutation()

function isExplanationError(code: string | undefined): code is ExplanationErrorCode {
  return Boolean(code && code in AI_CHAT_ERROR_KEYS)
}

function explanationErrorMessage(error: AxiosError<CheckApiError>): string {
  const code = error.response?.data?.error
  return isExplanationError(code) ? t(AI_CHAT_ERROR_KEYS[code].messageKey) : t('aiChat.errors.unavailable')
}

watch(aiChat.request, () => {
  const request = aiChat.takeRequest()
  if (!request) {
    return
  }
  explain.mutate(
    { promotionId: request.promotionId, question: request.question },
    {
      onSuccess: explanation => aiChat.resolve(request.messageId, explanation),
      onError: error => aiChat.fail(request.messageId, explanationErrorMessage(error)),
    },
  )
})

const { collapsed, mobileOpen } = useSidebar()
const route = useRoute()

const contentScroll = ref<HTMLElement | null>(null)

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})

watch(() => route.path, () => {
  contentScroll.value?.scrollTo({ top: 0, behavior: 'instant' })
})

const { hasRole } = useRoleAccess()

watch(() => hasRole(route.meta.roles), (allowed) => {
  if (!allowed) {
    navigateTo(HOME_PATH)
  }
})
</script>

<template>
  <div class="flex h-dvh overflow-hidden bg-(--hisba-page)">
    <aside
      class="hidden h-dvh shrink-0 border-r border-default bg-(--hisba-sidebar) transition-[width] duration-300 ease-smooth lg:block motion-reduce:transition-none"
      :class="collapsed ? 'w-18' : 'w-64'"
    >
      <CommonSidebar :collapsed="collapsed" />
    </aside>

    <BaseDrawer v-model:open="mobileOpen" :title="t('sidebar.navigation')">
      <CommonSidebar mobile @navigate="mobileOpen = false" />
    </BaseDrawer>

    <div ref="contentScroll" class="app-scroll flex min-w-0 flex-1 flex-col">
      <CommonHeader @logout="signOut" />
      <main class="mx-auto w-full max-w-[96rem] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <slot />
      </main>
    </div>

    <CommonAiChat />
  </div>
</template>
