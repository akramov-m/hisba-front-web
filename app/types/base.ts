import type { ButtonProps, DropdownMenuItem, FormSchema, FormState } from '@nuxt/ui'
import type { RouteLocationRaw } from 'vue-router'
import type { IconComponent } from '~/types/common'

export interface BaseButtonProps {
  label?: string
  type?: 'button' | 'submit' | 'reset'
  icon?: IconComponent
  color?: ButtonProps['color']
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
  square?: boolean
  loading?: boolean
  disabled?: boolean
  block?: boolean
  ariaLabel?: string
  to?: string | RouteLocationRaw
  target?: '_blank' | '_self'
}

export interface BaseDrawerProps {
  title: string
  side?: 'left' | 'right'
}

export type FloatingSide = 'top' | 'right' | 'bottom' | 'left'

export interface BaseTooltipProps {
  text?: string
  side?: FloatingSide
  disabled?: boolean
}

export type BaseDropdownMenuItem = DropdownMenuItem

export interface BaseDropdownMenuProps {
  items: BaseDropdownMenuItem[] | BaseDropdownMenuItem[][]
  side?: FloatingSide
  align?: 'start' | 'center' | 'end'
  wide?: boolean
}

export interface BaseSkeletonProps {
  rounded?: boolean
}

export interface BasePageTitleProps {
  title: string
  description?: string
}

export interface BaseStatProps {
  label: string
  value: number | string
  icon?: IconComponent
  hint?: string
  loading?: boolean
}

export interface BasePanelProps {
  title?: string
  description?: string
}

export interface BaseEmptyStateProps {
  icon: IconComponent
  title: string
  description?: string
  plain?: boolean
}

export type ChartPoint = [time: string, value: number | null]

export interface ChartSeries {
  name: string
  points: ChartPoint[]
}

export interface ChartTooltipEntry {
  seriesName?: string
  seriesIndex?: number
  dataIndex?: number
  color?: unknown
  value?: unknown
  axisValue?: unknown
}

export type ChartStep = 'start' | 'middle' | 'end'

export interface BaseStepChartProps {
  series: ChartSeries[]
  label: string
  step?: ChartStep
  currency?: string | null
  height?: number
  loading?: boolean
  zoom?: boolean
}

export type BaseAvatarSize = '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'

export interface BaseAvatarProps {
  src?: string | null
  alt: string
  size?: BaseAvatarSize
  square?: boolean
}

export interface BaseBarChartProps {
  bars: ChartSeries
  label: string
  trend?: ChartSeries | null
  trendUnit?: ChartValueUnit
  height?: number
  loading?: boolean
}

export type ChartValueUnit = 'number' | 'percent'

export interface BaseTabItem<T extends string | number> {
  value: T
  label: string
  icon?: IconComponent
}

export interface BaseTabsProps<T extends string | number> {
  items: BaseTabItem<T>[]
  label: string
  variant?: 'pill' | 'link'
}

export type BaseColor = 'primary' | 'success' | 'error' | 'warning' | 'info' | 'neutral'

export interface BaseInputProps {
  name?: string
  label?: string
  hint?: string
  help?: string
  placeholder?: string
  type?: 'text' | 'url' | 'search' | 'email'
  inputmode?: 'text' | 'numeric' | 'decimal' | 'url' | 'search' | 'email'
  autocomplete?: string
  icon?: IconComponent
  required?: boolean
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export interface BaseFormProps<S extends FormSchema> {
  schema: S
  state: FormState<S>
  disabled?: boolean
}

export interface BaseFileUploadProps {
  accept?: string
  label?: string
  description?: string
  icon?: IconComponent
  disabled?: boolean
}

export interface BaseBadgeProps {
  label: string
  color?: BaseColor
  variant?: 'solid' | 'outline' | 'soft' | 'subtle'
  size?: 'sm' | 'md' | 'lg'
  icon?: IconComponent
}

export interface BaseAlertProps {
  title: string
  description?: string
  icon?: IconComponent
  color?: BaseColor
  variant?: 'solid' | 'outline' | 'soft' | 'subtle'
}

export interface BasePasswordInputProps {
  name?: string
  label?: string
  hint?: string
  help?: string
  placeholder?: string
  autocomplete?: 'current-password' | 'new-password'
  required?: boolean
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export interface BasePinInputProps {
  name?: string
  label?: string
  help?: string
  length: number
  disabled?: boolean
}

export type PinDigits = (number | undefined)[]

export interface BasePinInputEmits {
  complete: [value: string]
}

export interface BaseSelectItem<T extends string> {
  value: T
  label: string
}

export interface BaseSelectProps<T extends string> {
  items: BaseSelectItem<T>[]
  label: string
  icon?: IconComponent
  size?: 'sm' | 'md' | 'lg'
}

export interface BasePaginationProps {
  total: number
  pageSize: number
}

export interface BaseModalCenterProps {
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg'
  dismissible?: boolean
  dirty?: boolean
}

export interface BaseModalSideProps {
  title?: string
  description?: string
  size?: 'md' | 'lg' | 'xl'
  dismissible?: boolean
  dirty?: boolean
}

export interface BaseModalCloseConfirmEmits {
  confirm: []
}

export interface BaseTextareaProps {
  name?: string
  label?: string
  hint?: string
  help?: string
  placeholder?: string
  rows?: number
  maxlength?: number
  required?: boolean
  disabled?: boolean
}

export interface BaseSwitchProps {
  name?: string
  label: string
  description?: string
  disabled?: boolean
}

export type BaseTableBreakpoint = 'sm' | 'md' | 'lg' | 'xl'

export interface BaseTableColumn {
  key: string
  label: string
  align?: 'left' | 'right'
  class?: string
  hideLabel?: boolean
  visibleFrom?: BaseTableBreakpoint
}

export interface BaseTableProps<T extends object> {
  data: T[]
  columns: BaseTableColumn[]
  label: string
  loading?: boolean
  dimmed?: boolean
  skeletonRows?: number
  height?: string
  selectable?: boolean
}

export interface BaseTableEmits<T extends object> {
  select: [row: T]
}

export interface BaseTableColumnDefinition {
  key: string
  labelKey: string
  align?: 'left' | 'right'
  class?: string
  hideLabel?: boolean
  visibleFrom?: BaseTableBreakpoint
}
