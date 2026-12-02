<script setup lang="ts">
import IconImageUp from '~/components/icons/IconImageUp.vue'
import IconX from '~/components/icons/IconX.vue'
import { BYTES_PER_KILOBYTE, BYTES_PER_MEGABYTE } from '~/constants/common/upload'
import type { BaseFileUploadProps } from '~/types/base'

withDefaults(defineProps<BaseFileUploadProps>(), {
  disabled: false,
})

const model = defineModel<File | null>({ default: null })

const { t, locale } = useI18n()

const previewUrl = ref<string | null>(null)

function releasePreview() {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }
}

watch(model, (file) => {
  releasePreview()
  previewUrl.value = import.meta.client && file?.type.startsWith('image/') ? URL.createObjectURL(file) : null
}, { immediate: true })

onBeforeUnmount(releasePreview)

const fileSize = computed(() => {
  const size = model.value?.size ?? 0
  const inMegabytes = size >= BYTES_PER_MEGABYTE
  return new Intl.NumberFormat(locale.value, {
    style: 'unit',
    unit: inMegabytes ? 'megabyte' : 'kilobyte',
    maximumFractionDigits: 1,
  }).format(size / (inMegabytes ? BYTES_PER_MEGABYTE : BYTES_PER_KILOBYTE))
})
</script>

<template>
  <UFileUpload
    v-model="model"
    :accept="accept"
    :label="label"
    :description="description"
    :icon="icon"
    :disabled="disabled"
    layout="list"
    position="inside"
    class="w-full"
    :ui="{
      base: ['h-72 sm:h-80', model ? 'overflow-hidden p-0' : ''],
      files: 'size-full',
    }"
  >
    <template #files="{ removeFile }">
      <div class="relative size-full bg-elevated/60">
        <img
          v-if="previewUrl"
          :src="previewUrl"
          :alt="model?.name ?? ''"
          class="size-full object-contain p-3"
        >
        <div class="glass absolute inset-x-0 bottom-0 flex items-center gap-3 border-t border-default px-3 py-2">
          <div class="min-w-0 flex-1 text-left">
            <p class="truncate text-body font-medium text-highlighted">
              {{ model?.name }}
            </p>
            <p class="text-caption text-muted tabular-nums">
              {{ fileSize }}
            </p>
          </div>
          <UButton
            :icon="IconImageUp"
            :aria-label="t('base.changeFile')"
            color="neutral"
            variant="ghost"
            square
            class="size-10 justify-center"
            :disabled="disabled"
          />
          <UButton
            :icon="IconX"
            :aria-label="t('base.removeFile')"
            color="neutral"
            variant="ghost"
            square
            class="size-10 justify-center"
            :disabled="disabled"
            @click.stop="removeFile()"
          />
        </div>
      </div>
    </template>
  </UFileUpload>
</template>
