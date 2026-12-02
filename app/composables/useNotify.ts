import { NOTIFY_STYLE } from '~/constants/common/notify'
import type { NotifyType } from '~/types/common'

export function useNotify() {
  const toast = useToast()

  function show(type: NotifyType, title: string, description?: string) {
    const { color, icon, duration } = NOTIFY_STYLE[type]
    toast.add({ title, description, color, icon, duration })
  }

  return {
    success: (title: string, description?: string) => show('success', title, description),
    info: (title: string, description?: string) => show('info', title, description),
    warning: (title: string, description?: string) => show('warning', title, description),
    error: (title: string, description?: string) => show('error', title, description),
  }
}
