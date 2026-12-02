<script setup lang="ts">
import IconImageUp from '~/components/icons/IconImageUp.vue'
import IconLink from '~/components/icons/IconLink.vue'
import IconScanLine from '~/components/icons/IconScanLine.vue'
import { BYTES_PER_MEGABYTE } from '~/constants/common/upload'
import type { PromotionCheckFormEmits, PromotionCheckFormProps, PromotionCheckLinkForm } from '~/types/promotion-check'
import { createLinkSchema } from '~/validate/promotion-check'

const props = defineProps<PromotionCheckFormProps>()
const emit = defineEmits<PromotionCheckFormEmits>()

const { t } = useI18n()

const image = ref<File | null>(null)
const linkState = reactive<PromotionCheckLinkForm>({ text: '' })
const linkSchema = computed(() => createLinkSchema(t))

const acceptAttribute = computed(() => props.accept.join(','))
const maxBytes = computed(() => props.maxUploadMb * BYTES_PER_MEGABYTE)

const imageError = computed(() => {
  if (!image.value) {
    return null
  }
  if (!props.accept.includes(image.value.type)) {
    return t('promotionCheck.form.imageType')
  }
  if (image.value.size > maxBytes.value) {
    return t('promotionCheck.form.imageSize', { size: props.maxUploadMb })
  }
  return null
})

const canSubmitPhoto = computed(() => Boolean(image.value) && !imageError.value)
const submitLabel = computed(() => (props.loading ? t('promotionCheck.form.checking') : t('promotionCheck.form.submit')))

const title = computed(() => (props.mode === 'photo' ? t('promotionCheck.form.photoTitle') : t('promotionCheck.form.linkTitle')))
const description = computed(() => (props.mode === 'photo'
  ? t('promotionCheck.form.imageHint', { size: props.maxUploadMb })
  : t('promotionCheck.form.linkHint')))

function submitPhoto() {
  if (image.value && canSubmitPhoto.value) {
    emit('photo', image.value)
  }
}

function submitLink(data: PromotionCheckLinkForm) {
  emit('link', data.text)
}
</script>

<template>
  <BasePanel :title="title" :description="description">
    <div v-if="mode === 'photo'" class="flex h-full flex-col gap-4">
      <BaseFileUpload
        v-model="image"
        :accept="acceptAttribute"
        :label="t('promotionCheck.form.imageLabel')"
        :description="t('promotionCheck.form.imageDrop')"
        :icon="IconImageUp"
        :disabled="loading"
      />
      <div class="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="min-w-0 text-caption" :class="imageError ? 'text-error' : 'text-muted'">
          {{ imageError ?? t('promotionCheck.form.photoNote') }}
        </p>
        <BaseButton
          :label="submitLabel"
          :icon="IconScanLine"
          :loading="loading"
          :disabled="!canSubmitPhoto"
          class="justify-center sm:shrink-0"
          @click="submitPhoto"
        />
      </div>
    </div>

    <BaseForm v-else :schema="linkSchema" :state="linkState" :disabled="loading" class="flex h-full flex-col gap-4" @submit="submitLink">
      <BaseInput
        v-model="linkState.text"
        name="text"
        type="url"
        inputmode="url"
        autocomplete="off"
        :icon="IconLink"
        :label="t('promotionCheck.form.linkLabel')"
        :placeholder="t('promotionCheck.form.linkPlaceholder')"
        required
      />
      <div class="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="min-w-0 text-caption text-muted">
          {{ t('promotionCheck.form.linkNote') }}
        </p>
        <BaseButton
          type="submit"
          :label="submitLabel"
          :icon="IconScanLine"
          :loading="loading"
          class="justify-center sm:shrink-0"
        />
      </div>
    </BaseForm>
  </BasePanel>
</template>
