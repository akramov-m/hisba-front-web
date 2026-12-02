<script setup lang="ts">
import { BRAND_NAME } from '~/constants/common/brand'
import type { SidebarEmits, SidebarProps } from '~/types/common'

const props = defineProps<SidebarProps>()
const emit = defineEmits<SidebarEmits>()

const { t } = useI18n()
const { home } = useNavigation()

const compact = computed(() => props.collapsed && !props.mobile)
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="flex h-14 shrink-0 items-center border-b border-default" :class="compact ? 'justify-center px-3' : 'px-5'">
      <NuxtLink :to="home" class="flex min-w-0 items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary" :aria-label="BRAND_NAME" @click="emit('navigate')">
        <CommonBrand :icon-only="compact" />
      </NuxtLink>
    </div>

    <div class="flex-1 overflow-y-auto py-5" :class="compact ? 'px-3' : 'px-4'">
      <CommonSidebarMenu :collapsed="compact" @navigate="emit('navigate')" />
    </div>

    <div class="shrink-0 border-t border-default p-3">
      <div class="flex items-center gap-2.5 rounded-lg px-2.5 py-2" :class="compact && 'justify-center px-0'">
        <span class="relative flex size-2 shrink-0">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
          <span class="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        <span v-if="!compact" class="fade-in truncate text-caption text-muted">{{ t('sidebar.version', { version: 'v1' }) }}</span>
      </div>
    </div>
  </div>
</template>
