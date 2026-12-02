<script setup lang="ts">
import DashboardPanels from '~/features/dashboard/DashboardPanels.vue'
import DashboardStats from '~/features/dashboard/DashboardStats.vue'

const { t } = useI18n()

useHead({ title: () => t('dashboard.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('dashboard.title')" :description="t('dashboard.description')" />
    <DashboardStats />
    <DashboardPanels />
  </div>
</template>
