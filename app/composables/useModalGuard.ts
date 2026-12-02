import type { Ref } from 'vue'
import type { ModalGuardOptions } from '~/types/common'

export function useModalGuard(open: Ref<boolean>, options: ModalGuardOptions) {
  const confirmOpen = ref(false)

  function close() {
    confirmOpen.value = false
    open.value = false
  }

  function requestClose() {
    if (!options.dismissible()) {
      return
    }
    if (options.dirty()) {
      confirmOpen.value = true
      return
    }
    close()
  }

  function onOpenChange(value: boolean) {
    if (value) {
      open.value = true
      return
    }
    requestClose()
  }

  return { confirmOpen, close, requestClose, onOpenChange }
}
