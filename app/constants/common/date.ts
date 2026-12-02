import type { DateLabel } from '~/types/common'

export const MONTHS: DateLabel[] = [
  { labelKey: 'date.months.january' },
  { labelKey: 'date.months.february' },
  { labelKey: 'date.months.march' },
  { labelKey: 'date.months.april' },
  { labelKey: 'date.months.may' },
  { labelKey: 'date.months.june' },
  { labelKey: 'date.months.july' },
  { labelKey: 'date.months.august' },
  { labelKey: 'date.months.september' },
  { labelKey: 'date.months.october' },
  { labelKey: 'date.months.november' },
  { labelKey: 'date.months.december' },
]

export const MONTHS_SHORT: DateLabel[] = [
  { labelKey: 'date.monthsShort.january' },
  { labelKey: 'date.monthsShort.february' },
  { labelKey: 'date.monthsShort.march' },
  { labelKey: 'date.monthsShort.april' },
  { labelKey: 'date.monthsShort.may' },
  { labelKey: 'date.monthsShort.june' },
  { labelKey: 'date.monthsShort.july' },
  { labelKey: 'date.monthsShort.august' },
  { labelKey: 'date.monthsShort.september' },
  { labelKey: 'date.monthsShort.october' },
  { labelKey: 'date.monthsShort.november' },
  { labelKey: 'date.monthsShort.december' },
]

export const WEEKDAYS: DateLabel[] = [
  { labelKey: 'date.weekdays.sunday' },
  { labelKey: 'date.weekdays.monday' },
  { labelKey: 'date.weekdays.tuesday' },
  { labelKey: 'date.weekdays.wednesday' },
  { labelKey: 'date.weekdays.thursday' },
  { labelKey: 'date.weekdays.friday' },
  { labelKey: 'date.weekdays.saturday' },
]

export const ISO_DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/
