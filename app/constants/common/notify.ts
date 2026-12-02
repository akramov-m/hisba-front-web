import IconCircleCheck from '~/components/icons/IconCircleCheck.vue'
import IconCircleX from '~/components/icons/IconCircleX.vue'
import IconInfo from '~/components/icons/IconInfo.vue'
import IconTriangleAlert from '~/components/icons/IconTriangleAlert.vue'
import type { NotifyStyle, NotifyType } from '~/types/common'

export const NOTIFY_STYLE: Record<NotifyType, NotifyStyle> = {
  success: { color: 'success', icon: IconCircleCheck, duration: 4000 },
  info: { color: 'info', icon: IconInfo, duration: 4000 },
  warning: { color: 'warning', icon: IconTriangleAlert, duration: 6000 },
  error: { color: 'error', icon: IconCircleX, duration: 6000 },
}
