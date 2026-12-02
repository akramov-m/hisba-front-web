<script setup lang="ts">
import type { BasePinInputEmits, BasePinInputProps, PinDigits } from '~/types/base'

const props = withDefaults(defineProps<BasePinInputProps>(), {
  disabled: false,
})
const emit = defineEmits<BasePinInputEmits>()

const model = defineModel<string>({ default: '' })

function joinDigits(value: PinDigits): string {
  return value.map(digit => digit ?? '').join('')
}

const digits = computed<PinDigits>({
  get: () => model.value.split('').map(Number),
  set: (value) => {
    model.value = joinDigits(value)
  },
})

function onComplete(value: PinDigits) {
  const code = joinDigits(value)
  if (code.length === props.length) {
    emit('complete', code)
  }
}
</script>

<template>
  <UFormField :name="name" :label="label" :help="help">
    <UPinInput
      v-model="digits"
      :length="length"
      :disabled="disabled"
      type="number"
      otp
      size="xl"
      class="w-full justify-between gap-2"
      :ui="{ base: 'w-full max-w-14 tabular-nums' }"
      @complete="onComplete"
    />
  </UFormField>
</template>
