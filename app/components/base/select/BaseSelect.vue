<script setup lang="ts" generic="T extends string">
import type { BaseSelectProps } from '~/types/base'

const props = withDefaults(defineProps<BaseSelectProps<T>>(), {
  size: 'lg',
})

const model = defineModel<T>({ required: true })

const options = computed(() => props.items.map(item => ({ value: item.value as string, label: item.label })))

const selected = computed({
  get: () => model.value as string,
  set: (value: string) => {
    const match = props.items.find(item => item.value === value)
    if (match) {
      model.value = match.value
    }
  },
})
</script>

<template>
  <USelect
    v-model="selected"
    :items="options"
    value-key="value"
    label-key="label"
    :icon="icon"
    :size="size"
    :aria-label="label"
    class="w-full"
  />
</template>
