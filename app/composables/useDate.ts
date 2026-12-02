import { ISO_DATE_ONLY, MONTHS, MONTHS_SHORT, WEEKDAYS } from '~/constants/common/date'
import type { DateInput, DateLabel, DateParts } from '~/types/common'

function toDate(value: DateInput): Date | null {
  if (value === null || value === undefined || value === '') {
    return null
  }
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }
  if (typeof value === 'string' && ISO_DATE_ONLY.test(value)) {
    return parseIsoDate(value)
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

function toParts(value: DateInput): DateParts | null {
  const date = toDate(value)
  if (!date) {
    return null
  }
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay(),
    hours: date.getHours(),
    minutes: date.getMinutes(),
  }
}

function twoDigits(value: number): string {
  return String(value).padStart(2, '0')
}

export function useDate() {
  const { t } = useI18n()

  function label(list: DateLabel[], index: number): string {
    const item = list[index]
    return item ? t(item.labelKey) : String(index + 1)
  }

  function isCurrentYear(parts: DateParts): boolean {
    return parts.year === new Date().getFullYear()
  }

  function dayMonth(parts: DateParts, months: DateLabel[], withYear: boolean): string {
    const month = label(months, parts.month - 1)
    return withYear
      ? t('date.dayMonthYear', { day: parts.day, month, year: parts.year })
      : t('date.dayMonth', { day: parts.day, month })
  }

  function formatDate(value: DateInput): string | null {
    const parts = toParts(value)
    return parts ? dayMonth(parts, MONTHS, !isCurrentYear(parts)) : null
  }

  function formatDateShort(value: DateInput): string | null {
    const parts = toParts(value)
    return parts ? dayMonth(parts, MONTHS_SHORT, !isCurrentYear(parts)) : null
  }

  function formatTime(value: DateInput): string | null {
    const parts = toParts(value)
    return parts ? `${twoDigits(parts.hours)}:${twoDigits(parts.minutes)}` : null
  }

  function formatDateTime(value: DateInput): string | null {
    const parts = toParts(value)
    if (!parts) {
      return null
    }
    return t('date.withTime', {
      date: dayMonth(parts, MONTHS, !isCurrentYear(parts)),
      time: `${twoDigits(parts.hours)}:${twoDigits(parts.minutes)}`,
    })
  }

  function formatWeekdayDate(value: DateInput): string | null {
    const parts = toParts(value)
    if (!parts) {
      return null
    }
    return t('date.withWeekday', {
      weekday: label(WEEKDAYS, parts.weekday),
      date: dayMonth(parts, MONTHS, !isCurrentYear(parts)),
    })
  }

  function formatDateRange(from: DateInput, to: DateInput): string | null {
    const start = toParts(from)
    const end = toParts(to)
    if (!start || !end) {
      return null
    }
    const withYear = start.year !== end.year || !isCurrentYear(end)
    return t('date.range', {
      from: dayMonth(start, MONTHS, withYear && start.year !== end.year),
      to: dayMonth(end, MONTHS, withYear),
    })
  }

  return { formatDate, formatDateShort, formatTime, formatDateTime, formatWeekdayDate, formatDateRange }
}
