<script setup lang="ts">
import { DASHBOARD_PANELS } from '~/constants/dashboard'

const { t } = useI18n()
</script>

<template>
  <div class="grid grid-cols-1 gap-4 xl:grid-cols-3">
    <BasePanel
      v-for="panel in DASHBOARD_PANELS"
      :key="panel.titleKey"
      :class="panel.wide && 'xl:col-span-2'"
      :title="t(panel.titleKey)"
      :description="t(panel.descriptionKey)"
    >
      <BaseEmptyState
        :icon="panel.icon"
        :title="t('dashboard.empty.title')"
        :description="t('dashboard.empty.description')"
      />
    </BasePanel>
  </div>
</template>
