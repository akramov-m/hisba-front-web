<script setup lang="ts">
import IconMenu from '~/components/icons/IconMenu.vue'
import IconPanelLeftClose from '~/components/icons/IconPanelLeftClose.vue'
import IconPanelLeftOpen from '~/components/icons/IconPanelLeftOpen.vue'
import { AUTH_REDIRECT_QUERY, LOGIN_PATH } from '~/constants/common/auth'
import type { HeaderEmits } from '~/types/common'

const emit = defineEmits<HeaderEmits>()

const { t } = useI18n()
const { collapsed, mobileOpen, toggleCollapsed } = useSidebar()
const { current, currentSection } = useNavigation()
const { isAuthenticated } = useAuth()
const route = useRoute()

const authQuery = computed(() => ({ [AUTH_REDIRECT_QUERY]: route.fullPath }))
</script>

<template>
  <header class="glass-clear sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-default px-4 sm:px-6">
    <BaseButton
      class="lg:hidden"
      color="neutral"
      variant="ghost"
      square
      :icon="IconMenu"
      :aria-label="t('header.openMenu')"
      @click="mobileOpen = true"
    />
    <BaseTooltip :text="collapsed ? t('header.expandSidebar') : t('header.collapseSidebar')">
      <BaseButton
        class="hidden lg:inline-flex"
        color="neutral"
        variant="ghost"
        square
        :icon="collapsed ? IconPanelLeftOpen : IconPanelLeftClose"
        :aria-label="collapsed ? t('header.expandSidebar') : t('header.collapseSidebar')"
        @click="toggleCollapsed"
      />
    </BaseTooltip>

    <div aria-hidden="true" class="hidden h-5 border-l border-default sm:block" />

    <nav :aria-label="t('header.breadcrumb')" class="min-w-0 flex-1">
      <ol class="flex min-w-0 items-center gap-2 text-body">
        <li class="hidden shrink-0 text-muted md:block">
          Hisba
        </li>
        <li v-if="currentSection" class="hidden shrink-0 items-center gap-2 text-muted sm:flex">
          <span aria-hidden="true" class="text-dimmed">/</span>
          {{ currentSection.label }}
        </li>
        <li v-if="current" class="flex min-w-0 items-center gap-2 font-medium text-highlighted">
          <span aria-hidden="true" class="hidden text-dimmed md:inline">/</span>
          <span class="truncate">{{ current.label }}</span>
        </li>
      </ol>
    </nav>

    <div class="flex shrink-0 items-center gap-1">
      <slot name="right" />
      <CommonUserMenu v-if="isAuthenticated" @logout="emit('logout')" />
      <template v-else>
        <CommonLocaleSwitch />
        <CommonThemeToggle />
        <div aria-hidden="true" class="mx-1 hidden h-5 border-l border-default sm:block" />
        <BaseButton
          :to="{ path: LOGIN_PATH, query: authQuery }"
          :label="t('auth.signIn')"
          color="primary"
          variant="soft"
        />
      </template>
    </div>
  </header>
</template>
