<script setup lang="ts">
import type { BaseTextareaProps } from '~/types/base'

withDefaults(defineProps<BaseTextareaProps>(), { rows: 4 })

const model = defineModel<string>({ default: '' })
</script>

<template>
  <UFormField :name="name" :label="label" :hint="hint" :help="help" :required="required" size="lg">
    <UTextarea
      v-model="model"
      :placeholder="placeholder"
      :rows="rows"
      :maxlength="maxlength"
      :disabled="disabled"
      size="lg"
      class="w-full"
    />
  </UFormField>
</template>
