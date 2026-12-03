<script setup lang="ts">
import * as uiLocales from '@nuxt/ui/locale'
import { BRAND_FAVICON, BRAND_NAME } from '~/constants/common/brand'
import type { LocaleCode } from '~/types/common'

const { locale, locales } = useI18n()

const uiLocale = computed(() => uiLocales[locale.value as LocaleCode])

useHead({
  htmlAttrs: { lang: () => locales.value.find(item => item.code === locale.value)?.language ?? locale.value },
  titleTemplate: title => (title ? `${title} · ${BRAND_NAME}` : BRAND_NAME),
  link: [{ rel: 'icon', type: 'image/svg+xml', href: BRAND_FAVICON }],
})
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
