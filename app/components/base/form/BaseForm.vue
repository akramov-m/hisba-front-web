<script setup lang="ts" generic="S extends FormSchema">
import type { FormSchema, FormSubmitEvent, InferOutput } from '@nuxt/ui'
import type { BaseFormProps } from '~/types/base'

defineProps<BaseFormProps<S>>()

const emit = defineEmits<{
  submit: [data: InferOutput<S>]
}>()

function onSubmit(event: FormSubmitEvent<InferOutput<S>>) {
  emit('submit', event.data)
}
</script>

<template>
  <UForm :schema="schema" :state="state" :disabled="disabled" :loading-auto="false" @submit="onSubmit">
    <slot />
  </UForm>
</template>
