import type { Component } from 'vue'

export type IconComponent = Component

export interface ApiError {
  status: number
  message: string
}

export type LocaleCode = 'uz' | 'ru' | 'en'

export type Translate = (key: string) => string

export interface MenuLink {
  labelKey: string
  icon: IconComponent
  to: string
}

export type MenuDynamicKey = 'marketplaces'

export interface MenuSection {
  labelKey: string
  icon: IconComponent
  children: MenuLink[]
  dynamicChildren?: MenuDynamicKey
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
