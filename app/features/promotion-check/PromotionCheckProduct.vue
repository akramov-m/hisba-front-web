<script setup lang="ts">
import IconExternalLink from '~/components/icons/IconExternalLink.vue'
import type { PromotionCheckProductProps } from '~/types/promotion-check'

const props = defineProps<PromotionCheckProductProps>()

const { t } = useI18n()

const details = computed(() => [
  { label: t('promotionCheck.product.site'), value: props.product.siteName ?? props.product.siteCode },
  { label: t('promotionCheck.product.brand'), value: props.product.brand },
  { label: t('promotionCheck.product.model'), value: props.product.model },
  { label: t('promotionCheck.product.category'), value: props.product.category },
].filter(item => Boolean(item.value)))
</script>

<template>
  <BasePanel :title="t('promotionCheck.product.title')">
    <div class="flex items-start gap-4">
      <BaseAvatar :src="product.imageUrl" :alt="product.name" size="3xl" square />
      <div class="min-w-0 flex-1 space-y-3">
        <p class="text-h3 text-highlighted">
          {{ product.name }}
        </p>
        <dl class="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          <div v-for="item in details" :key="item.label" class="min-w-0">
            <dt class="text-caption text-muted">
              {{ item.label }}
            </dt>
            <dd class="truncate text-body text-highlighted">
              {{ item.value }}
            </dd>
          </div>
        </dl>
        <a
          v-if="product.url"
          :href="product.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-10 items-center gap-1.5 text-body font-medium text-primary hover:underline"
        >
          {{ t('promotionCheck.product.open') }}
          <IconExternalLink class="size-4" />
        </a>
      </div>
    </div>
  </BasePanel>
</template>
