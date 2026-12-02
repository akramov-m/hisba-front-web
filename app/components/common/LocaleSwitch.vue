<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import IconLanguages from '~/components/icons/IconLanguages.vue'
import type { LocaleCode } from '~/types/common'

const { t, locale, locales, setLocale } = useI18n()

const items = computed<DropdownMenuItem[]>(() => locales.value.map(item => ({
  label: item.name ?? item.code,
  type: 'checkbox',
  checked: locale.value === item.code,
  onSelect: () => setLocale(item.code as LocaleCode),
})))
</script>

<template>
  <BaseDropdownMenu :items="items">
    <BaseButton color="neutral" variant="ghost" square :icon="IconLanguages" :aria-label="t('locale.label')" />
  </BaseDropdownMenu>
</template>
