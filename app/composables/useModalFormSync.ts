import type { ModalFormSyncOptions } from '~/types/common'

export function useModalFormSync({ pending, dirty, isPending, isDirty }: ModalFormSyncOptions) {
  watch(isPending, (value) => {
    pending.value = value
  }, { immediate: true })

  watch(isDirty, (value) => {
    dirty.value = value
  }, { immediate: true })

  onBeforeUnmount(() => {
    pending.value = false
    dirty.value = false
  })
}
