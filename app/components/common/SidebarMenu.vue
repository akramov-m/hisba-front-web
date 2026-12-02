<script setup lang="ts">
import IconChevronDown from '~/components/icons/IconChevronDown.vue'
import { SIDEBAR_SECTION_SKELETON_ROWS } from '~/constants/common/layout'
import type { BaseDropdownMenuItem } from '~/types/base'
import type { NavLink, NavSection, SidebarMenuEmits, SidebarMenuProps } from '~/types/common'

defineProps<SidebarMenuProps>()
const emit = defineEmits<SidebarMenuEmits>()

const { t } = useI18n()
const { groups } = useNavigation()
const route = useRoute()
const toggled = ref<Record<string, boolean>>({})

watch(() => route.path, () => {
  toggled.value = {}
})

function isSection(item: NavLink | NavSection): item is NavSection {
  return 'children' in item
}

function sectionStatusText(section: NavSection) {
  if (section.status === 'error') {
    return t('sidebar.sectionError')
  }
  if (section.status === 'ready' && section.children.length === 0) {
    return t('sidebar.sectionEmpty')
  }
  return null
}

function sectionDropdownItems(section: NavSection): BaseDropdownMenuItem[] {
  const statusText = sectionStatusText(section) ?? (section.status === 'loading' ? t('sidebar.sectionLoading') : null)
  if (statusText) {
    return [{ label: statusText, disabled: true }]
  }
  return [
    { label: section.label, type: 'label' },
    ...section.children.map(child => ({
      label: child.label,
      to: child.to,
      active: child.active,
      avatar: child.imageUrl === undefined ? undefined : { src: child.imageUrl ?? undefined, alt: child.label },
    })),
  ]
}

function isOpen(section: NavSection) {
  return toggled.value[section.labelKey] ?? section.active
}

function toggle(section: NavSection) {
  toggled.value = { ...toggled.value, [section.labelKey]: !isOpen(section) }
}

const linkBase = 'group relative flex min-h-10 items-center gap-3 rounded-[10px] px-3 py-2.5 text-body outline-none focus-visible:ring-2 focus-visible:ring-primary'

function linkClass(active: boolean) {
  return active
    ? `${linkBase} bg-(--hisba-sidebar-active) font-semibold text-highlighted`
    : `${linkBase} font-medium text-toned hover:bg-(--hisba-sidebar-hover) hover:text-highlighted`
}
</script>

<template>
  <nav class="space-y-5">
    <div v-for="group in groups" :key="group.label">
      <p v-if="!collapsed" class="fade-in mb-1.5 px-3 text-overline text-muted uppercase">
        {{ group.label }}
      </p>
      <div v-else aria-hidden="true" class="mx-2 mb-3 border-t border-default" />

      <ul class="space-y-0.5">
        <li v-for="item in group.items" :key="isSection(item) ? item.labelKey : item.to">
          <BaseDropdownMenu v-if="isSection(item) && collapsed" :items="sectionDropdownItems(item)" side="right" align="start">
            <button
              type="button"
              :class="[linkClass(false), 'w-full justify-center']"
              :aria-label="item.label"
            >
              <component :is="item.icon" class="size-4.5 shrink-0 stroke-[1.8]" :class="item.active && 'text-primary'" />
            </button>
          </BaseDropdownMenu>

          <template v-else-if="isSection(item)">
            <button
              type="button"
              :class="[linkClass(false), 'w-full']"
              :aria-expanded="isOpen(item)"
              @click="toggle(item)"
            >
              <component :is="item.icon" class="size-4.5 shrink-0 stroke-[1.8]" :class="item.active && 'text-primary'" />
              <span class="fade-in min-w-0 flex-1 truncate text-left" :class="item.active && 'text-highlighted'">{{ item.label }}</span>
              <IconChevronDown class="size-4 shrink-0 text-dimmed transition-transform duration-200 motion-reduce:transition-none" :class="isOpen(item) ? '' : '-rotate-90'" />
            </button>
            <div
              class="grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none"
              :class="isOpen(item) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
              :inert="!isOpen(item)"
            >
              <ul class="ml-[1.3125rem] space-y-0.5 overflow-hidden border-l border-default pl-3">
                <li v-for="child in item.children" :key="child.to" class="first:mt-1">
                  <NuxtLink :to="child.to" :class="linkClass(child.active)" :aria-current="child.active ? 'page' : undefined" @click="emit('navigate')">
                    <BaseAvatar v-if="child.imageUrl !== undefined" :src="child.imageUrl" :alt="child.label" size="2xs" square />
                    <span class="min-w-0 truncate">{{ child.label }}</span>
                  </NuxtLink>
                </li>
                <template v-if="item.status === 'loading'">
                  <li v-for="row in SIDEBAR_SECTION_SKELETON_ROWS" :key="row" class="flex min-h-10 items-center px-3 first:mt-1">
                    <BaseSkeleton class="h-3 w-24" />
                  </li>
                </template>
                <li v-else-if="sectionStatusText(item)" class="flex min-h-10 items-center px-3 text-caption text-muted first:mt-1">
                  {{ sectionStatusText(item) }}
                </li>
              </ul>
            </div>
          </template>

          <BaseTooltip v-else :text="item.label" side="right" :disabled="!collapsed">
            <NuxtLink
              :to="item.to"
              :class="[linkClass(item.active), collapsed && 'justify-center']"
              :aria-current="item.active ? 'page' : undefined"
              :aria-label="collapsed ? item.label : undefined"
              @click="emit('navigate')"
            >
              <component :is="item.icon" class="size-4.5 shrink-0 stroke-[1.8]" :class="item.active && 'text-primary'" />
              <span v-if="!collapsed" class="fade-in min-w-0 flex-1 truncate">{{ item.label }}</span>
            </NuxtLink>
          </BaseTooltip>
        </li>
      </ul>
    </div>
  </nav>
</template>
