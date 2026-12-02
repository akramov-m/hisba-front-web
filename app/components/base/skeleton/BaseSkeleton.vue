<script setup lang="ts">
import type { BaseSkeletonProps } from '~/types/base'

defineProps<BaseSkeletonProps>()
</script>

<template>
  <USkeleton :class="rounded ? 'rounded-full' : 'rounded-md'" />
</template>
