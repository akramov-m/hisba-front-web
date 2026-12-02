<script setup lang="ts">
import IconCheck from '~/components/icons/IconCheck.vue'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconMail from '~/components/icons/IconMail.vue'
import IconUser from '~/components/icons/IconUser.vue'
import IconUserPlus from '~/components/icons/IconUserPlus.vue'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '~/constants/common/auth'
import { EMPLOYEE_SAVE_ERROR_KEYS } from '~/constants/employees'
import { useEmployeeQuery } from '~/rest/query/employee/employee.query'
import type { Employee } from '~/types/employee'
import type { EmployeeFormEmits, EmployeeFormProps, EmployeeFormState } from '~/types/employees'
import { createEmployeeSchema } from '~/validate/employees'

const props = defineProps<EmployeeFormProps>()
const emit = defineEmits<EmployeeFormEmits>()
const pending = defineModel<boolean>('pending', { default: false })
const dirty = defineModel<boolean>('dirty', { default: false })

const { t } = useI18n()
const { apiErrorMessageByStatus } = useApiError()
const { useCreateEmployeeMutation, useUpdateEmployeeMutation } = useEmployeeQuery()
const createEmployee = useCreateEmployeeMutation()
const updateEmployee = useUpdateEmployeeMutation()

const isEdit = computed(() => props.employee !== null)

const initial: EmployeeFormState = {
  fullName: props.employee?.fullName ?? '',
  email: props.employee?.email ?? '',
  password: '',
  enabled: props.employee?.enabled ?? true,
}
const state = reactive<EmployeeFormState>({ ...initial })
const schema = computed(() => createEmployeeSchema(t, !isEdit.value))

const isPending = computed(() => createEmployee.isPending.value || updateEmployee.isPending.value)
const isDirty = computed(() => state.fullName !== initial.fullName
  || state.email !== initial.email
  || state.password !== initial.password
  || state.enabled !== initial.enabled)
const error = computed(() => (isEdit.value ? updateEmployee.error.value : createEmployee.error.value))

useModalFormSync({ pending, dirty, isPending, isDirty })

function onSaved(employee: Employee) {
  emit('success', employee)
}

function submit(data: EmployeeFormState) {
  if (props.employee) {
    updateEmployee.mutate(
      {
        id: props.employee.id,
        body: { fullName: data.fullName, email: data.email, enabled: data.enabled, password: data.password || undefined },
      },
      { onSuccess: onSaved },
    )
    return
  }
  createEmployee.mutate(
    { fullName: data.fullName, email: data.email, password: data.password },
    { onSuccess: onSaved },
  )
}
</script>

<template>
  <BaseForm :schema="schema" :state="state" :disabled="isPending" class="space-y-4" @submit="submit">
    <BaseAlert
      v-if="error"
      :icon="IconCircleX"
      color="error"
      :title="apiErrorMessageByStatus(error, EMPLOYEE_SAVE_ERROR_KEYS)"
    />
    <BaseInput
      v-model="state.fullName"
      name="fullName"
      autocomplete="off"
      :icon="IconUser"
      :label="t('auth.fullName')"
      :placeholder="t('auth.fullNamePlaceholder')"
      required
    />
    <BaseInput
      v-model="state.email"
      name="email"
      type="email"
      inputmode="email"
      autocomplete="off"
      :icon="IconMail"
      :label="t('auth.email')"
      :placeholder="t('employees.form.emailPlaceholder')"
      required
    />
    <BasePasswordInput
      v-model="state.password"
      name="password"
      autocomplete="new-password"
      :label="isEdit ? t('employees.form.newPassword') : t('auth.password')"
      :help="isEdit
        ? t('employees.form.newPasswordHint', { min: PASSWORD_MIN_LENGTH, max: PASSWORD_MAX_LENGTH })
        : t('register.passwordHint', { min: PASSWORD_MIN_LENGTH, max: PASSWORD_MAX_LENGTH })"
      :required="!isEdit"
    />
    <div v-if="isEdit" class="rounded-lg border border-default p-3">
      <BaseSwitch
        v-model="state.enabled"
        name="enabled"
        :label="t('employees.form.enabled')"
        :description="t('employees.form.enabledHint')"
      />
    </div>
    <div class="flex flex-col-reverse justify-end gap-2 pt-2 sm:flex-row">
      <BaseButton
        :label="t('common.cancel')"
        color="neutral"
        variant="outline"
        :disabled="isPending"
        @click="emit('cancel')"
      />
      <BaseButton
        type="submit"
        :icon="isEdit ? IconCheck : IconUserPlus"
        :label="isEdit ? t('employees.form.save') : t('employees.form.create')"
        :loading="isPending"
      />
    </div>
  </BaseForm>
</template>
