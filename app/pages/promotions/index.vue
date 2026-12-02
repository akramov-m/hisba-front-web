<script setup lang="ts">
import IconTag from '~/components/icons/IconTag.vue'

const { t } = useI18n()

useHead({ title: () => t('promotions.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('promotions.title')" :description="t('promotions.description')" />
    <CommonComingSoon :icon="IconTag" />
  </div>
</template>
