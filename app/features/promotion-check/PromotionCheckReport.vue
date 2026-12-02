<script setup lang="ts">
import IconPencil from '~/components/icons/IconPencil.vue'
import IconTriangleAlert from '~/components/icons/IconTriangleAlert.vue'
import PromotionCheckAnalysis from '~/features/promotion-check/PromotionCheckAnalysis.vue'
import PromotionCheckCandidates from '~/features/promotion-check/PromotionCheckCandidates.vue'
import PromotionCheckClaimForm from '~/features/promotion-check/PromotionCheckClaimForm.vue'
import PromotionCheckHistory from '~/features/promotion-check/PromotionCheckHistory.vue'
import PromotionCheckProduct from '~/features/promotion-check/PromotionCheckProduct.vue'
import PromotionCheckRules from '~/features/promotion-check/PromotionCheckRules.vue'
import PromotionCheckVerdict from '~/features/promotion-check/PromotionCheckVerdict.vue'
import type { CheckManualRequest } from '~/types/check'
import type { PromotionCheckClaimFormState, PromotionCheckReportEmits, PromotionCheckReportProps } from '~/types/promotion-check'

const props = defineProps<PromotionCheckReportProps>()
const emit = defineEmits<PromotionCheckReportEmits>()

const { t } = useI18n()

const editing = ref(false)

watch(() => props.report.id, () => {
  editing.value = false
})

const claim = computed(() => props.report.claim)
const canCorrect = computed(() => claim.value.source !== 'code')
const showClaimForm = computed(() => canCorrect.value && (props.report.needsReview || editing.value))
const showCandidates = computed(() => props.report.verdict === 'ambiguous_product' && props.report.candidates.length > 0)

function productReference(): CheckManualRequest {
  const product = props.report.product
  if (product) {
    return { productId: product.id }
  }
  return {
    siteCode: claim.value.siteCode,
    brand: claim.value.brand,
    model: claim.value.model,
    productName: claim.value.productName,
  }
}

function orNull(value: string): string | null {
  return value === '' ? null : value
}

function selectCandidate(productId: string) {
  emit('manual', {
    productId,
    oldPrice: claim.value.oldPrice,
    newPrice: claim.value.newPrice,
    discountPercent: claim.value.discountPercent,
    currency: claim.value.currency,
  })
}

function correctPrices(prices: PromotionCheckClaimFormState) {
  emit('manual', {
    ...productReference(),
    oldPrice: orNull(prices.oldPrice),
    newPrice: orNull(prices.newPrice),
    discountPercent: orNull(prices.discountPercent),
    currency: claim.value.currency,
  })
}
</script>

<template>
  <div class="space-y-4 transition-opacity ease-smooth" :class="loading && 'opacity-60'">
    <PromotionCheckVerdict :report="report" />

    <BaseAlert
      v-if="report.needsReview"
      :icon="IconTriangleAlert"
      color="warning"
      :title="t('promotionCheck.review.title')"
      :description="t('promotionCheck.review.description')"
    />

    <PromotionCheckCandidates v-if="showCandidates" :candidates="report.candidates" :loading="loading" @select="selectCandidate" />

    <PromotionCheckClaimForm
      v-if="showClaimForm"
      :key="report.id"
      :claim="claim"
      :loading="loading"
      :cancelable="!report.needsReview"
      @submit="correctPrices"
      @cancel="editing = false"
    />
    <div v-else-if="canCorrect" class="flex justify-end">
      <BaseButton :label="t('promotionCheck.claim.edit')" :icon="IconPencil" color="neutral" variant="outline" :disabled="loading" @click="editing = true" />
    </div>

    <PromotionCheckAnalysis v-if="report.analysis" :analysis="report.analysis" :currency="claim.currency" />

    <div class="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <PromotionCheckHistory
        v-if="report.product"
        class="xl:col-span-2"
        :history="report.history"
        :analysis="report.analysis"
        :currency="claim.currency"
      />
      <PromotionCheckProduct v-if="report.product" :product="report.product" />
    </div>

    <PromotionCheckRules v-if="report.rules.length" :rules="report.rules" />
  </div>
</template>
