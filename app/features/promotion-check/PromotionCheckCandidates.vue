<script setup lang="ts">
import type { PromotionCheckCandidatesEmits, PromotionCheckCandidatesProps } from '~/types/promotion-check'

defineProps<PromotionCheckCandidatesProps>()
const emit = defineEmits<PromotionCheckCandidatesEmits>()

const { t } = useI18n()
const { formatPercent } = useNumberFormat()

const selectedId = ref<string | null>(null)

function select(productId: string) {
  selectedId.value = productId
  emit('select', productId)
}
</script>

<template>
  <BasePanel :title="t('promotionCheck.candidates.title')" :description="t('promotionCheck.candidates.description')">
    <ul class="-my-3 divide-y divide-default">
      <li v-for="candidate in candidates" :key="candidate.product.id" class="flex flex-col gap-3 py-3 sm:flex-row sm:items-center">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <BaseAvatar :src="candidate.product.imageUrl" :alt="candidate.product.name" size="xl" square />
          <div class="min-w-0">
            <p class="truncate text-body font-medium text-highlighted">
              {{ candidate.product.name }}
            </p>
            <p class="truncate text-caption text-muted">
              {{ [candidate.product.siteName ?? candidate.product.siteCode, candidate.product.brand, candidate.product.model].filter(Boolean).join(' · ') }}
            </p>
          </div>
        </div>
        <div class="flex items-center justify-between gap-3 sm:justify-end">
          <BaseBadge :label="t('promotionCheck.candidates.score', { value: formatPercent(candidate.score * 100) ?? '' })" variant="outline" />
          <BaseButton
            :label="t('promotionCheck.candidates.select')"
            variant="soft"
            :loading="loading && selectedId === candidate.product.id"
            :disabled="loading"
            @click="select(candidate.product.id)"
          />
        </div>
      </li>
    </ul>
  </BasePanel>
</template>
