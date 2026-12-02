<script setup lang="ts">
import IconStar from '~/components/icons/IconStar.vue'

const { t } = useI18n()

useHead({ title: () => t('brands.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('brands.title')" :description="t('brands.description')" />
    <CommonComingSoon :icon="IconStar" />
  </div>
</template>
