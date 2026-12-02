<script setup lang="ts">
import { BRAND_ICON, BRAND_WORDMARK_DARK, BRAND_WORDMARK_LIGHT } from '~/constants/common/brand'
import type { BrandProps } from '~/types/common'

defineProps<BrandProps>()
</script>

<template>
  <span class="flex min-w-0 items-center gap-2.5">
    <span class="relative size-8 shrink-0 overflow-hidden rounded-[9px] shadow-xs ring-1 ring-default">
      <img :src="BRAND_ICON" alt="" width="32" height="32" class="size-full object-cover">
    </span>
    <span v-if="!iconOnly" class="fade-in flex h-7 min-w-0 items-center">
      <img :src="BRAND_WORDMARK_LIGHT" alt="" height="28" class="h-full w-auto object-contain dark:hidden">
      <img :src="BRAND_WORDMARK_DARK" alt="" height="28" class="hidden h-full w-auto object-contain dark:block">
    </span>
  </span>
</template>
