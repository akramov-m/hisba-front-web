<script setup lang="ts" generic="T extends object">
import type { TableColumn, TableRow } from '@nuxt/ui'
import { h } from 'vue'
import { TABLE_DEFAULT_HEIGHT, TABLE_DEFAULT_SKELETON_ROWS, TABLE_VISIBLE_FROM_CLASS } from '~/constants/common/table'
import type { BaseTableEmits, BaseTableProps } from '~/types/base'

const props = withDefaults(defineProps<BaseTableProps<T>>(), {
  loading: false,
  dimmed: false,
  skeletonRows: TABLE_DEFAULT_SKELETON_ROWS,
  height: TABLE_DEFAULT_HEIGHT,
  selectable: false,
})
const emit = defineEmits<BaseTableEmits<T>>()

function onSelect(_event: Event, row: TableRow<T>) {
  emit('select', row.original)
}

const ALIGN_CLASS = { left: 'text-left', right: 'text-right' } as const

const tableColumns = computed<TableColumn<T>[]>(() => props.columns.map((column) => {
  const cellClass = [
    ALIGN_CLASS[column.align ?? 'left'],
    column.visibleFrom ? TABLE_VISIBLE_FROM_CLASS[column.visibleFrom] : '',
    column.class,
  ].filter(Boolean).join(' ')
  return {
    id: column.key,
    accessorKey: column.key,
    header: column.hideLabel ? () => h('span', { class: 'sr-only' }, column.label) : column.label,
    meta: {
      class: {
        th: cellClass,
        td: cellClass,
      },
    },
  }
}))

const tableUi = {
  root: 'h-full overflow-x-hidden overflow-y-auto overscroll-contain',
  base: 'w-full table-fixed border-separate border-spacing-0',
  thead: 'bg-elevated',
  th: 'h-10 bg-elevated border-b border-default px-3 py-2 truncate text-overline font-medium text-muted uppercase first:ps-4 last:pe-4',
  tbody: 'transition-opacity ease-smooth',
  tr: 'hover:bg-elevated/50 data-[selectable=true]:cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
  td: 'min-w-0 overflow-hidden border-b border-default px-3 py-3 text-body text-toned first:ps-4 last:pe-4 [tr:last-child>&]:border-b-0',
  loading: 'p-0',
  empty: 'p-0',
}
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-default" :class="dimmed && '[&_tbody]:opacity-60'" :style="{ height }">
    <UTable
      :data="loading ? [] : data"
      :columns="tableColumns"
      :loading="loading"
      :ui="tableUi"
      sticky="header"
      :on-select="selectable ? onSelect : undefined"
      :aria-label="label"
    >
      <template v-for="column in columns" :key="column.key" #[`${column.key}-cell`]="cellProps">
        <slot :name="`${column.key}-cell`" v-bind="cellProps" />
      </template>

      <template #loading>
        <div class="divide-y divide-default" aria-hidden="true">
          <div v-for="index in skeletonRows" :key="index" class="flex items-center gap-4 px-4 py-3.5">
            <BaseSkeleton class="size-9 shrink-0 rounded-full" />
            <BaseSkeleton class="h-4 w-1/4" />
            <BaseSkeleton class="hidden h-4 w-1/4 sm:block" />
            <BaseSkeleton class="ms-auto h-5 w-16" />
          </div>
        </div>
      </template>

      <template #empty>
        <slot name="empty" />
      </template>
    </UTable>
  </div>
</template>
