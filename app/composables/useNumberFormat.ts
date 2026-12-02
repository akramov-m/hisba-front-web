export function useNumberFormat() {
  const { locale } = useI18n()

  const integerFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }))
  const signedIntegerFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0, signDisplay: 'exceptZero' }))
  const percentFormat = computed(() => new Intl.NumberFormat(locale.value, { style: 'percent', maximumFractionDigits: 1 }))
  const signedDecimalFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1, signDisplay: 'exceptZero' }))
  const shortDateFormat = computed(() => new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'short' }))
  const longDateFormat = computed(() => new Intl.DateTimeFormat(locale.value, { day: 'numeric', month: 'long', weekday: 'short' }))

  function formatInteger(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : integerFormat.value.format(value)
  }

  function formatSignedInteger(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : signedIntegerFormat.value.format(value)
  }

  function formatPercent(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : percentFormat.value.format(value / 100)
  }

  function formatSignedDecimal(value: number | null | undefined): string | null {
    return value === null || value === undefined ? null : signedDecimalFormat.value.format(value)
  }

  function formatShortDate(isoDate: string): string {
    return shortDateFormat.value.format(parseIsoDate(isoDate))
  }

  function formatLongDate(isoDate: string): string {
    return longDateFormat.value.format(parseIsoDate(isoDate))
  }

  const dateTimeFormat = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium', timeStyle: 'short' }))
  const instantDateFormat = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium' }))

  function formatMoney(value: string | null | undefined, currency: string): string | null {
    if (value === null || value === undefined || value === '') {
      return null
    }
    const amount = value as Intl.StringNumericLiteral
    try {
      return new Intl.NumberFormat(locale.value, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
    }
    catch {
      return integerFormat.value.format(amount)
    }
  }

  function formatDecimalPercent(value: string | null | undefined): string | null {
    return value === null || value === undefined || value === '' ? null : formatPercent(Number(value))
  }

  function formatDateTime(isoInstant: string | null | undefined): string | null {
    return isoInstant ? dateTimeFormat.value.format(new Date(isoInstant)) : null
  }

  function formatInstantDate(isoInstant: string | null | undefined): string | null {
    return isoInstant ? instantDateFormat.value.format(new Date(isoInstant)) : null
  }

  return {
    formatInteger,
    formatSignedInteger,
    formatPercent,
    formatSignedDecimal,
    formatShortDate,
    formatLongDate,
    formatMoney,
    formatDecimalPercent,
    formatDateTime,
    formatInstantDate,
  }
}
