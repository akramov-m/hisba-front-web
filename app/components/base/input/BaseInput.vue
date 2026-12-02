<script setup lang="ts">
import type { BaseInputProps } from '~/types/base'

withDefaults(defineProps<BaseInputProps>(), {
  type: 'text',
  size: 'lg',
})

const model = defineModel<string>({ default: '' })
</script>

<template>
  <UFormField :name="name" :label="label" :hint="hint" :help="help" :required="required" :size="size">
    <UInput
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      :icon="icon"
      :inputmode="inputmode"
      :autocomplete="autocomplete"
      :disabled="disabled"
      :size="size"
      class="w-full"
      :ui="{ base: 'tabular-nums' }"
    >
      <template v-if="$slots.trailing" #trailing>
        <slot name="trailing" />
      </template>
    </UInput>
  </UFormField>
</template>
