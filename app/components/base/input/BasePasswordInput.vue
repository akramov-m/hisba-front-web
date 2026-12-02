<script setup lang="ts">
import IconEye from '~/components/icons/IconEye.vue'
import IconEyeOff from '~/components/icons/IconEyeOff.vue'
import IconLock from '~/components/icons/IconLock.vue'
import type { BasePasswordInputProps } from '~/types/base'

withDefaults(defineProps<BasePasswordInputProps>(), {
  autocomplete: 'current-password',
  size: 'lg',
})

const model = defineModel<string>({ default: '' })

const { t } = useI18n()
const visible = ref(false)
</script>

<template>
  <UFormField :name="name" :label="label" :hint="hint" :help="help" :required="required" :size="size">
    <UInput
      v-model="model"
      :type="visible ? 'text' : 'password'"
      :placeholder="placeholder"
      :icon="IconLock"
      :autocomplete="autocomplete"
      :disabled="disabled"
      :size="size"
      class="w-full"
      :ui="{ trailing: 'pe-1' }"
    >
      <template #trailing>
        <UButton
          color="neutral"
          variant="link"
          size="sm"
          :icon="visible ? IconEyeOff : IconEye"
          :aria-label="visible ? t('base.hidePassword') : t('base.showPassword')"
          :aria-pressed="visible"
          @click="visible = !visible"
        />
      </template>
    </UInput>
  </UFormField>
</template>
