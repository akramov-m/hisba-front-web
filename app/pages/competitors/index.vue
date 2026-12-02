<script setup lang="ts">
import IconTarget from '~/components/icons/IconTarget.vue'

const { t } = useI18n()

useHead({ title: () => t('competitors.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('competitors.title')" :description="t('competitors.description')" />
    <CommonComingSoon :icon="IconTarget" />
  </div>
</template>
