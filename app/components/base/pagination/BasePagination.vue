<script setup lang="ts">
import type { BasePaginationProps } from '~/types/base'

defineProps<BasePaginationProps>()

const page = defineModel<number>('page', { required: true })
</script>

<template>
  <UPagination
    v-model:page="page"
    :total="total"
    :items-per-page="pageSize"
    :sibling-count="1"
    show-edges
    color="neutral"
    variant="ghost"
    active-color="primary"
    active-variant="soft"
    :ui="{ list: 'gap-1', item: 'min-w-10 h-10 justify-center tabular-nums', first: 'size-10', prev: 'size-10', next: 'size-10', last: 'size-10' }"
  />
</template>
