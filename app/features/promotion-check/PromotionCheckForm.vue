<script setup lang="ts">
import IconImageUp from '~/components/icons/IconImageUp.vue'
import IconLink from '~/components/icons/IconLink.vue'
import IconScanLine from '~/components/icons/IconScanLine.vue'
import type { PromotionCheckFormEmits, PromotionCheckFormProps, PromotionCheckLinkForm } from '~/types/promotion-check'
import { createLinkSchema } from '~/validate/promotion-check'

const props = defineProps<PromotionCheckFormProps>()
const emit = defineEmits<PromotionCheckFormEmits>()

const { t } = useI18n()

const image = ref<File | null>(null)
const linkState = reactive<PromotionCheckLinkForm>({ text: '' })
const linkSchema = computed(() => createLinkSchema(t))

const acceptAttribute = computed(() => props.accept.join(','))
const maxBytes = computed(() => props.maxUploadMb * 1024 * 1024)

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
  <BasePanel>
    <div v-if="mode === 'photo'" class="space-y-4">
      <BaseFileUpload
        v-model="image"
        :accept="acceptAttribute"
        :label="t('promotionCheck.form.imageLabel')"
        :description="t('promotionCheck.form.imageHint', { size: maxUploadMb })"
        :icon="IconImageUp"
        :disabled="loading"
      />
      <p v-if="imageError" class="text-caption text-error">
        {{ imageError }}
      </p>
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-caption text-muted">
          {{ t('promotionCheck.form.photoNote') }}
        </p>
        <BaseButton
          :label="loading ? t('promotionCheck.form.checking') : t('promotionCheck.form.submit')"
          :icon="IconScanLine"
          :loading="loading"
          :disabled="!canSubmitPhoto"
          class="justify-center sm:shrink-0"
          @click="submitPhoto"
        />
      </div>
    </div>

    <BaseForm v-else :schema="linkSchema" :state="linkState" :disabled="loading" class="space-y-4" @submit="submitLink">
      <BaseInput
        v-model="linkState.text"
        name="text"
        type="url"
        inputmode="url"
        autocomplete="off"
        :icon="IconLink"
        :label="t('promotionCheck.form.linkLabel')"
        :placeholder="t('promotionCheck.form.linkPlaceholder')"
        :help="t('promotionCheck.form.linkHint')"
        required
      />
      <div class="flex justify-end">
        <BaseButton
          type="submit"
          :label="loading ? t('promotionCheck.form.checking') : t('promotionCheck.form.submit')"
          :icon="IconScanLine"
          :loading="loading"
          class="w-full justify-center sm:w-auto"
        />
      </div>
    </BaseForm>
  </BasePanel>
</template>
