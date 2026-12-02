<script setup lang="ts">
import { MARKETPLACES_PATH } from '~/constants/common/menu'
import { useSiteQuery } from '~/rest/query/site/site.query'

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
const { collapsed, mobileOpen } = useSidebar()
const route = useRoute()

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
</script>

<template>
  <div class="flex min-h-dvh bg-(--hisba-page)">
    <aside
      class="sticky top-0 hidden h-dvh shrink-0 border-r border-default bg-(--hisba-sidebar) transition-[width] duration-300 ease-smooth lg:block motion-reduce:transition-none"
      :class="collapsed ? 'w-18' : 'w-64'"
    >
      <CommonSidebar :collapsed="collapsed" />
    </aside>

    <BaseDrawer v-model:open="mobileOpen" :title="t('sidebar.navigation')">
      <CommonSidebar mobile @navigate="mobileOpen = false" />
    </BaseDrawer>

    <div class="flex min-w-0 flex-1 flex-col">
      <CommonHeader />
      <main class="mx-auto w-full max-w-[96rem] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <slot />
      </main>
    </div>
  </div>
</template>
