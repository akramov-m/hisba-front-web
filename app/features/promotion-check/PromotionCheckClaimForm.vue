<script setup lang="ts">
import type { PromotionCheckClaimFormEmits, PromotionCheckClaimFormProps, PromotionCheckClaimFormState } from '~/types/promotion-check'
import { createClaimSchema } from '~/validate/promotion-check'

const props = defineProps<PromotionCheckClaimFormProps>()
const emit = defineEmits<PromotionCheckClaimFormEmits>()

const { t } = useI18n()

const state = reactive<PromotionCheckClaimFormState>({
  oldPrice: props.claim.oldPrice ?? '',
  newPrice: props.claim.newPrice ?? '',
  discountPercent: props.claim.discountPercent ?? '',
})

const schema = computed(() => createClaimSchema(t))

const productLine = computed(() => [props.claim.storeName, props.claim.brand, props.claim.model, props.claim.productName].filter(Boolean).join(' · '))

function submit(data: PromotionCheckClaimFormState) {
  emit('submit', data)
}
</script>

<template>
  <BasePanel :title="t('promotionCheck.claim.title')" :description="productLine || t('promotionCheck.claim.description')">
    <BaseForm :schema="schema" :state="state" :disabled="loading" class="space-y-4" @submit="submit">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <BaseInput v-model="state.oldPrice" name="oldPrice" inputmode="decimal" :label="t('promotionCheck.claim.oldPrice')" :hint="claim.currency" />
        <BaseInput v-model="state.newPrice" name="newPrice" inputmode="decimal" :label="t('promotionCheck.claim.newPrice')" :hint="claim.currency" required />
        <BaseInput v-model="state.discountPercent" name="discountPercent" inputmode="decimal" :label="t('promotionCheck.claim.discountPercent')" hint="%" />
      </div>
      <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <BaseButton v-if="cancelable" :label="t('promotionCheck.claim.cancel')" color="neutral" variant="ghost" :disabled="loading" class="justify-center" @click="emit('cancel')" />
        <BaseButton type="submit" :label="t('promotionCheck.claim.submit')" :loading="loading" class="justify-center" />
      </div>
    </BaseForm>
  </BasePanel>
</template>
