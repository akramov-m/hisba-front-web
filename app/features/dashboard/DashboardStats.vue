<script setup lang="ts">
import { DASHBOARD_EMPTY_VALUE, DASHBOARD_STATS } from '~/constants/dashboard'

const { t } = useI18n()
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <BaseStat
      v-for="stat in DASHBOARD_STATS"
      :key="stat.labelKey"
      :label="t(stat.labelKey)"
      :value="DASHBOARD_EMPTY_VALUE"
      :hint="t(stat.hintKey)"
      :icon="stat.icon"
    />
  </div>
</template>
