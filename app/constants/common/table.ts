import type { BaseTableBreakpoint } from '~/types/base'

export const TABLE_DEFAULT_HEIGHT = '24rem'

export const TABLE_DEFAULT_SKELETON_ROWS = 5

export const TABLE_VISIBLE_FROM_CLASS: Record<BaseTableBreakpoint, string> = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
  xl: 'hidden xl:table-cell',
}
