<script setup lang="ts">
import IconChevronDown from '~/components/icons/IconChevronDown.vue'
import IconLanguages from '~/components/icons/IconLanguages.vue'
import IconLogOut from '~/components/icons/IconLogOut.vue'
import IconPalette from '~/components/icons/IconPalette.vue'
import { USER_ROLES } from '~/constants/common/auth'
import { THEME_OPTIONS } from '~/constants/common/theme'
import type { BaseDropdownMenuItem } from '~/types/base'
import type { LocaleCode, UserMenuEmits } from '~/types/common'

const emit = defineEmits<UserMenuEmits>()

const { t, locale, locales, setLocale } = useI18n()
const { user } = useAuth()
const { preference, setTheme } = useTheme()

const name = computed(() => user.value?.fullName ?? '')
const roleLabel = computed(() => {
  const role = user.value?.role
  return role && USER_ROLES[role] ? t(USER_ROLES[role].labelKey) : ''
})

const items = computed<BaseDropdownMenuItem[][]>(() => [
  [{ label: name.value, slot: 'user', type: 'label' }],
  [
    {
      label: t('theme.label'),
      icon: IconPalette,
      children: THEME_OPTIONS.map(option => ({
        label: t(option.labelKey),
        icon: option.icon,
        type: 'checkbox' as const,
        checked: preference.value === option.value,
        onSelect: () => setTheme(option.value),
      })),
    },
    {
      label: t('locale.label'),
      icon: IconLanguages,
      children: locales.value.map(item => ({
        label: item.name ?? item.code,
        type: 'checkbox' as const,
        checked: locale.value === item.code,
        onSelect: () => setLocale(item.code as LocaleCode),
      })),
    },
  ],
  [{ label: t('auth.logout'), icon: IconLogOut, color: 'error', onSelect: () => emit('logout') }],
])
</script>

<template>
  <BaseDropdownMenu v-if="user" :items="items" wide>
    <button
      type="button"
      class="group flex items-center gap-2.5 rounded-lg p-1.5 text-left focus-visible:outline-2 focus-visible:outline-primary"
      :aria-label="t('auth.accountMenu', { name })"
    >
      <BaseAvatar :alt="name" size="sm" />
      <span class="hidden min-w-0 flex-1 sm:block">
        <span class="block max-w-44 truncate text-body font-medium text-highlighted">{{ name }}</span>
        <span class="block truncate text-caption text-muted">{{ roleLabel }}</span>
      </span>
      <IconChevronDown
        class="hidden size-4 shrink-0 text-dimmed group-hover:text-highlighted group-data-[state=open]:rotate-180 group-data-[state=open]:text-highlighted sm:block"
      />
    </button>

    <template #user>
      <span class="flex items-center gap-2.5 px-1 py-1">
        <BaseAvatar :alt="name" size="md" />
        <span class="min-w-0">
          <span class="block truncate text-body font-medium text-highlighted">{{ name }}</span>
          <span class="block truncate text-caption text-muted">{{ user.email }}</span>
          <span class="block truncate text-caption text-muted">{{ roleLabel }}</span>
        </span>
      </span>
    </template>
  </BaseDropdownMenu>
</template>
