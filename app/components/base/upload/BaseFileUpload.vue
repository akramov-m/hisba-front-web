<script setup lang="ts">
import type { BaseFileUploadProps } from '~/types/base'

withDefaults(defineProps<BaseFileUploadProps>(), {
  disabled: false,
})

const model = defineModel<File | null>({ default: null })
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
    class="min-h-48 w-full"
  />
</template>
