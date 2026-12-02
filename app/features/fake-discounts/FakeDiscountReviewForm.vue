<script setup lang="ts">
import IconCheck from '~/components/icons/IconCheck.vue'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconSend from '~/components/icons/IconSend.vue'
import IconShieldCheck from '~/components/icons/IconShieldCheck.vue'
import {
  FAKE_DISCOUNT_REVIEW_ERROR_KEYS,
  FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH,
  FAKE_DISCOUNT_WARNING_ERROR_KEYS,
} from '~/constants/fake-discounts'
import { useFakeDiscountQuery } from '~/rest/query/fake-discount/fake-discount.query'
import type { FakeDiscountReviewFormEmits, FakeDiscountReviewFormProps, FakeDiscountReviewFormState } from '~/types/fake-discounts'
import { createFakeDiscountReviewSchema } from '~/validate/fake-discounts'

const props = defineProps<FakeDiscountReviewFormProps>()
const emit = defineEmits<FakeDiscountReviewFormEmits>()
const pending = defineModel<boolean>('pending', { default: false })
const dirty = defineModel<boolean>('dirty', { default: false })

const { t } = useI18n()
const { apiErrorMessageByStatus } = useApiError()
const { useReviewFakeDiscountMutation, useSendFakeDiscountWarningMutation } = useFakeDiscountQuery()
const review = useReviewFakeDiscountMutation()
const warning = useSendFakeDiscountWarningMutation()

const state = reactive<FakeDiscountReviewFormState>({ note: '' })
const schema = computed(() => createFakeDiscountReviewSchema(t))
const isDirty = computed(() => Boolean(state.note.trim()))
const isPending = computed(() => review.isPending.value || warning.isPending.value)

const reviewError = computed(() => (review.isError.value
  ? apiErrorMessageByStatus(review.error.value, FAKE_DISCOUNT_REVIEW_ERROR_KEYS)
  : null))
const warningError = computed(() => (warning.isError.value
  ? apiErrorMessageByStatus(warning.error.value, FAKE_DISCOUNT_WARNING_ERROR_KEYS)
  : null))

useModalFormSync({ pending, dirty, isPending, isDirty })

const confirmOpen = ref(false)
const warningSent = ref(false)

function askToSendWarning() {
  if (isPending.value || warningSent.value) {
    return
  }
  review.reset()
  warning.reset()
  confirmOpen.value = true
}

function sendWarning(done: () => void) {
  if (warning.isPending.value || warningSent.value) {
    return
  }
  warning.mutate(props.id, {
    onSuccess: (response) => {
      warningSent.value = true
      done()
      emit('warned', response)
    },
  })
}

function submit(data: FakeDiscountReviewFormState) {
  review.mutate(
    { id: props.id, body: { note: data.note || undefined } },
    { onSuccess: () => emit('success') },
  )
}
</script>

<template>
  <div>
    <BaseForm :schema="schema" :state="state" :disabled="isPending" class="space-y-4" @submit="submit">
      <h3 class="text-overline text-muted uppercase">
        {{ t('fakeDiscounts.review.title') }}
      </h3>
      <BaseAlert v-if="reviewError" :icon="IconCircleX" color="error" :title="reviewError" />
      <BaseTextarea
        v-model="state.note"
        name="note"
        :label="t('fakeDiscounts.review.noteLabel')"
        :placeholder="t('fakeDiscounts.review.notePlaceholder')"
        :help="t('fakeDiscounts.review.noteHelp')"
        :maxlength="FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH"
        :rows="3"
      />
      <div class="flex flex-col-reverse justify-end gap-2 sm:flex-row">
        <BaseButton
          :label="t('common.cancel')"
          color="neutral"
          variant="outline"
          :disabled="isPending"
          @click="emit('cancel')"
        />
        <BaseButton
          :icon="warningSent ? IconCheck : IconSend"
          :label="warningSent ? t('fakeDiscounts.warning.sent') : t('fakeDiscounts.warning.send')"
          :color="warningSent ? 'success' : 'primary'"
          variant="soft"
          :disabled="isPending || warningSent"
          @click="askToSendWarning"
        />
        <BaseButton
          type="submit"
          :icon="IconShieldCheck"
          :label="t('fakeDiscounts.review.submit')"
          :loading="review.isPending.value"
          :disabled="warning.isPending.value"
        />
      </div>
    </BaseForm>

    <BaseModalCenter
      v-model:open="confirmOpen"
      :title="t('fakeDiscounts.warning.confirmTitle')"
      size="sm"
      :dismissible="!warning.isPending.value"
    >
      <template #default="{ close, done }">
        <div class="space-y-4">
          <p class="text-body text-toned">
            {{ t('fakeDiscounts.warning.confirmText') }}
          </p>
          <BaseAlert v-if="warningError" :icon="IconCircleX" color="error" :title="warningError" />
          <div class="flex flex-col-reverse justify-end gap-2 sm:flex-row">
            <BaseButton
              :label="t('common.cancel')"
              color="neutral"
              variant="outline"
              :disabled="warning.isPending.value"
              @click="close"
            />
            <BaseButton
              :icon="IconSend"
              :label="t('fakeDiscounts.warning.confirmSubmit')"
              :loading="warning.isPending.value"
              @click="sendWarning(done)"
            />
          </div>
        </div>
      </template>
    </BaseModalCenter>
  </div>
</template>
