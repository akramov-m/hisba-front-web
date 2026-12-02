<script setup lang="ts">
import type { AxiosError } from 'axios'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconScanLine from '~/components/icons/IconScanLine.vue'
import {
  PROMOTION_CHECK_DEFAULT_ACCEPT,
  PROMOTION_CHECK_DEFAULT_MAX_UPLOAD_MB,
  PROMOTION_CHECK_DEFAULT_MODE,
  PROMOTION_CHECK_ERRORS,
  PROMOTION_CHECK_MODES,
} from '~/constants/promotion-check'
import PromotionCheckForm from '~/features/promotion-check/PromotionCheckForm.vue'
import PromotionCheckReport from '~/features/promotion-check/PromotionCheckReport.vue'
import { useCheckQuery } from '~/rest/query/check/check.query'
import type { BaseTabItem } from '~/types/base'
import type { CheckApiError, CheckErrorCode, CheckManualRequest, CheckReport } from '~/types/check'
import type { PromotionCheckMode } from '~/types/promotion-check'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { useCheckMetaQuery, useCheckPhotoMutation, useCheckCodeMutation, useCheckManualMutation } = useCheckQuery()

const meta = useCheckMetaQuery()
const photoCheck = useCheckPhotoMutation()
const codeCheck = useCheckCodeMutation()
const manualCheck = useCheckManualMutation()

const report = ref<CheckReport | null>(null)
const lastError = ref<AxiosError<CheckApiError> | null>(null)

const mode = computed<PromotionCheckMode>({
  get: () => PROMOTION_CHECK_MODES.find(item => item.value === route.query.mode)?.value ?? PROMOTION_CHECK_DEFAULT_MODE,
  set: value => router.replace({ query: { ...route.query, mode: value === PROMOTION_CHECK_DEFAULT_MODE ? undefined : value } }),
})

const modeItems = computed<BaseTabItem<PromotionCheckMode>[]>(() => PROMOTION_CHECK_MODES.map(item => ({
  value: item.value,
  label: t(item.labelKey),
  icon: item.icon,
})))

const accept = computed(() => meta.data.value?.acceptedImageTypes ?? PROMOTION_CHECK_DEFAULT_ACCEPT)
const maxUploadMb = computed(() => meta.data.value?.maxUploadMb ?? PROMOTION_CHECK_DEFAULT_MAX_UPLOAD_MB)

const formLoading = computed(() => photoCheck.isPending.value || codeCheck.isPending.value)
const reportLoading = computed(() => manualCheck.isPending.value)

function isKnownError(code: string): code is CheckErrorCode {
  return code in PROMOTION_CHECK_ERRORS
}

const errorMessage = computed(() => {
  const data = lastError.value?.response?.data
  if (!lastError.value) {
    return null
  }
  if (data?.error && isKnownError(data.error)) {
    return t(PROMOTION_CHECK_ERRORS[data.error].messageKey)
  }
  return data?.detail ?? t('errors.network')
})

async function run(request: () => Promise<CheckReport>) {
  lastError.value = null
  try {
    report.value = await request()
  }
  catch (error) {
    lastError.value = error as AxiosError<CheckApiError>
  }
}

function checkPhoto(image: File) {
  run(() => photoCheck.mutateAsync(image))
}

function checkLink(text: string) {
  run(() => codeCheck.mutateAsync({ text }))
}

function checkManual(request: CheckManualRequest) {
  run(() => manualCheck.mutateAsync(request))
}

useHead({ title: () => t('promotionCheck.title') })
</script>

<template>
  <div class="space-y-6">
    <BasePageTitle :title="t('promotionCheck.title')" :description="t('promotionCheck.description')" />

    <div class="space-y-4">
      <BaseTabs v-model="mode" :items="modeItems" :label="t('promotionCheck.modes.label')" />
      <PromotionCheckForm
        :mode="mode"
        :loading="formLoading"
        :accept="accept"
        :max-upload-mb="maxUploadMb"
        @photo="checkPhoto"
        @link="checkLink"
      />
    </div>

    <BaseAlert
      v-if="errorMessage"
      :icon="IconCircleX"
      color="error"
      :title="t('promotionCheck.errors.title')"
      :description="errorMessage"
    />

    <div v-if="formLoading && !report" class="space-y-4">
      <BaseSkeleton class="h-36 w-full" />
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        <BaseSkeleton v-for="index in 5" :key="index" class="h-32" />
      </div>
    </div>

    <PromotionCheckReport
      v-else-if="report"
      :report="report"
      :loading="reportLoading || formLoading"
      @manual="checkManual"
    />

    <BaseEmptyState
      v-else-if="!errorMessage"
      :icon="IconScanLine"
      :title="t('promotionCheck.empty.title')"
      :description="t('promotionCheck.empty.description')"
    />
  </div>
</template>
