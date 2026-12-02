import type { Component, Ref } from 'vue'
import type { UserRole } from '~/types/auth'

export type IconComponent = Component

export interface ApiError {
  status?: number
  title?: string
  detail?: string
  message?: string
}

export interface ApiErrorMessage {
  messageKey: string
}

export type ApiErrorMessageKeys = Partial<Record<number, ApiErrorMessage>>

export type LocaleCode = 'uz' | 'ru' | 'en'

export type Translate = (key: string) => string

export interface MenuLink {
  labelKey: string
  icon: IconComponent
  to: string
  roles?: UserRole[]
}

export type MenuDynamicKey = 'marketplaces'

export interface MenuSection {
  labelKey: string
  icon: IconComponent
  children: MenuLink[]
  dynamicChildren?: MenuDynamicKey
  roles?: UserRole[]
}

export interface MenuDynamicLink {
  label: string
  to: string
  imageUrl?: string | null
}

export type MenuChildrenStatus = 'ready' | 'loading' | 'error'

export interface MenuDynamicChildren {
  status: MenuChildrenStatus
  links: MenuDynamicLink[]
}

export type MenuItem = MenuLink | MenuSection

export interface MenuGroup {
  labelKey: string
  items: MenuItem[]
}

export interface NavLink {
  label: string
  to: string
  active: boolean
  icon?: IconComponent
  imageUrl?: string | null
}

export interface NavSection {
  labelKey: string
  icon: IconComponent
  label: string
  active: boolean
  status: MenuChildrenStatus
  children: NavLink[]
}

export type NavItem = NavLink | NavSection

export interface NavGroup {
  label: string
  items: NavItem[]
}

export interface SidebarProps {
  collapsed?: boolean
  mobile?: boolean
}

export interface SidebarEmits {
  navigate: []
}

export interface BrandProps {
  iconOnly?: boolean
}

export interface SidebarMenuProps {
  collapsed?: boolean
}

export interface SidebarMenuEmits {
  navigate: []
}

export type ThemePreference = 'system' | 'light' | 'dark'

export interface ThemeOption {
  value: ThemePreference
  labelKey: string
  icon: IconComponent
}

export interface ChartTheme {
  series: string[]
  text: string
  textStrong: string
  grid: string
  axis: string
  crosshair: string
  tooltip: string
  surface: string
}

export interface ComingSoonProps {
  icon: IconComponent
}

export interface AuthCardProps {
  title: string
  description?: string
}

export interface HeaderEmits {
  logout: []
}

export interface UserMenuEmits {
  logout: []
}

export type DateInput = string | number | Date | null | undefined

export interface DateParts {
  year: number
  month: number
  day: number
  weekday: number
  hours: number
  minutes: number
}

export interface DateLabel {
  labelKey: string
}

export type NotifyType = 'success' | 'info' | 'warning' | 'error'

export interface NotifyStyle {
  color: 'success' | 'info' | 'warning' | 'error'
  icon: IconComponent
  duration: number
}

export interface ModalGuardOptions {
  dismissible: () => boolean
  dirty: () => boolean
}

export interface ModalFormSyncOptions {
  pending: Ref<boolean>
  dirty: Ref<boolean>
  isPending: Ref<boolean>
  isDirty: Ref<boolean>
}
