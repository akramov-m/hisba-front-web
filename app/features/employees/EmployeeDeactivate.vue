<script setup lang="ts">
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconUserX from '~/components/icons/IconUserX.vue'
import { EMPLOYEE_SAVE_ERROR_KEYS } from '~/constants/employees'
import { useEmployeeQuery } from '~/rest/query/employee/employee.query'
import type { EmployeeDeactivateEmits, EmployeeDeactivateProps } from '~/types/employees'

const props = defineProps<EmployeeDeactivateProps>()
const emit = defineEmits<EmployeeDeactivateEmits>()
const pending = defineModel<boolean>('pending', { default: false })

const { t } = useI18n()
const { apiErrorMessageByStatus } = useApiError()
const { useDeactivateEmployeeMutation } = useEmployeeQuery()
const deactivate = useDeactivateEmployeeMutation()

watch(deactivate.isPending, (value) => {
  pending.value = value
}, { immediate: true })

onBeforeUnmount(() => {
  pending.value = false
})

function confirm() {
  deactivate.mutate(props.employee.id, { onSuccess: () => emit('success') })
}
</script>

<template>
  <div class="space-y-4">
    <p class="text-body text-toned">
      {{ t('employees.deactivateText', { name: employee.fullName, email: employee.email }) }}
    </p>
    <BaseAlert
      v-if="deactivate.isError.value"
      :icon="IconCircleX"
      color="error"
      :title="apiErrorMessageByStatus(deactivate.error.value, EMPLOYEE_SAVE_ERROR_KEYS)"
    />
    <div class="flex flex-col-reverse justify-end gap-2 sm:flex-row">
      <BaseButton
        :label="t('common.cancel')"
        color="neutral"
        variant="outline"
        :disabled="deactivate.isPending.value"
        @click="emit('cancel')"
      />
      <BaseButton
        :icon="IconUserX"
        :label="t('employees.deactivateConfirm')"
        color="error"
        :loading="deactivate.isPending.value"
        @click="confirm"
      />
    </div>
  </div>
</template>
