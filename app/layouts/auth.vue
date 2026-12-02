<script setup lang="ts">
import IconArrowLeft from '~/components/icons/IconArrowLeft.vue'
import { HOME_PATH } from '~/constants/common/layout'

const { t } = useI18n()
</script>

<template>
  <div class="app-scroll flex flex-col bg-(--hisba-page)">
    <header class="flex h-14 shrink-0 items-center justify-between gap-3 px-4 sm:px-6">
      <NuxtLink :to="HOME_PATH" aria-label="Hisba" class="rounded-lg">
        <CommonBrand />
      </NuxtLink>
      <div class="flex items-center gap-1">
        <CommonLocaleSwitch />
        <CommonThemeToggle />
      </div>
    </header>

    <main class="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6">
      <div class="w-full max-w-md">
        <slot />
      </div>
      <BaseButton
        :to="HOME_PATH"
        :icon="IconArrowLeft"
        :label="t('auth.continueAsGuest')"
        color="neutral"
        variant="ghost"
        class="mt-6"
      />
    </main>
  </div>
</template>
