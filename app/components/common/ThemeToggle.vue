<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import IconMoon from '~/components/icons/IconMoon.vue'
import IconSun from '~/components/icons/IconSun.vue'
import { THEME_OPTIONS } from '~/constants/common/theme'

const { t } = useI18n()
const { preference, setTheme } = useTheme()

const items = computed<DropdownMenuItem[]>(() => THEME_OPTIONS.map(option => ({
  label: t(option.labelKey),
  icon: option.icon,
  type: 'checkbox',
  checked: preference.value === option.value,
  onSelect: () => setTheme(option.value),
})))
</script>

<template>
  <BaseDropdownMenu :items="items">
    <BaseButton color="neutral" variant="ghost" square :aria-label="t('theme.label')">
      <IconSun class="size-4.5 dark:hidden" />
      <IconMoon class="hidden size-4.5 dark:block" />
    </BaseButton>
  </BaseDropdownMenu>
</template>
