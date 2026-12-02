<script setup lang="ts">
import IconTrendingUp from '~/components/icons/IconTrendingUp.vue'

const { t } = useI18n()

useHead({ title: () => t('priceHistory.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('priceHistory.title')" :description="t('priceHistory.description')" />
    <CommonComingSoon :icon="IconTrendingUp" />
  </div>
</template>
